package ir.smartprintpro.app

import android.os.Bundle
import android.webkit.WebView
import com.getcapacitor.BridgeActivity

class MainActivity : BridgeActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    registerPlugin(PrintBridgePlugin::class.java)
    super.onCreate(savedInstanceState)
    // Expose the small, LAN-restricted IPP transport expected by the web print dispatcher.
    bridge.webView.addJavascriptInterface(SPPNativeBridge(), "SPPNative")
  }
}
