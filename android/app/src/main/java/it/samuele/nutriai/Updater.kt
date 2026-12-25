package it.samuele.nutriai

import android.content.Context
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.util.zip.ZipInputStream

/**
 * Aggiornamento automatico dell'app (la parte web) senza reinstallare l'APK.
 * Ad ogni compilazione su GitHub vengono pubblicati nella Release "latest":
 *   - version.json  -> {"web": N}
 *   - web.zip       -> tutta l'app web
 * Se N è più alto della versione in uso, il pacchetto viene scaricato in filesDir/ota/web.
 * Profilo e pasti (localStorage) non vengono toccati.
 */
class Updater(private val ctx: Context) {
    private val root = File(ctx.filesDir, "ota").also { it.mkdirs() }
    private val live = File(root, "web")

    /** Versione dell'app web dentro l'APK. */
    fun bundledVersion(): Int = readVersion { ctx.assets.open("web/version.json").bufferedReader().use { r -> r.readText() } }

    /** Versione scaricata (0 se assente). */
    private fun otaVersion(): Int = readVersion { File(live, "version.json").readText() }

    /** True se c'è una copia scaricata valida e più recente di quella dell'APK. */
    fun useDownloaded(): Boolean {
        val ok = otaVersion() > bundledVersion() && File(live, "index.html").exists()
        if (!ok && live.exists()) live.deleteRecursively()   // APK nuovo: la copia vecchia non serve più
        return ok
    }

    val rootDir: File get() = root

    /** Controlla online e, se serve, scarica e installa. Restituisce true se ha aggiornato. */
    fun checkAndInstall(): Boolean {
        val current = maxOf(bundledVersion(), otaVersion())
        val remote = JSONObject(httpText("$BASE/version.json")).getInt("web")
        if (remote <= current) return false

        val tmp = File(root, "tmp"); tmp.deleteRecursively(); tmp.mkdirs()
        val zip = File(ctx.cacheDir, "web.zip")
        try {
            download("$BASE/web.zip", zip)
            unzip(zip, tmp)
            val newVer = readVersion { File(tmp, "version.json").readText() }
            if (!File(tmp, "index.html").exists() || newVer != remote) { tmp.deleteRecursively(); return false }
            live.deleteRecursively()
            return tmp.renameTo(live)
        } finally { zip.delete() }
    }

    private fun readVersion(read: () -> String): Int =
        try { JSONObject(read()).getInt("web") } catch (e: Exception) { 0 }

    private fun open(url: String): HttpURLConnection =
        (URL(url).openConnection() as HttpURLConnection).apply {
            connectTimeout = 10_000; readTimeout = 20_000; instanceFollowRedirects = true
            setRequestProperty("Cache-Control", "no-cache")
        }

    private fun httpText(url: String): String {
        val c = open(url)
        try { check(c.responseCode == 200) { "HTTP ${c.responseCode}" }; return c.inputStream.bufferedReader().use { it.readText() } }
        finally { c.disconnect() }
    }

    private fun download(url: String, to: File) {
        val c = open(url)
        try {
            check(c.responseCode == 200) { "HTTP ${c.responseCode}" }
            c.inputStream.use { i -> to.outputStream().use { o -> i.copyTo(o) } }
        } finally { c.disconnect() }
    }

    private fun unzip(zip: File, dest: File) {
        val base = dest.canonicalPath + File.separator
        ZipInputStream(zip.inputStream().buffered()).use { z ->
            var e = z.nextEntry
            while (e != null) {
                val out = File(dest, e.name)
                require(out.canonicalPath.startsWith(base)) { "percorso non valido" }   // protezione "zip slip"
                if (e.isDirectory) out.mkdirs() else { out.parentFile?.mkdirs(); out.outputStream().use { z.copyTo(it) } }
                e = z.nextEntry
            }
        }
    }

    companion object {
        const val BASE = "https://github.com/SamueleBrizi/nutriai/releases/latest/download"
    }
}
