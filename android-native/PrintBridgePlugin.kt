package ir.smartprintpro.app

import android.Manifest
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothSocket
import android.util.Base64
import java.util.UUID
import android.content.Context
import android.content.BroadcastReceiver
import android.content.Intent
import android.content.IntentFilter
import android.app.PendingIntent
import android.hardware.usb.UsbDevice
import android.hardware.usb.UsbEndpoint
import android.hardware.usb.UsbInterface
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
        val interfaces = JSArray()
      var hasBulkOut = false
      var hasBulkIn = false
      for (i in 0 until device.interfaceCount) {
        val intf = device.getInterface(i)
        val endpoints = JSArray()
        for (j in 0 until intf.endpointCount) {
          val endpoint = intf.getEndpoint(j)
          val direction = if (endpoint.direction == UsbConstants.USB_DIR_OUT) "out" else "in"
          val type = when (endpoint.type) {
            UsbConstants.USB_ENDPOINT_XFER_BULK -> "bulk"
            UsbConstants.USB_ENDPOINT_XFER_INT -> "interrupt"
            UsbConstants.USB_ENDPOINT_XFER_ISOC -> "isochronous"
            else -> "control"
          }
          if (type == "bulk" && direction == "out") hasBulkOut = true
          if (type == "bulk" && direction == "in") hasBulkIn = true
          endpoints.put(JSObject()
            .put("address", endpoint.address)
            .put("direction", direction)
            .put("type", type)
            .put("maxPacketSize", endpoint.maxPacketSize))
        }
        interfaces.put(JSObject()
          .put("id", intf.id)
          .put("class", intf.interfaceClass)
          .put("subclass", intf.interfaceSubclass)
          .put("protocol", intf.interfaceProtocol)
          .put("endpoints", endpoints))
      }
      val isSamsungMl1610 = device.vendorId == 0x04e8 && device.productId == 0x3268
      val driverFamily = if (isSamsungMl1610) "samsung-spl2" else if (printer) "usb-printer-unverified" else "usb-device-unknown"
      devices.put(JSObject()
          .put("deviceName", device.deviceName)
          .put("vendorId", device.vendorId)
          .put("productId", device.productId)
          .put("productName", device.productName ?: "")
          .put("manufacturerName", device.manufacturerName ?: "")
          .put("printerInterface", printer)
          .put("interfaces", interfaces)
          .put("hasBulkOut", hasBulkOut)
          .put("hasBulkIn", hasBulkIn)
          .put("driverFamily", driverFamily)
          .put("protocolVerified", false)
          .put("permissionGranted", manager.hasPermission(device)))
      }
      call.resolve(JSObject().put("devices", devices).put("usbHostSupported", activity.packageManager.hasSystemFeature(PackageManager.FEATURE_USB_HOST)))
    } catch (e: Exception) { call.reject("USB scan failed: ${e.message}", e) }
  }

  @PluginMethod fun requestUsbPermission(call: PluginCall) {
    val deviceName = call.getString("deviceName")
    if (deviceName.isNullOrBlank()) { call.reject("USB deviceName is required"); return }
    val manager = activity.getSystemService(Context.USB_SERVICE) as UsbManager
    val device = manager.deviceList[deviceName]
    if (device == null) { call.reject("USB device is no longer connected"); return }
    if (manager.hasPermission(device)) { call.resolve(JSObject().put("granted", true)); return }
    val action = "ir.smartprintpro.app.USB_PERMISSION." + System.identityHashCode(call)
    val receiver = object : BroadcastReceiver() {
      override fun onReceive(context: Context, intent: Intent) {
        try { activity.unregisterReceiver(this) } catch (_: Exception) {}
        val granted = intent.getBooleanExtra(UsbManager.EXTRA_PERMISSION_GRANTED, false)
        if (granted) call.resolve(JSObject().put("granted", true)) else call.reject("USB permission was denied")
      }
    }
    try {
      val filter = IntentFilter(action)
      if (Build.VERSION.SDK_INT >= 33) activity.registerReceiver(receiver, filter, Context.RECEIVER_NOT_EXPORTED)
      else @Suppress("DEPRECATION") activity.registerReceiver(receiver, filter)
      val pending = PendingIntent.getBroadcast(activity, action.hashCode(), Intent(action).setPackage(activity.packageName), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_MUTABLE)
      manager.requestPermission(device, pending)
    } catch (e: Exception) {
      try { activity.unregisterReceiver(receiver) } catch (_: Exception) {}
      call.reject("Could not request USB permission: ${e.message}", e)
    }
  }

  /** Raw USB bulk-OUT transport for printers that accept the supplied language (for example ESC/POS). */
  @PluginMethod fun sendUsbRaw(call: PluginCall) {
    val deviceName = call.getString("deviceName")
    val encoded = call.getString("dataBase64")
    if (deviceName.isNullOrBlank() || encoded.isNullOrBlank()) { call.reject("USB deviceName and printer data are required"); return }
    val payload = try { Base64.decode(encoded, Base64.DEFAULT) } catch (_: Exception) { call.reject("Printer data is not valid Base64"); return }
    if (payload.isEmpty() || payload.size > MAX_USB_PAYLOAD) { call.reject("USB job must be between 1 byte and 8 MiB"); return }
    val manager = activity.getSystemService(Context.USB_SERVICE) as UsbManager
    val device = manager.deviceList[deviceName]
    if (device == null) { call.reject("USB printer is disconnected"); return }
    // Samsung ML-1610 speaks Samsung SPL2, not generic ESC/POS/raw printer data.
    // Keep this hard guard until the GPL-2.0-compliant SPL2 driver is integrated and validated.
    if (device.vendorId == 0x04e8 && device.productId == 0x3268) {
      call.reject("Samsung ML-1610 requires the dedicated Samsung SPL2 driver; generic USB raw printing is blocked.")
      return
    }
    if (!manager.hasPermission(device)) { call.reject("USB permission required; select the printer again to grant access"); return }
    Thread {
      var connection: android.hardware.usb.UsbDeviceConnection? = null
      var claimed: UsbInterface? = null
      try {
        connection = manager.openDevice(device) ?: throw IllegalStateException("Could not open USB device")
        var out: UsbEndpoint? = null
        for (i in 0 until device.interfaceCount) {
          val intf = device.getInterface(i)
          for (j in 0 until intf.endpointCount) {
            val ep = intf.getEndpoint(j)
            if (ep.direction == android.hardware.usb.UsbConstants.USB_DIR_OUT && ep.type == android.hardware.usb.UsbConstants.USB_ENDPOINT_XFER_BULK) {
              if (connection.claimInterface(intf, true)) { claimed = intf; out = ep; break }
            }
          }
          if (out != null) break
        }
        val endpoint = out ?: throw IllegalStateException("No claimable USB bulk-OUT endpoint found")
        var offset = 0
        while (offset < payload.size) {
          val count = minOf(16 * 1024, payload.size - offset)
          val sent = connection.bulkTransfer(endpoint, payload, offset, count, 10000)
          if (sent <= 0) throw IllegalStateException("USB transfer stopped at byte $offset")
          offset += sent
        }
        call.resolve(JSObject().put("sent", true).put("bytesSent", offset).put("transport", "USB bulk"))
      } catch (e: Exception) { call.reject("USB printer transfer failed: ${e.message}", e) }
      finally { try { if (claimed != null) connection?.releaseInterface(claimed) } catch (_: Exception) {}; try { connection?.close() } catch (_: Exception) {} }
    }.start()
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

  /** Sends caller-prepared ESC/POS or printer-native bytes to a paired Bluetooth SPP printer. */
  @PluginMethod fun sendBluetoothRaw(call: PluginCall) {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && getPermissionState("bluetooth") != PermissionState.GRANTED) {
      requestPermissionForAlias("bluetooth", call, "bluetoothPrintPermissionResult")
      return
    }
    sendBluetoothPayload(call)
  }

  @PermissionCallback private fun bluetoothPrintPermissionResult(call: PluginCall) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || getPermissionState("bluetooth") == PermissionState.GRANTED) {
      sendBluetoothPayload(call)
    } else {
      call.reject("Bluetooth connect permission was denied")
    }
  }

  private fun sendBluetoothPayload(call: PluginCall) {
    val address = call.getString("address")?.trim()?.uppercase()
    val encoded = call.getString("dataBase64")
    if (address.isNullOrBlank() || !address.matches(Regex("[0-9A-F]{2}(:[0-9A-F]{2}){5}"))) {
      call.reject("A valid paired Bluetooth MAC address is required")
      return
    }
    if (encoded.isNullOrBlank()) { call.reject("Printer data is empty"); return }
    val payload = try { Base64.decode(encoded, Base64.DEFAULT) } catch (_: Exception) {
      call.reject("Printer data is not valid Base64"); return
    }
    if (payload.isEmpty() || payload.size > MAX_BLUETOOTH_PAYLOAD) {
      call.reject("Bluetooth job must be between 1 byte and 1 MiB")
      return
    }
    Thread {
      var socket: BluetoothSocket? = null
      try {
        val adapter = BluetoothAdapter.getDefaultAdapter() ?: throw IllegalStateException("Bluetooth is not supported")
        val device = adapter.getRemoteDevice(address)
        if (adapter.bondedDevices?.none { it.address.equals(address, true) } != false) {
          throw IllegalArgumentException("Pair with the printer in Android settings first")
        }
        adapter.cancelDiscovery()
        socket = device.createInsecureRfcommSocketToServiceRecord(SPP_UUID)
        socket.connect()
        socket.outputStream.use { output ->
          // The observed YHK Classic-SPP profile expects the reset, start command,
          // raster body, and paper-feed trailer to be paced as separate writes.
          val isYhkRaster = payload.size > 14 &&
            payload[0] == 0x1b.toByte() && payload[1] == 0x40.toByte() &&
            payload[2] == 0x1d.toByte() && payload[3] == 0x49.toByte() &&
            payload[4] == 0xf0.toByte() && payload[5] == 0x19.toByte() &&
            payload[6] == 0x1d.toByte() && payload[7] == 0x76.toByte()
          if (isYhkRaster) {
            output.write(payload, 0, 2)
            output.flush()
            Thread.sleep(500)
            output.write(payload, 2, 4)
            output.flush()
            Thread.sleep(500)
            output.write(payload, 6, payload.size - 10)
            output.flush()
            Thread.sleep(500)
            output.write(payload, payload.size - 4, 4)
            output.flush()
          } else {
            output.write(payload)
            output.flush()
          }
        }
        call.resolve(JSObject().put("sent", true).put("bytesSent", payload.size).put("transport", "Bluetooth SPP"))
      } catch (e: SecurityException) {
        call.reject("Bluetooth permission is required", e)
      } catch (e: Exception) {
        call.reject("Bluetooth printer transfer failed: ${e.message}", e)
      } finally {
        try { socket?.close() } catch (_: Exception) {}
      }
    }.start()
  }

  @PluginMethod fun discoverNetworkPrinters(call: PluginCall) {
    val nsd = activity.getSystemService(Context.NSD_SERVICE) as NsdManager
    val serviceTypes = listOf("_ipp._tcp.", "_ipps._tcp.", "_printer._tcp.", "_pdl-datastream._tcp.")
    val found = linkedMapOf<String, JSObject>()
    val listeners = linkedMapOf<String, NsdManager.DiscoveryListener>()
    val completedTypes = mutableSetOf<String>()
    val handler = Handler(Looper.getMainLooper())
    var finished = false

    fun finish() {
      if (finished) return
      finished = true
      listeners.values.forEach { listener ->
        try { nsd.stopServiceDiscovery(listener) } catch (_: Exception) {}
      }
      val devices = JSArray()
      found.values.forEach { devices.put(it) }
      call.resolve(JSObject().put("devices", devices).put("serviceTypes", serviceTypes))
    }

    fun completeType(serviceType: String) {
      completedTypes.add(serviceType)
      if (completedTypes.size >= serviceTypes.size) finish()
    }

    serviceTypes.forEach { serviceType ->
      val listener = object : NsdManager.DiscoveryListener {
        override fun onDiscoveryStarted(type: String) {}
        override fun onServiceFound(serviceInfo: NsdServiceInfo) {
          val protocol = when {
            serviceInfo.serviceType.contains("_ipps._tcp") -> "ipps"
            serviceInfo.serviceType.contains("_ipp._tcp") -> "ipp"
            serviceInfo.serviceType.contains("_printer._tcp") -> "lpd"
            serviceInfo.serviceType.contains("_pdl-datastream._tcp") -> "raw"
            else -> return
          }
          try {
            nsd.resolveService(serviceInfo, object : NsdManager.ResolveListener {
              override fun onResolveFailed(info: NsdServiceInfo, errorCode: Int) {}
              override fun onServiceResolved(info: NsdServiceInfo) {
                val host = info.host?.hostAddress ?: return
                val path = info.attributes?.get("rp")?.toString(Charsets.UTF_8)?.trim()?.trimStart('/') ?: ""
                val key = "$protocol://$host:${info.port}/$path"
                val row = JSObject()
                  .put("protocol", protocol)
                  .put("name", info.serviceName ?: "Network printer")
                  .put("host", host)
                  .put("port", info.port)
                  .put("rp", if (path.isNotBlank()) path else "ipp/print")
                  .put("service", serviceType)
                found[key] = row
              }
            })
          } catch (_: Exception) {}
        }
        override fun onServiceLost(serviceInfo: NsdServiceInfo) {}
        override fun onDiscoveryStopped(type: String) { completeType(serviceType) }
        override fun onStartDiscoveryFailed(type: String, errorCode: Int) { completeType(serviceType) }
        override fun onStopDiscoveryFailed(type: String, errorCode: Int) { completeType(serviceType) }
      }
      listeners[serviceType] = listener
      try {
        nsd.discoverServices(serviceType, NsdManager.PROTOCOL_DNS_SD, listener)
      } catch (_: Exception) {
        completeType(serviceType)
      }
    }
    handler.postDelayed({ finish() }, 7000)
  }

  @PluginMethod fun openSystemPrintSettings(call: PluginCall) {
    try {
      val intent = android.content.Intent(android.provider.Settings.ACTION_PRINT_SETTINGS)
      activity.startActivity(intent)
      call.resolve(JSObject().put("opened", true))
    } catch (e: Exception) { call.reject("Could not open Android print settings: ${e.message}", e) }
  }

  companion object {
    private val SPP_UUID: UUID = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB")
    private const val MAX_BLUETOOTH_PAYLOAD = 1024 * 1024
    private const val MAX_USB_PAYLOAD = 8 * 1024 * 1024
  }
}