plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Il numero di build arriva da GitHub Actions: ogni compilazione ha una versione più alta,
// così l'APK nuovo si installa sopra quello vecchio senza perdere profilo e pasti.
val runNumber = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()

android {
    namespace = "it.samuele.nutriai"
    compileSdk = 34

    defaultConfig {
        applicationId = "it.samuele.nutriai"
        minSdk = 24
        targetSdk = 34
        versionCode = runNumber
        versionName = "1.0.$runNumber"
    }

    // Chiave fissa inclusa nel progetto: gli aggiornamenti si installano sopra senza disinstallare.
    signingConfigs {
        create("nutriai") {
            storeFile = file("nutriai.keystore")
            storePassword = "nutriai2026"
            keyAlias = "nutriai"
            keyPassword = "nutriai2026"
        }
    }
    buildTypes {
        getByName("debug") { signingConfig = signingConfigs.getByName("nutriai") }
        getByName("release") {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("nutriai")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    lint {
        checkReleaseBuilds = false
        abortOnError = false
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.webkit:webkit:1.11.0")
}
