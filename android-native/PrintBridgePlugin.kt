package ir.smartprintpro.app

import android.content.Context
import android.hardware.usb.UsbConstants
import android.hardware.usb.UsbManager
import android.print.PrintAttributes
import android.print.PrintManager
import android.webkit.WebView
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "PrintBridge")
class PrintBridgePlugin : Plugin() {
  @PluginMethod fun printCurrentPage(call: PluginCall) {
    activity.runOnUiThread {
      try {
        val manager = activity.getSystemService(Context.PRINT_SERVICE) as PrintManager
        val job = call.getString("jobName") ?: "Smart Print Pro"
        val webView: WebView = bridge.webView
        manager.print(job, webView.createPrintDocumentAdapter(job), PrintAttributes.Builder().build())
        call.resolve(JSObject().put("started", true).put("jobName", job))
      } catch (e: Exception) { call.reject("Could not start print dialog: ${e.message}", e) }
    }
  }
  @PluginMethod fun getUsbDevices(call: PluginCall) {
    try {
      val manager = activity.getSystemService(Context.USB_SERVICE) as UsbManager
      val devices = JSArray()
      manager.deviceList.values.forEach { device ->
        var printer = false
        for (i in 0 until device.interfaceCount) if (device.getInterface(i).interfaceClass == UsbConstants.USB_CLASS_PRINTER) printer = true
        devices.put(JSObject().put("deviceName", device.deviceName).put("vendorId", device.vendorId).put("productId", device.productId).put("productName", device.productName ?: "").put("printerInterface", printer))
      }
      call.resolve(JSObject().put("devices", devices))
    } catch (e: Exception) { call.reject("USB scan failed: ${e.message}", e) }
  }
}