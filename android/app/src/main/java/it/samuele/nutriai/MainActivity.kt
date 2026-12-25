package it.samuele.nutriai

import android.annotation.SuppressLint
import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.widget.Toast
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.webkit.WebViewAssetLoader

/**
 * Schermata unica: l'app NutriAI (HTML/JS in assets/web) dentro una WebView, tutto offline.
 * All'apertura controlla se su GitHub c'è una versione web più nuova e la scarica da sola (vedi Updater).
 * localStorage resta salvato tra una versione e l'altra (stesso indirizzo interno e stessa firma).
 * Il pulsante foto del pasto apre il selettore di immagini del telefono (onShowFileChooser).
 */
class MainActivity : Activity() {

    private lateinit var web: WebView
    private var fileCallback: ValueCallback<Array<Uri>>? = null
    private lateinit var updater: Updater
    private var lastCheck = 0L

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        updater = Updater(this)
        val loader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .addPathHandler("/ota/", WebViewAssetLoader.InternalStoragePathHandler(this, updater.rootDir))
            .build()

        web = WebView(this)
        web.setBackgroundColor(Color.parseColor("#07080F"))
        with(web.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true      // profilo, pasti e acqua (localStorage)
            allowFileAccess = false
        }
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                loader.shouldInterceptRequest(request.url)
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                request.url.host != "appassets.androidplatform.net"
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(view: WebView, cb: ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                fileCallback?.onReceiveValue(null)
                fileCallback = cb
                return try { startActivityForResult(params.createIntent(), REQ_FILE); true }
                catch (e: Exception) { fileCallback = null; false }
            }
        }
        setContentView(web)
        web.loadUrl(startUrl())
        checkForUpdate()
    }

    /** Usa la versione scaricata se più recente di quella dentro l'APK. */
    private fun startUrl() = "https://appassets.androidplatform.net/" +
        (if (updater.useDownloaded()) "ota/web/index.html" else "assets/web/index.html")

    /** Controllo aggiornamenti in background (al massimo ogni 20 minuti); senza rete non succede nulla. */
    private fun checkForUpdate() {
        val now = System.currentTimeMillis()
        if (now - lastCheck < 20 * 60_000L) return
        lastCheck = now
        Thread {
            try {
                if (updater.checkAndInstall()) runOnUiThread {
                    Toast.makeText(this, "NutriAI aggiornata", Toast.LENGTH_SHORT).show()
                    web.loadUrl(startUrl())
                }
            } catch (e: Exception) { /* offline o GitHub non raggiungibile: si riprova più tardi */ }
        }.start()
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == REQ_FILE) {
            fileCallback?.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultCode, data))
            fileCallback = null
        } else super.onActivityResult(requestCode, resultCode, data)
    }

    override fun onResume() { super.onResume(); web.onResume(); checkForUpdate() }
    override fun onPause() { web.onPause(); super.onPause() }

    @Deprecated("Gestito a mano per compatibilità con tutte le versioni di Android")
    override fun onBackPressed() { moveTaskToBack(true) }

    companion object { private const val REQ_FILE = 1001 }
}
