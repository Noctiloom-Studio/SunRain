package fr.sunrain.app;

import android.app.Activity;
import android.os.Bundle;
import android.graphics.Color;
import android.graphics.Insets;
import android.os.Build;
import android.view.WindowInsets;
import android.widget.FrameLayout;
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
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                // Le conteneur natif respecte deja l'encoche et les barres systeme.
                // Retirer le deuxieme jeu de marges CSS (espace vide haut/bas).
                if (url.startsWith("file:///android_asset/")) {
                    view.evaluateJavascript(
                        "document.documentElement.classList.add('sunrain-native-insets');",
                        null
                    );
                }
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // Aucune navigation vers Internet depuis ce prototype hors ligne.
                String url = request.getUrl().toString();
                return !url.startsWith("file:///android_asset/");
            }
        });
        // Sur Android 15+ (API 35), les applications ciblant SDK 35
        // dessinent sous les barres systeme par defaut. La WebView ne doit
        // jamais passer sous l'encoche, la barre d'etat ou la navigation.
        FrameLayout safeContainer = new FrameLayout(this);
        safeContainer.setBackgroundColor(Color.rgb(6, 19, 31));
        safeContainer.setClipToPadding(true);
        safeContainer.addView(game, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT));

        if (Build.VERSION.SDK_INT >= 35) {
            safeContainer.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets safe = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return insets;
            });
        }

        setContentView(safeContainer);
        if (Build.VERSION.SDK_INT >= 35) {
            safeContainer.requestApplyInsets();
        }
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
