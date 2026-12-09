package ir.smartprintpro.app

import android.Manifest
import android.bluetooth.BluetoothAdapter
import android.content.Context
import android.content.pm.PackageManager
import android.hardware.usb.UsbConstants
import android.hardware.usb.UsbManager
import android.net.nsd.NsdManager
import android.net.nsd.NsdServiceInfo
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.print.PrintAttributes
import android.print.PrintManager
import android.webkit.WebView
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.PermissionState
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import com.getcapacitor.annotation.Permission
import com.getcapacitor.annotation.PermissionCallback

@CapacitorPlugin(
  name = "PrintBridge",
  permissions = [Permission(alias = "bluetooth", strings = [Manifest.permission.BLUETOOTH_CONNECT])]
)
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
        for (i in 0 until device.interfaceCount) {
          if (device.getInterface(i).interfaceClass == UsbConstants.USB_CLASS_PRINTER) printer = true
        }
        devices.put(JSObject()
          .put("deviceName", device.deviceName)
          .put("vendorId", device.vendorId)
          .put("productId", device.productId)
          .put("productName", device.productName ?: "")
          .put("manufacturerName", device.manufacturerName ?: "")
          .put("printerInterface", printer)
          .put("permissionGranted", manager.hasPermission(device)))
      }
      call.resolve(JSObject().put("devices", devices).put("usbHostSupported", activity.packageManager.hasSystemFeature(PackageManager.FEATURE_USB_HOST)))
    } catch (e: Exception) { call.reject("USB scan failed: ${e.message}", e) }
  }

  @PluginMethod fun getBluetoothDevices(call: PluginCall) {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && getPermissionState("bluetooth") != PermissionState.GRANTED) {
      requestPermissionForAlias("bluetooth", call, "bluetoothPermissionResult")
      return
    }
    returnBluetoothDevices(call)
  }

  @PermissionCallback private fun bluetoothPermissionResult(call: PluginCall) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || getPermissionState("bluetooth") == PermissionState.GRANTED) {
      returnBluetoothDevices(call)
    } else {
      call.resolve(JSObject().put("permissionRequired", true).put("devices", JSArray()))
    }
  }

  private fun returnBluetoothDevices(call: PluginCall) {
    try {
      val adapter = BluetoothAdapter.getDefaultAdapter()
      val devices = JSArray()
      if (adapter == null) {
        call.resolve(JSObject().put("supported", false).put("devices", devices))
        return
      }
      adapter.bondedDevices?.forEach { device ->
        devices.put(JSObject()
          .put("name", device.name ?: "Bluetooth device")
          .put("address", device.address)
          .put("bonded", true)
          .put("deviceClass", device.bluetoothClass?.deviceClass ?: 0))
      }
      call.resolve(JSObject().put("supported", true).put("devices", devices))
    } catch (e: SecurityException) {
      call.resolve(JSObject().put("permissionRequired", true).put("devices", JSArray()))
    } catch (e: Exception) { call.reject("Bluetooth scan failed: ${e.message}", e) }
  }

  @PluginMethod fun discoverNetworkPrinters(call: PluginCall) {
    val nsd = activity.getSystemService(Context.NSD_SERVICE) as NsdManager
    val found = linkedMapOf<String, JSObject>()
    val handler = Handler(Looper.getMainLooper())
    var stopped = false
    lateinit var listener: NsdManager.DiscoveryListener
    fun finish() {
      if (stopped) return
      stopped = true
      try { nsd.stopServiceDiscovery(listener) } catch (_: Exception) {}
      val devices = JSArray()
      found.values.forEach { devices.put(it) }
      call.resolve(JSObject().put("devices", devices).put("serviceType", "_ipp._tcp."))
    }
    listener = object : NsdManager.DiscoveryListener {
      override fun onDiscoveryStarted(serviceType: String) {}
      override fun onServiceFound(serviceInfo: NsdServiceInfo) {
        if (serviceInfo.serviceType.contains("_ipp._tcp")) {
          try {
            nsd.resolveService(serviceInfo, object : NsdManager.ResolveListener {
              override fun onResolveFailed(info: NsdServiceInfo, errorCode: Int) {}
              override fun onServiceResolved(info: NsdServiceInfo) {
                val key = "${info.host?.hostAddress}:${info.port}"
                found[key] = JSObject()
                  .put("name", info.serviceName ?: "IPP printer")
                  .put("host", info.host?.hostAddress ?: "")
                  .put("port", info.port)
                  .put("rp", info.attributes?.get("rp")?.toString(Charsets.UTF_8) ?: "ipp/print")
                  .put("service", "IPP")
              }
            })
          } catch (_: Exception) {}
        }
      }
      override fun onServiceLost(serviceInfo: NsdServiceInfo) {}
      override fun onDiscoveryStopped(serviceType: String) {}
      override fun onStartDiscoveryFailed(serviceType: String, errorCode: Int) { finish() }
      override fun onStopDiscoveryFailed(serviceType: String, errorCode: Int) { finish() }
    }
    try {
      nsd.discoverServices("_ipp._tcp.", NsdManager.PROTOCOL_DNS_SD, listener)
      handler.postDelayed({ finish() }, 6500)
    } catch (e: Exception) { call.reject("Network printer discovery failed: ${e.message}", e) }
  }

  @PluginMethod fun openSystemPrintSettings(call: PluginCall) {
    try {
      val intent = android.content.Intent(android.provider.Settings.ACTION_PRINT_SETTINGS)
      activity.startActivity(intent)
      call.resolve(JSObject().put("opened", true))
    } catch (e: Exception) { call.reject("Could not open Android print settings: ${e.message}", e) }
  }
}