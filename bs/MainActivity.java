package com.brainyelephant.bsmeter;
import android.app.*;
import android.content.*;
import android.os.*;
import android.speech.RecognizerIntent;
import android.speech.*;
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
  @JavascriptInterface public void listen(){runOnUiThread(()->{
   if(checkSelfPermission(android.Manifest.permission.RECORD_AUDIO)!=0)
    requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO},23);
   else begin();
  });}
  @JavascriptInterface public void stop(){runOnUiThread(()->finishSession("Session ended"));}
 }
 SpeechRecognizer sr;
 boolean active,foreground;
 Handler h=new Handler(Looper.getMainLooper());
 int failures;
 void js(String code){if(!isDestroyed())page.evaluateJavascript(code,null);}
 void status(String s){js("state("+active+","+JSONObject.quote(s)+")");}
 @Override public void onRequestPermissionsResult(int id,String[] p,int[] results){
  if(id==23 && results.length>0 && results[0]==0)page.postDelayed(()->{if(foreground)begin();else status("Tap Start again");},350);
  else status("Microphone permission needed. Try pasted text.");
 }
 void begin(){
  if(active||!foreground)return;
  if(!SpeechRecognizer.isRecognitionAvailable(this)){status("Enable Android speech recognition or paste captions.");return;}
  active=true;failures=0;page.setKeepScreenOn(true);listenNext();
 }
 void release(){SpeechRecognizer old=sr;sr=null;if(old!=null){old.cancel();old.destroy();}}
 void finishSession(String s){active=false;h.removeCallbacksAndMessages(null);release();page.setKeepScreenOn(false);status(s);}
 void listenNext(){
  if(!active||!foreground)return;
  status("Connecting…");
  try{
   sr=SpeechRecognizer.createSpeechRecognizer(this);
   sr.setRecognitionListener(new Listener(sr));
   Intent i=new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
   i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
   i.putExtra(RecognizerIntent.EXTRA_LANGUAGE,"en-GB");
   i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS,true);
   i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS,1);
   sr.startListening(i);
  }catch(RuntimeException e){finishSession("Speech unavailable. Try pasted captions.");}
 }
 class Listener implements RecognitionListener{
  final SpeechRecognizer owner;
  Listener(SpeechRecognizer r){owner=r;}
  boolean valid(){return active&&sr==owner;}
  public void onReadyForSpeech(Bundle b){if(valid())status("Listening • English UK");}
  public void onBeginningOfSpeech(){if(valid())status("Hearing speech…");}
  public void onEndOfSpeech(){if(valid())status("Checking phrases…");}
  public void onBufferReceived(byte[] b){}
  public void onRmsChanged(float x){}
  public void onEvent(int i,Bundle b){}
  void send(Bundle b,boolean last){
   if(!valid()||b==null)return;
   ArrayList<String> a=b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
   if(a!=null&&!a.isEmpty())js("heard("+JSONObject.quote(a.get(0))+","+last+")");
  }
  public void onPartialResults(Bundle b){send(b,false);}
  public void onResults(Bundle b){if(valid()){send(b,true);failures=0;retry(250);}}
  void retry(int delay){release();h.postDelayed(MainActivity.this::listenNext,delay);}
  public void onError(int e){
   if(!valid())return;
   if(e==6||e==7){status("Waiting for speech…");retry(500);}
   else if(++failures<=2&&e!=9){status("Reconnecting…");retry(1600);}
   else finishSession("Speech service error "+e+". Try pasting the transcript.");
  }
 }
 @Override protected void onResume(){super.onResume();foreground=true;}
 @Override protected void onPause(){foreground=false;if(active)finishSession("Stopped when app left the screen");super.onPause();}
 @Override protected void onDestroy(){h.removeCallbacksAndMessages(null);release();page.destroy();super.onDestroy();}
}
