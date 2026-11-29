package top.imagentx.meteortv;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

public class MainActivity extends Activity {
    private static final String START_URL = "https://www.imagentx.top/zh/tv";

    private static final String TV_BOOT_JS =
            "(function(){" +
            "if(window.__meteorTvKeys)return;window.__meteorTvKeys=true;" +
            "var arrows={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4};" +
            "window.addEventListener('keydown',function(e){" +
            "if(!arrows[e.key])return;" +
            "if(document.body&&document.body.style.overflow==='hidden')return;" +
            "var active=document.activeElement;" +
            "if(active&&(active.tagName==='INPUT'||active.tagName==='TEXTAREA'))return;" +
            "var cards=Array.prototype.slice.call(document.querySelectorAll('[data-tv-card]')).filter(function(c){return c.offsetParent!==null;});" +
            "if(!cards.length)return;" +
            "var index=cards.indexOf(active);" +
            "if(index<0){cards[0].focus();e.preventDefault();e.stopPropagation();return;}" +
            "var next=cards[Math.min(cards.length-1,Math.max(0,index+arrows[e.key]))];" +
            "if(next){next.focus();e.preventDefault();e.stopPropagation();}" +
            "},true);" +
            "var style=document.getElementById('meteor-tv-app-only');" +
            "if(!style){style=document.createElement('style');style.id='meteor-tv-app-only';" +
            "style.textContent='header,footer{display:none!important}main{padding-top:0!important}body{background:#05060a!important}';" +
            "document.head.appendChild(style);}" +
            "var first=document.querySelector('[data-tv-card]');if(first)first.focus();" +
            "})()";

    private static final String LOGIN_BOOT_JS =
            "(function(){" +
            "if(window.__meteorTvLogin)return;window.__meteorTvLogin=true;" +
            "function fields(){return Array.prototype.slice.call(document.querySelectorAll('input,button,a[href]')).filter(function(n){return n.offsetParent!==null&&!n.disabled;});}" +
            "var initial=fields();if(initial.length)initial[0].focus();" +
            "window.addEventListener('keydown',function(e){" +
            "if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;" +
            "var list=fields();if(!list.length)return;" +
            "var index=list.indexOf(document.activeElement);if(index<0)index=-1;" +
            "index=(index+(e.key==='ArrowDown'?1:-1)+list.length)%list.length;" +
            "list[index].focus();e.preventDefault();e.stopPropagation();" +
            "},true);" +
            "})()";

    private FrameLayout root;
    private WebView webView;
    private TextView loading;
    private WebChromeClient chromeClient;
    private View customView;
    private WebChromeClient.CustomViewCallback customViewCallback;

    private int dp(int value) {
        return (int) (value * getResources().getDisplayMetrics().density + 0.5f);
    }

    private void hideSystemUi() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        hideSystemUi();

        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(5, 6, 10));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(5, 6, 10));
        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        loading = new TextView(this);
        loading.setText("Meteor TV");
        loading.setTextColor(Color.WHITE);
        loading.setTextSize(36);
        loading.setGravity(Gravity.CENTER);
        loading.setBackgroundColor(Color.rgb(5, 6, 10));
        root.addView(loading, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        setContentView(root);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setUserAgentString(settings.getUserAgentString() + " MeteorTV/1.0");

        CookieManager cookieManager = CookieManager.getInstance();
        cookieManager.setAcceptCookie(true);
        cookieManager.setAcceptThirdPartyCookies(webView, true);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                // 电视专用：只允许影院页和登录页；站内其它页面、注册/找回密码和站外链接
                // 全部吞掉，避免这台电视被当成普通浏览器。
                if (url == null || !(url.startsWith("http://") || url.startsWith("https://"))) return true;
                Uri uri = Uri.parse(url);
                String host = uri.getHost();
                String path = uri.getPath();
                if (host == null || path == null) return true;
                boolean siteHost = host.equals("www.imagentx.top") || host.equals("imagentx.top");
                if (!siteHost) return true;
                return !(path.startsWith("/zh/tv")
                        || path.startsWith("/zh/login")
                        || path.startsWith("/en/tv")
                        || path.startsWith("/en/login"));
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                loading.setVisibility(View.GONE);
                webView.setVisibility(View.VISIBLE);
                CookieManager.getInstance().flush();
                if (isTvPage()) {
                    focusTvPage();
                } else if (url != null && url.contains("/login")) {
                    view.evaluateJavascript(LOGIN_BOOT_JS, null);
                }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) {
                    showUnavailable("无法连接 Meteor TV，请检查电视网络后重新打开。");
                }
            }

            @Override
            public void onReceivedHttpError(WebView view, WebResourceRequest request, android.webkit.WebResourceResponse response) {
                if (request.isForMainFrame() && response != null && response.getStatusCode() >= 400) {
                    showUnavailable("Meteor TV 暂时不可用（HTTP " + response.getStatusCode() + "）。");
                }
            }
        });

        chromeClient = new WebChromeClient() {
            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                if (customView != null) {
                    callback.onCustomViewHidden();
                    return;
                }
                customView = view;
                customViewCallback = callback;
                root.addView(customView, new FrameLayout.LayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
                webView.setVisibility(View.GONE);
                loading.setVisibility(View.GONE);
                hideSystemUi();
            }

            @Override
            public void onHideCustomView() {
                if (customView == null) return;
                root.removeView(customView);
                customView = null;
                if (customViewCallback != null) {
                    customViewCallback.onCustomViewHidden();
                    customViewCallback = null;
                }
                webView.setVisibility(View.VISIBLE);
                hideSystemUi();
            }
        };
        webView.setWebChromeClient(chromeClient);

        webView.loadUrl(START_URL);
    }

    private boolean isTvPage() {
        String url = webView == null ? null : webView.getUrl();
        return url != null && url.contains("/tv") && !url.contains("/login");
    }

    private void focusTvPage() {
        if (!isTvPage()) return;
        webView.evaluateJavascript(TV_BOOT_JS, null);
        webView.postDelayed(new Runnable() {
            @Override
            public void run() {
                if (isTvPage()) webView.evaluateJavascript(TV_BOOT_JS, null);
            }
        }, 1600);
    }

    private void showUnavailable(String message) {
        webView.setVisibility(View.GONE);
        loading.setText(message + "\n\n按返回键退出，重新打开本应用即可重试。");
        loading.setTextSize(22);
        loading.setPadding(dp(56), dp(40), dp(56), dp(40));
        loading.setLineSpacing(dp(8), 1.0f);
        loading.setVisibility(View.VISIBLE);
    }

    private void sendArrow(String key) {
        String js = "(function(){window.dispatchEvent(new KeyboardEvent('keydown',{key:'"
                + key + "',bubbles:true,cancelable:true}));})()";
        webView.evaluateJavascript(js, null);
    }

    private void handleBack() {
        if (customView != null) {
            chromeClient.onHideCustomView();
            return;
        }
        if (isTvPage()) {
            webView.evaluateJavascript(
                    "(function(){if(document.body&&document.body.style.overflow==='hidden'){window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return true;}return false;})()",
                    new ValueCallback<String>() {
                        @Override
                        public void onReceiveValue(String value) {
                            if ("true".equals(value)) return;
                            if (webView.canGoBack()) webView.goBack(); else finish();
                        }
                    });
            return;
        }
        if (webView != null && webView.canGoBack()) webView.goBack(); else finish();
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK) {
            handleBack();
            return true;
        }
        if (event.getAction() == KeyEvent.ACTION_DOWN && isTvPage()) {
            if (keyCode == KeyEvent.KEYCODE_DPAD_LEFT) { sendArrow("ArrowLeft"); return true; }
            if (keyCode == KeyEvent.KEYCODE_DPAD_RIGHT) { sendArrow("ArrowRight"); return true; }
            if (keyCode == KeyEvent.KEYCODE_DPAD_UP) { sendArrow("ArrowUp"); return true; }
            if (keyCode == KeyEvent.KEYCODE_DPAD_DOWN) { sendArrow("ArrowDown"); return true; }
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemUi();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.stopLoading();
            webView.destroy();
        }
        super.onDestroy();
    }
}
