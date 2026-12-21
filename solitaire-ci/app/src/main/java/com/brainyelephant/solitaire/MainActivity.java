package com.brainyelephant.solitaire;

import android.app.Activity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import android.os.Bundle;
import android.graphics.Color;
import android.widget.LinearLayout;
import android.widget.Button;
import android.view.View;
import android.view.Gravity;
import com.google.android.gms.ads.*;
import com.google.android.ump.*;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView webView;
    private ConsentInformation consent;
    private Button privacy;
    private LinearLayout root;
    private AdView banner;

    private void refreshBanner() {
        if (isDestroyed() || isFinishing()) return;
        privacy.setVisibility(consent.getPrivacyOptionsRequirementStatus() ==
            ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED ? View.VISIBLE : View.GONE);
        if (banner != null) {
            root.removeView(banner);
            banner.destroy();
            banner = null;
        }
        if (!consent.canRequestAds()) return;
        MobileAds.initialize(this, status -> {});
        banner = new AdView(this);
        banner.setAdSize(AdSize.BANNER);
        banner.setAdUnitId(getString(R.string.banner_unit));
        LinearLayout.LayoutParams layout = new LinearLayout.LayoutParams(-2,-2);
        layout.gravity = Gravity.CENTER_HORIZONTAL;
        layout.topMargin = Math.round(8 * getResources().getDisplayMetrics().density);
        root.addView(banner, layout);
        banner.loadAd(new AdRequest.Builder().build());
    }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().getDecorView().setBackgroundColor(Color.BLACK);
        root=new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.BLACK);
        webView=new WebView(this);
        webView.setBackgroundColor(Color.BLACK);
        WebSettings s=webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(false);
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        root.addView(webView,new LinearLayout.LayoutParams(-1,0,1f));
        privacy=new Button(this);
        privacy.setText("Privacy options");
        privacy.setVisibility(View.GONE);
        root.addView(privacy, new LinearLayout.LayoutParams(-1,-2));
        consent=UserMessagingPlatform.getConsentInformation(this);
        privacy.setOnClickListener(v -> UserMessagingPlatform.showPrivacyOptionsForm(this, error -> refreshBanner()));
        WindowCompat.enableEdgeToEdge(getWindow());
        WindowCompat.getInsetsController(getWindow(), root).setAppearanceLightStatusBars(false);
        WindowCompat.getInsetsController(getWindow(), root).setAppearanceLightNavigationBars(false);
        ViewCompat.setOnApplyWindowInsetsListener(root, (view, insets) -> {
            androidx.core.graphics.Insets safe = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                | WindowInsetsCompat.Type.ime());
            view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        setContentView(root);
        webView.loadUrl("file:///android_asset/index.html");
        consent.requestConsentInfoUpdate(this, new ConsentRequestParameters.Builder().build(), () -> {
            if (!isDestroyed() && !isFinishing())
                UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, error -> refreshBanner());
        }, error -> refreshBanner());
    }
    @Override protected void onPause(){if(webView!=null)webView.onPause();if(banner!=null)banner.pause();super.onPause();}
    @Override protected void onResume(){super.onResume();if(webView!=null)webView.onResume();if(banner!=null)banner.resume();}
    @Override protected void onDestroy(){if(webView!=null)webView.destroy();if(banner!=null)banner.destroy();super.onDestroy();}
}