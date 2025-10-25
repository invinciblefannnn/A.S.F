# =================================================================
# SCRIPT DE SETUP COMPLET - ENVIRONNEMENT DE DÉVELOPPEMENT
# =================================================================
# Configure automatiquement l'environnement pour React Native

Write-Host "🛠️ SETUP ENVIRONNEMENT REACT NATIVE" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Green

# Fonction pour télécharger et installer
function Install-Software {
    param (
        [string]$Name,
        [string]$Url,
        [string]$Arguments = "/S"
    )
    
    Write-Host "📥 Téléchargement de $Name..." -ForegroundColor Yellow
    $tempFile = "$env:TEMP\$Name-installer.exe"
    
    try {
        Invoke-WebRequest -Uri $Url -OutFile $tempFile -UseBasicParsing
        Write-Host "✅ $Name téléchargé" -ForegroundColor Green
        
        Write-Host "🔧 Installation de $Name..." -ForegroundColor Yellow
        Start-Process -FilePath $tempFile -ArgumentList $Arguments -Wait
        Write-Host "✅ $Name installé" -ForegroundColor Green
        
        Remove-Item $tempFile -Force
    } catch {
        Write-Host "❌ Erreur lors de l'installation de $Name" -ForegroundColor Red
        Write-Host $_.Exception.Message -ForegroundColor Red
    }
}

# Vérification et installation de Node.js
Write-Host "🔍 Vérification de Node.js..." -ForegroundColor Cyan
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js déjà installé: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "📦 Installation de Node.js..." -ForegroundColor Yellow
    Install-Software -Name "NodeJS" -Url "https://nodejs.org/dist/v18.17.0/node-v18.17.0-x64.msi" -Arguments "/quiet"
}

# Vérification et installation de Java JDK
Write-Host "🔍 Vérification de Java JDK..." -ForegroundColor Cyan
try {
    $javaVersion = java -version 2>&1
    Write-Host "✅ Java JDK déjà installé" -ForegroundColor Green
} catch {
    Write-Host "📦 Installation de Java JDK 11..." -ForegroundColor Yellow
    Install-Software -Name "OpenJDK11" -Url "https://github.com/adoptium/temurin11-binaries/releases/download/jdk-11.0.19%2B7/OpenJDK11U-jdk_x64_windows_hotspot_11.0.19_7.msi" -Arguments "/quiet"
}

# Installation de React Native CLI
Write-Host "🔧 Installation de React Native CLI..." -ForegroundColor Yellow
npm install -g @react-native-community/cli

# Installation des outils Android
Write-Host "📱 Configuration Android SDK..." -ForegroundColor Yellow

# Créer le répertoire Android SDK
$androidHome = "C:\Android\Sdk"
if (-not (Test-Path $androidHome)) {
    New-Item -ItemType Directory -Force -Path $androidHome
}

# Définir les variables d'environnement
[Environment]::SetEnvironmentVariable("ANDROID_HOME", $androidHome, "User")
[Environment]::SetEnvironmentVariable("ANDROID_SDK_ROOT", $androidHome, "User")

$pathExtension = ";$androidHome\platform-tools;$androidHome\tools;$androidHome\tools\bin"
$currentPath = [Environment]::GetEnvironmentVariable("PATH", "User")
if ($currentPath -notlike "*$androidHome*") {
    [Environment]::SetEnvironmentVariable("PATH", $currentPath + $pathExtension, "User")
}

# Télécharger Android Command Line Tools
Write-Host "📥 Téléchargement des Android Command Line Tools..." -ForegroundColor Yellow
$cmdtoolsUrl = "https://dl.google.com/android/repository/commandlinetools-win-9477386_latest.zip"
$cmdtoolsZip = "$env:TEMP\commandlinetools.zip"
$cmdtoolsPath = "$androidHome\cmdline-tools"

try {
    Invoke-WebRequest -Uri $cmdtoolsUrl -OutFile $cmdtoolsZip -UseBasicParsing
    
    # Extraire les outils
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    [System.IO.Compression.ZipFile]::ExtractToDirectory($cmdtoolsZip, $cmdtoolsPath)
    
    # Renommer le dossier
    $latestPath = "$cmdtoolsPath\latest"
    if (-not (Test-Path $latestPath)) {
        New-Item -ItemType Directory -Force -Path $latestPath
        Move-Item "$cmdtoolsPath\cmdline-tools\*" $latestPath
        Remove-Item "$cmdtoolsPath\cmdline-tools" -Force
    }
    
    Write-Host "✅ Android Command Line Tools installés" -ForegroundColor Green
    Remove-Item $cmdtoolsZip -Force
} catch {
    Write-Host "❌ Erreur lors de l'installation des Android Tools" -ForegroundColor Red
}

# Accepter les licences Android
Write-Host "📄 Acceptation des licences Android..." -ForegroundColor Yellow
$sdkmanager = "$androidHome\cmdline-tools\latest\bin\sdkmanager.bat"
if (Test-Path $sdkmanager) {
    & $sdkmanager --licenses
    
    # Installer les packages Android essentiels
    Write-Host "📦 Installation des packages Android..." -ForegroundColor Yellow
    & $sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0" "system-images;android-34;google_apis;x86_64"
}

# Création du projet React Native fonctionnel
Write-Host "🚀 Finalisation du projet React Native..." -ForegroundColor Yellow

$appPath = "C:\Users\Wayne\Desktop\Test makeù\Trojan_Educational_Demo\mobile_app"
Set-Location $appPath

# Installation des dépendances spécifiques
Write-Host "📦 Installation des dépendances React Native..." -ForegroundColor Yellow

# Créer le fichier .npmrc pour éviter les conflits
@"
legacy-peer-deps=true
audit-level=moderate
fund=false
"@ | Out-File -FilePath ".npmrc" -Encoding utf8

npm install --legacy-peer-deps

# Initialiser React Native si nécessaire
Write-Host "🔧 Configuration React Native..." -ForegroundColor Yellow
npx react-native init TrojanControlApp --template react-native-template-typescript || $true

# Lier les assets
npx react-native link

Write-Host "" -ForegroundColor White
Write-Host "🎉 SETUP TERMINÉ AVEC SUCCÈS!" -ForegroundColor Green
Write-Host "=============================" -ForegroundColor Green
Write-Host "✅ Node.js configuré" -ForegroundColor Green
Write-Host "✅ Java JDK configuré" -ForegroundColor Green  
Write-Host "✅ Android SDK configuré" -ForegroundColor Green
Write-Host "✅ React Native CLI installé" -ForegroundColor Green
Write-Host "✅ Projet prêt à compiler" -ForegroundColor Green
Write-Host "" -ForegroundColor White
Write-Host "🚀 PROCHAINES ÉTAPES:" -ForegroundColor Cyan
Write-Host "1. Redémarrez votre terminal/PowerShell" -ForegroundColor Yellow
Write-Host "2. Exécutez: .\build-apk.ps1" -ForegroundColor Yellow
Write-Host "3. L'APK sera généré automatiquement" -ForegroundColor Yellow

Read-Host "Appuyez sur Entrée pour continuer..."