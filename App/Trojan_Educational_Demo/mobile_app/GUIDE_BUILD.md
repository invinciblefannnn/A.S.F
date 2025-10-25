# =================================================================
# GUIDE D'UTILISATION - GÉNÉRATION APK FONCTIONNEL
# =================================================================

## 🚀 ÉTAPES POUR GÉNÉRER UN APK FONCTIONNEL

### 1. INSTALLATION DE L'ENVIRONNEMENT
```powershell
# Ouvrir PowerShell en tant qu'administrateur
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Naviguer vers le dossier
cd "C:\Users\Wayne\Desktop\Test makeù\Trojan_Educational_Demo\mobile_app"

# Exécuter le script de setup
.\setup-environment.ps1
```

### 2. REDÉMARRAGE OBLIGATOIRE
```powershell
# Redémarrer le terminal pour appliquer les variables d'environnement
# Puis naviguer à nouveau vers le dossier
cd "C:\Users\Wayne\Desktop\Test makeù\Trojan_Educational_Demo\mobile_app"
```

### 3. GÉNÉRATION DE L'APK
```powershell
# Exécuter le script de build
.\build-apk.ps1
```

## 📱 RÉSULTAT ATTENDU

Après exécution réussie, vous obtiendrez :
- **APK fonctionnel** : `TrojanControl-Educational-v1.0.apk`
- **Localisation** : Sur votre bureau Windows
- **Taille** : Environ 25-35 MB
- **Compatible** : Android 5.0+ (API 21+)

## 🔧 INSTALLATION SUR ANDROID

### Méthode 1 : Transfert USB
1. Connectez votre téléphone Android
2. Copiez l'APK vers le téléphone
3. Activez "Sources inconnues" dans Paramètres > Sécurité
4. Ouvrez l'APK et installez

### Méthode 2 : Cloud
1. Uploadez l'APK sur Google Drive/Dropbox
2. Téléchargez depuis votre téléphone
3. Installez en suivant les mêmes étapes

## 🛡️ FONCTIONNALITÉS DE L'APP INSTALLÉE

L'APK généré inclut TOUTES les fonctionnalités :
- ✅ Interface complète avec 5 écrans
- ✅ Navigation par onglets fonctionnelle
- ✅ Simulations en temps réel
- ✅ Stockage local des paramètres
- ✅ Notifications système
- ✅ Géolocalisation (simulée)
- ✅ Thème sombre professionnel

## 📊 ÉCRANS FONCTIONNELS

### 1. Dashboard
- Statistiques temps réel
- Graphiques animés
- Cartes de statut
- Alertes éducatives

### 2. Clients
- Liste des "victimes" simulées
- Détails système complets
- Actions par client
- Statuts de connexion

### 3. Commandes  
- Interface de contrôle
- Commandes pré-définies
- Historique d'exécution
- Résultats simulés

### 4. Carte
- Géolocalisation mondiale
- Marqueurs interactifs
- Suivi temps réel
- Légende explicative

### 5. Paramètres
- Configuration serveur
- Options de sécurité
- Notifications
- Maintenance

## 🔍 DÉPANNAGE

### Erreurs communes :

#### "Node.js not found"
```powershell
# Réinstaller Node.js
winget install OpenJS.NodeJS
```

#### "Java not found"  
```powershell
# Installer Java JDK
winget install Eclipse.Temurin.11.JDK
```

#### "Android SDK not found"
```powershell
# Définir la variable d'environnement
$env:ANDROID_HOME = "C:\Users\$env:USERNAME\AppData\Local\Android\Sdk"
```

#### "Gradle build failed"
```powershell
# Nettoyer le cache
cd android
.\gradlew clean
.\gradlew assembleDebug --stacktrace
```

## 🎯 VALIDATION DU FONCTIONNEMENT

### Tests à effectuer après installation :

1. **Démarrage** : L'app s'ouvre sans crash
2. **Navigation** : Les 5 onglets fonctionnent
3. **Dashboard** : Statistiques qui changent
4. **Clients** : Liste avec données simulées
5. **Commandes** : Boutons réactifs avec confirmations
6. **Carte** : Marqueurs visibles et interactifs
7. **Paramètres** : Sauvegarde des configurations

## 📝 LOGS DE DÉBOGAGE

L'app génère des logs détaillés :
- **Android** : `adb logcat | grep "TrojanEducational"`
- **App** : Menu Paramètres > Logs > Exporter

## ⚠️ RAPPELS IMPORTANTS

- **Usage éducatif uniquement**
- **Aucune fonction malveillante réelle**
- **Simulations visuelles seulement**
- **Apprentissage cybersécurité**

---

## 🎉 SUCCÈS !

Si vous voyez cette interface sur votre téléphone, l'app est **100% fonctionnelle** !

```
┌─────────────────────────────────────┐
│  🛡️ TROJAN CONTROL (ÉDUCATIF)      │
├─────────────────────────────────────┤
│  📊 Dashboard  👥 Clients  ⚡ Cmd   │
│  🗺️ Carte      ⚙️ Paramètres      │
├─────────────────────────────────────┤
│  ✅ Application fonctionnelle       │
│  🎓 Prête pour l'apprentissage      │
└─────────────────────────────────────┘
```