package id.aifloatingassistant

import android.app.Activity
import android.content.Intent
import android.media.projection.MediaProjectionManager
import android.os.Bundle
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebChromeClient
import android.widget.Toast

class MainActivity : Activity() {
 private lateinit var web: WebView
 override fun onCreate(savedInstanceState: Bundle?) { super.onCreate(savedInstanceState)
  web=WebView(this); web.settings.javaScriptEnabled=true; web.settings.domStorageEnabled=true; web.webViewClient=WebViewClient(); web.webChromeClient=WebChromeClient(); web.addJavascriptInterface(Bridge(this),"AndroidBridge"); setContentView(web); web.loadUrl("file:///android_asset/index.html")
  if (intent.getBooleanExtra("open_panel",false)) web.postDelayed({ web.evaluateJavascript("openPanel()",null) },400)
 }
 override fun onNewIntent(intent:Intent){ super.onNewIntent(intent); setIntent(intent); if(intent.getBooleanExtra("open_panel",false)) web.post { web.evaluateJavascript("openPanel()",null) } }
 fun requestCapture(){ val m=getSystemService(MEDIA_PROJECTION_SERVICE) as MediaProjectionManager; startActivityForResult(m.createScreenCaptureIntent(),77) }
 override fun onActivityResult(requestCode:Int,resultCode:Int,data:Intent?){ super.onActivityResult(requestCode,resultCode,data); if(requestCode==77 && resultCode==RESULT_OK && data!=null){ FloatingService.capture(resultCode,data); Toast.makeText(this,"Izin screenshot diberikan. Buka panel dan tekan Screenshot lagi.",Toast.LENGTH_LONG).show() } }
}
