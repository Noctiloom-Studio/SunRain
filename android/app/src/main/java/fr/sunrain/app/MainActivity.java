package fr.sunrain.app;

import android.app.Activity;
import android.os.Bundle;
import android.graphics.Color;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;

public final class MainActivity extends Activity {
    private WebView game;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.rgb(6, 19, 31));
        getWindow().setNavigationBarColor(Color.rgb(6, 19, 31));
        game = new WebView(this);
        game.setBackgroundColor(Color.rgb(6, 19, 31));
        game.getSettings().setJavaScriptEnabled(true);
        game.getSettings().setDomStorageEnabled(true);
        game.getSettings().setAllowFileAccess(true);
        game.setWebChromeClient(new WebChromeClient());
        game.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // Aucune navigation vers Internet depuis ce prototype hors ligne.
                String url = request.getUrl().toString();
                return !url.startsWith("file:///android_asset/");
            }
        });
        setContentView(game);
        game.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
        // La navigation des cinq modules est gérée dans l'application Web.
        game.evaluateJavascript(
            "(function(){if(typeof state!=='undefined'&&state.screen!=='title'){" +
            "go(state.screen==='base'?'title':'base');return true;}return false;})()",
            value -> { if (!"true".equals(value)) MainActivity.super.onBackPressed(); }
        );
    }

    @Override
    protected void onDestroy() {
        if (game != null) {
            game.destroy();
            game = null;
        }
        super.onDestroy();
    }
}
