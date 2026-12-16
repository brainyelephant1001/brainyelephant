package com.brainyelephant.greatbritishtest3;
import android.app.Activity;
import android.os.Bundle;
import android.os.Build;
import android.graphics.Color;
import android.graphics.Insets;
import android.view.WindowInsets;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
public class MainActivity extends Activity {
 private WebView game;
 @Override public void onCreate(Bundle state){super.onCreate(state);getWindow().setStatusBarColor(Color.rgb(7,19,38));getWindow().setNavigationBarColor(Color.rgb(7,19,38));
 FrameLayout root=new FrameLayout(this);root.setBackgroundColor(Color.rgb(7,19,38));game=new WebView(this);game.setBackgroundColor(Color.rgb(7,19,38));WebSettings settings=game.getSettings();settings.setJavaScriptEnabled(true);settings.setDomStorageEnabled(true);settings.setAllowFileAccess(true);settings.setAllowContentAccess(false);settings.setAllowFileAccessFromFileURLs(false);settings.setAllowUniversalAccessFromFileURLs(false);game.setWebViewClient(new WebViewClient());game.setWebChromeClient(new WebChromeClient());root.addView(game,new FrameLayout.LayoutParams(-1,-1));
 if(Build.VERSION.SDK_INT>=Build.VERSION_CODES.R){getWindow().setDecorFitsSystemWindows(false);root.setOnApplyWindowInsetsListener((v,insets)->{Insets safe=insets.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout());v.setPadding(safe.left,safe.top,safe.right,safe.bottom);return insets;});}setContentView(root);game.loadUrl("file:///android_asset/index.html");}
 @Override protected void onPause(){if(game!=null)game.onPause();super.onPause();}
 @Override protected void onResume(){super.onResume();if(game!=null)game.onResume();super.onResume();}
 @Override protected void onDestroy(){if(game!=null)game.destroy();super.onDestroy();}
}