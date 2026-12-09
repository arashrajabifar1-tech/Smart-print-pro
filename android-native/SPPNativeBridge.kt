package ir.smartprintpro.app

import android.util.Base64
import android.webkit.JavascriptInterface
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.InetAddress
import java.net.URI
import java.net.URL

/**
 * Minimal native transport for IPP over the local network.
 * It deliberately accepts only private/link-local printer addresses and never follows redirects.
 */
class SPPNativeBridge {
  @JavascriptInterface
  fun ipp(endpoint: String, requestBase64: String): String {
    var connection: HttpURLConnection? = null
    return try {
      val uri = URI(endpoint)
      val scheme = uri.scheme?.lowercase()
      val host = uri.host ?: throw IllegalArgumentException("invalid-host")
      if (scheme != "http" && scheme != "https") throw IllegalArgumentException("invalid-scheme")
      if (uri.userInfo != null || uri.fragment != null) throw IllegalArgumentException("invalid-url")
      if (uri.port !in 1..65535) throw IllegalArgumentException("invalid-port")
      if (!isLocalHost(host)) throw IllegalArgumentException("printer-must-be-on-local-network")

      val request = Base64.decode(requestBase64, Base64.DEFAULT)
      if (request.isEmpty() || request.size > MAX_REQUEST_BYTES) throw IllegalArgumentException("invalid-request-size")

      connection = (URL(endpoint).openConnection() as HttpURLConnection).apply {
        requestMethod = "POST"
        connectTimeout = CONNECT_TIMEOUT_MS
        readTimeout = READ_TIMEOUT_MS
        instanceFollowRedirects = false
        doOutput = true
        setFixedLengthStreamingMode(request.size)
        setRequestProperty("Content-Type", "application/ipp")
        setRequestProperty("Accept", "application/ipp")
        setRequestProperty("Cache-Control", "no-store")
        setRequestProperty("User-Agent", "SMART-PRINT-PRO/1.6.1")
      }
      connection.outputStream.use { it.write(request) }
      val status = connection.responseCode
      val stream = if (status >= 400) connection.errorStream else connection.inputStream
      val response = stream?.use { input ->
        val out = java.io.ByteArrayOutputStream()
        val buffer = ByteArray(8192)
        var total = 0
        while (true) {
          val count = input.read(buffer)
          if (count < 0) break
          total += count
          if (total > MAX_RESPONSE_BYTES) throw IllegalStateException("response-too-large")
          out.write(buffer, 0, count)
        }
        out.toByteArray()
      } ?: ByteArray(0)

      JSONObject()
        .put("status", status)
        .put("bodyBase64", Base64.encodeToString(response, Base64.NO_WRAP))
        .toString()
    } catch (error: Exception) {
      JSONObject()
        .put("error", error.message ?: "ipp-transport-failed")
        .toString()
    } finally {
      connection?.disconnect()
    }
  }

  private fun isLocalHost(host: String): Boolean {
    return try {
      val addresses = InetAddress.getAllByName(host)
      addresses.isNotEmpty() && addresses.all {
        it.isSiteLocalAddress || it.isLinkLocalAddress || it.isLoopbackAddress
      }
    } catch (_: Exception) {
      false
    }
  }

  companion object {
    private const val CONNECT_TIMEOUT_MS = 7000
    private const val READ_TIMEOUT_MS = 65000
    private const val MAX_REQUEST_BYTES = 42 * 1024 * 1024
    private const val MAX_RESPONSE_BYTES = 1024 * 1024
  }
}
