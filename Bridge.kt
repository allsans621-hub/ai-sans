package id.aifloatingassistant
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.Settings
import android.webkit.JavascriptInterface
class Bridge(private val c:Context){
 @JavascriptInterface fun startFloating(){ if(!Settings.canDrawOverlays(c)){ c.startActivity(Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:${c.packageName}")).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); return }; c.startForegroundService(Intent(c,FloatingService::class.java)) }
 @JavascriptInterface fun stopFloating(){ c.stopService(Intent(c,FloatingService::class.java)) }
 @JavascriptInterface fun capture(){ val i=Intent(c,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP); c.startActivity(i) }
}
