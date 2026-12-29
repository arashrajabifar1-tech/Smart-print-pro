package ir.smartprintpro.app

import android.content.Intent
import android.hardware.usb.UsbManager
import android.os.Bundle
import android.webkit.WebView
import com.getcapacitor.BridgeActivity

class MainActivity : BridgeActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    registerPlugin(PrintBridgePlugin::class.java)
    super.onCreate(savedInstanceState)
    // Keep the LAN-only IPP transport available to the web print dispatcher.
    bridge.webView.addJavascriptInterface(SPPNativeBridge(), "SPPNative")
    dispatchUsbChange(intent)
  }

  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    setIntent(intent)
    dispatchUsbChange(intent)
  }

  private fun dispatchUsbChange(source: Intent?) {
    val action = source?.action ?: return
    if (action != UsbManager.ACTION_USB_DEVICE_ATTACHED &&
        action != UsbManager.ACTION_USB_DEVICE_DETACHED) return

    val webView: WebView = bridge.webView
    webView.post {
      webView.evaluateJavascript(
        "window.dispatchEvent(new Event('sppnative-usb-change'));",
        null
      )
    }
  }
}
