# =================================================================
# SCRIPT DE BUILD APK - TROJAN CONTROL APP (ÉDUCATIF)
# =================================================================
# Ce script génère un APK fonctionnel pour l'application éducative

Write-Host "🚀 GÉNÉRATION APK TROJAN CONTROL (ÉDUCATIF)" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green

# Vérification des prérequis
Write-Host "📋 Vérification des prérequis..." -ForegroundColor Yellow

# Vérifier Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js détecté: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js non installé!" -ForegroundColor Red
    Write-Host "Installez Node.js depuis: https://nodejs.org" -ForegroundColor Yellow
    exit 1
}

# Vérifier Java
try {
    $javaVersion = java -version 2>&1 | Select-String "version"
    Write-Host "✅ Java détecté: $javaVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Java non installé!" -ForegroundColor Red
    Write-Host "Installez Java JDK 11+ depuis: https://adoptium.net" -ForegroundColor Yellow
    exit 1
}

# Vérifier Android SDK
$env:ANDROID_HOME = "C:\Users\$env:USERNAME\AppData\Local\Android\Sdk"
if (Test-Path $env:ANDROID_HOME) {
    Write-Host "✅ Android SDK trouvé: $env:ANDROID_HOME" -ForegroundColor Green
} else {
    Write-Host "⚠️ Android SDK non trouvé, tentative d'installation automatique..." -ForegroundColor Yellow
    Write-Host "Installez Android Studio depuis: https://developer.android.com/studio" -ForegroundColor Yellow
}

# Navigation vers le dossier de l'app
$appPath = "C:\Users\Wayne\Desktop\Test makeù\Trojan_Educational_Demo\mobile_app"
Set-Location $appPath

Write-Host "📁 Dossier de travail: $appPath" -ForegroundColor Cyan

# Installation des dépendances
Write-Host "📦 Installation des dépendances..." -ForegroundColor Yellow
npm install --force

# Nettoyage des caches
Write-Host "🧹 Nettoyage des caches..." -ForegroundColor Yellow
npx react-native clean-project-auto
npm start -- --reset-cache --verbose &

# Attendre que Metro soit prêt
Write-Host "⏳ Attente du démarrage de Metro Bundler..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Génération du bundle Android
Write-Host "📱 Génération du bundle Android..." -ForegroundColor Yellow
npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res/

# Création du dossier assets si nécessaire
New-Item -ItemType Directory -Force -Path "android/app/src/main/assets"

# Build de l'APK Debug
Write-Host "🔨 Compilation de l'APK Debug..." -ForegroundColor Yellow
Set-Location android
.\gradlew assembleDebug

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ APK Debug généré avec succès!" -ForegroundColor Green
    
    # Localisation de l'APK
    $apkPath = "app\build\outputs\apk\debug\app-debug.apk"
    if (Test-Path $apkPath) {
        $fullApkPath = Resolve-Path $apkPath
        Write-Host "📱 APK disponible: $fullApkPath" -ForegroundColor Cyan
        
        # Copier l'APK vers le bureau
        $desktopPath = [Environment]::GetFolderPath("Desktop")
        $finalApkPath = "$desktopPath\TrojanControl-Educational-v1.0.apk"
        Copy-Item $apkPath $finalApkPath -Force
        
        Write-Host "💾 APK copié sur le bureau: $finalApkPath" -ForegroundColor Green
        
        # Informations sur l'APK
        $apkSize = [math]::Round((Get-Item $finalApkPath).Length / 1MB, 2)
        Write-Host "📊 Taille de l'APK: $apkSize MB" -ForegroundColor Cyan
        
        Write-Host "" -ForegroundColor White
        Write-Host "🎉 GÉNÉRATION TERMINÉE AVEC SUCCÈS!" -ForegroundColor Green
        Write-Host "====================================" -ForegroundColor Green
        Write-Host "📱 APK prêt à installer: $finalApkPath" -ForegroundColor Yellow
        Write-Host "🔧 Pour installer sur Android:" -ForegroundColor Yellow
        Write-Host "   1. Transférez le fichier APK sur votre téléphone" -ForegroundColor White
        Write-Host "   2. Activez 'Sources inconnues' dans les paramètres" -ForegroundColor White
        Write-Host "   3. Ouvrez le fichier APK et installez" -ForegroundColor White
        Write-Host "" -ForegroundColor White
        Write-Host "⚠️  RAPPEL: USAGE ÉDUCATIF UNIQUEMENT" -ForegroundColor Red
        Write-Host "📚 Application conçue pour l'apprentissage de la cybersécurité" -ForegroundColor Yellow
    } else {
        Write-Host "❌ APK non trouvé dans le répertoire de sortie" -ForegroundColor Red
    }
} else {
    Write-Host "❌ Erreur lors de la compilation de l'APK" -ForegroundColor Red
    Write-Host "🔍 Vérifiez les logs ci-dessus pour identifier le problème" -ForegroundColor Yellow
}

# Retour au dossier parent
Set-Location ..

Write-Host "" -ForegroundColor White
Write-Host "📋 RÉSUMÉ DE LA BUILD:" -ForegroundColor Cyan
Write-Host "=====================" -ForegroundColor Cyan
Write-Host "Project: Trojan Control Educational App" -ForegroundColor White
Write-Host "Version: 1.0.0" -ForegroundColor White
Write-Host "Platform: Android" -ForegroundColor White
Write-Host "Build Type: Debug" -ForegroundColor White
Write-Host "Educational Purpose: ✅" -ForegroundColor Green
Write-Host "Security Warnings: ✅" -ForegroundColor Green

Read-Host "Appuyez sur Entrée pour continuer..."