package com.brainyelephant.bsmeter;
import android.app.*;
import android.content.*;
import android.os.*;
import android.speech.RecognizerIntent;
import android.webkit.*;
import android.graphics.Insets;
import android.view.WindowInsets;
import org.json.JSONObject;
import java.util.ArrayList;
public class MainActivity extends Activity {
 WebView page;
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  page=new WebView(this);
  setContentView(page);
  if(Build.VERSION.SDK_INT>=35) page.setOnApplyWindowInsetsListener((v,i)->{
   Insets a=i.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout());
   v.setPadding(a.left,a.top,a.right,a.bottom);return i;});
  page.setBackgroundColor(0xff142231);
  page.setWebChromeClient(new WebChromeClient());
  page.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
  });
  page.getSettings().setJavaScriptEnabled(true);
  page.getSettings().setAllowFileAccess(false);
  page.getSettings().setAllowContentAccess(false);
  page.getSettings().setMediaPlaybackRequiresUserGesture(false);
  page.addJavascriptInterface(new Bridge(),"Phone");
  page.loadUrl("file:///android_asset/index.html");
 }
 public class Bridge {
  @JavascriptInterface public void vibrate(){
   Vibrator v=(Vibrator)getSystemService(VIBRATOR_SERVICE);
   if(v!=null)v.vibrate(VibrationEffect.createWaveform(new long[]{0,120,260,120,260,120},-1));
  }
  @JavascriptInterface public void listen(){
   runOnUiThread(()->{
    Intent i=new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
    i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
    i.putExtra(RecognizerIntent.EXTRA_LANGUAGE,"en-GB");
    i.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE,true);
    i.putExtra(RecognizerIntent.EXTRA_PROMPT,"Say a phrase for BS Meter");
    try{startActivityForResult(i,10);}catch(ActivityNotFoundException e){
     page.evaluateJavascript("document.getElementById('message').textContent='No speech service. Try typing instead.'",null);}
   });
  }
 }
 @Override protected void onActivityResult(int request,int result,Intent data){
  super.onActivityResult(request,result,data);
  if(request!=10)return;
  ArrayList<String> a=result==RESULT_OK&&data!=null?data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS):null;
  if(a!=null&&!a.isEmpty())page.evaluateJavascript("test("+JSONObject.quote(a.get(0))+")",null);
  else page.evaluateJavascript("document.getElementById('message').textContent='No speech received. Try again.'",null);
 }
 @Override protected void onDestroy(){page.destroy();super.onDestroy();}
}
