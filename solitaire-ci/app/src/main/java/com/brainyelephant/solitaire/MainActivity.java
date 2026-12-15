package com.brainyelephant.solitaire;
import android.app.Activity;import android.os.Bundle;import android.graphics.Color;
import android.webkit.WebView;import android.webkit.WebViewClient;import android.webkit.WebChromeClient;import android.webkit.WebSettings;
public class MainActivity extends Activity {
 private WebView view;
 @Override public void onCreate(Bundle state){super.onCreate(state);
  getWindow().setStatusBarColor(Color.rgb(1,58,25));getWindow().setNavigationBarColor(Color.rgb(1,58,25));
  view=new WebView(this);view.setBackgroundColor(Color.rgb(1,64,27));WebSettings s=view.getSettings();
  s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(true);s.setAllowContentAccess(false);
  s.setAllowFileAccessFromFileURLs(false);s.setAllowUniversalAccessFromFileURLs(false);
  view.setWebViewClient(new WebViewClient());view.setWebChromeClient(new WebChromeClient());
  setContentView(view);view.loadUrl("file:///android_asset/index.html");
 }
 @Override protected void onDestroy(){if(view!=null)view.destroy();super.onDestroy();}
}