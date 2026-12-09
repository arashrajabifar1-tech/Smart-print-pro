package ir.smartprintpro.app

import android.Manifest
import android.bluetooth.BluetoothAdapter
import android.content.Context
import android.content.pm.PackageManager
import android.hardware.usb.UsbConstants
import android.hardware.usb.UsbManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.IntentFilter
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

  private val usbPermissionAction = "ir.smartprintpro.app.USB_PERMISSION"
  private var usbPermissionReceiver: BroadcastReceiver? = null

  @PluginMethod fun requestUsbPermission(call: PluginCall) {
    val deviceName = call.getString("deviceName")
    if (deviceName.isNullOrBlank()) { call.reject("USB deviceName is required"); return }
    try {
      val manager = activity.getSystemService(Context.USB_SERVICE) as UsbManager
      val device = manager.deviceList[deviceName]
      if (device == null) { call.resolve(JSObject().put("granted", false).put("connected", false)); return }
      if (manager.hasPermission(device)) { call.resolve(JSObject().put("granted", true).put("connected", true)); return }
      usbPermissionReceiver?.let { try { activity.unregisterReceiver(it) } catch (_: Exception) {} }
      val receiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context, intent: android.content.Intent) {
          if (intent.action != usbPermissionAction) return
          try { activity.unregisterReceiver(this) } catch (_: Exception) {}
          usbPermissionReceiver = null
          val granted = intent.getBooleanExtra(UsbManager.EXTRA_PERMISSION_GRANTED, false)
          call.resolve(JSObject().put("granted", granted).put("connected", manager.deviceList.containsKey(deviceName)).put("deviceName", deviceName))
        }
      }
      usbPermissionReceiver = receiver
      val filter = IntentFilter(usbPermissionAction)
      if (Build.VERSION.SDK_INT >= 33) activity.registerReceiver(receiver, filter, Context.RECEIVER_NOT_EXPORTED)
      else { @Suppress("DEPRECATION") activity.registerReceiver(receiver, filter) }
      val intent = android.content.Intent(usbPermissionAction).setPackage(activity.packageName)
      val flags = PendingIntent.FLAG_UPDATE_CURRENT or (if (Build.VERSION.SDK_INT >= 31) PendingIntent.FLAG_MUTABLE else 0)
      manager.requestPermission(device, PendingIntent.getBroadcast(activity, device.deviceId, intent, flags))
    } catch (e: Exception) {
      usbPermissionReceiver?.let { try { activity.unregisterReceiver(it) } catch (_: Exception) {} }
      usbPermissionReceiver = null
      call.reject("USB permission request failed: ${e.message}", e)
    }
  }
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
        val interfaces = JSArray()
        for (i in 0 until device.interfaceCount) {
          val usbInterface = device.getInterface(i)
          val endpoints = JSArray()
          for (j in 0 until usbInterface.endpointCount) {
            val endpoint = usbInterface.getEndpoint(j)
            endpoints.put(JSObject()
              .put("address", endpoint.address)
              .put("direction", if (endpoint.direction == android.hardware.usb.UsbConstants.USB_DIR_IN) "in" else "out")
              .put("type", endpoint.type)
              .put("maxPacketSize", endpoint.maxPacketSize))
          }
          interfaces.put(JSObject()
            .put("id", usbInterface.id)
            .put("class", usbInterface.interfaceClass)
            .put("subclass", usbInterface.interfaceSubclass)
            .put("protocol", usbInterface.interfaceProtocol)
            .put("endpointCount", usbInterface.endpointCount)
            .put("endpoints", endpoints))
        }
        devices.put(JSObject()
          .put("deviceName", device.deviceName)
          .put("vendorId", device.vendorId)
          .put("productId", device.productId)
          .put("productName", device.productName ?: "")
          .put("manufacturerName", device.manufacturerName ?: "")
          .put("printerInterface", printer)
          .put("interfaceCount", device.interfaceCount)
          .put("interfaces", interfaces)
          .put("permissionGranted", manager.hasPermission(device))
          .put("vendorIdHex", "0x%04X".format(device.vendorId))
          .put("productIdHex", "0x%04X".format(device.productId)))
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