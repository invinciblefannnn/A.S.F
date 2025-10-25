/**
 * TROJAN EDUCATIF - SCRIPTS JAVASCRIPT
 * ====================================
 * ATTENTION: CECI EST UN OUTIL EDUCATIF UNIQUEMENT!
 * Ce script montre comment les trojans utilisent JavaScript pour diverses tâches.
 * NE PAS UTILISER À DES FINS MALVEILLANTES!
 * 
 * Auteur: Démonstration éducative
 * Objectif: Comprendre les techniques utilisées par les malwares
 */

console.log("🎯 TROJAN EDUCATIF - Scripts JavaScript chargés");
console.log("⚠️  ATTENTION: OUTIL EDUCATIF UNIQUEMENT!");

/**
 * Module de persistence - Comment les trojans persistent sur le système
 */
const PersistenceModule = {
    
    /**
     * Simulation de création d'entrée de registre (Windows)
     * Dans un vrai trojan, ceci utiliserait des API système
     */
    simulateRegistryPersistence: function() {
        console.log("📝 [DEMO] Simulation: Ajout d'entrée de registre pour persistence");
        console.log("   Clé: HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run");
        console.log("   Valeur: TrojanDemo = C:\\Users\\%USERNAME%\\AppData\\Local\\client.exe");
        
        // Dans la réalité, ceci utiliserait:
        // - WScript.Shell sur Windows
        // - Crontab sur Linux
        // - LaunchAgents sur macOS
        
        return {
            success: true,
            method: "registry_run_key",
            location: "HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run"
        };
    },
    
    /**
     * Simulation de copie du fichier dans un dossier système
     */
    simulateFileCopy: function() {
        console.log("📁 [DEMO] Simulation: Copie du fichier vers dossier système");
        console.log("   Source: client.exe");
        console.log("   Destination: C:\\Users\\%USERNAME%\\AppData\\Local\\WindowsUpdate.exe");
        
        return {
            success: true,
            original_path: "client.exe",
            hidden_path: "C:\\Users\\%USERNAME%\\AppData\\Local\\WindowsUpdate.exe"
        };
    },
    
    /**
     * Simulation de création de tâche planifiée
     */
    simulateScheduledTask: function() {
        console.log("⏰ [DEMO] Simulation: Création de tâche planifiée");
        console.log("   Nom: WindowsUpdateCheck");
        console.log("   Fréquence: Toutes les heures");
        console.log("   Action: Lancer WindowsUpdate.exe");
        
        return {
            success: true,
            task_name: "WindowsUpdateCheck",
            schedule: "hourly",
            executable: "WindowsUpdate.exe"
        };
    }
};

/**
 * Module d'évasion - Techniques pour éviter la détection
 */
const EvasionModule = {
    
    /**
     * Simulation de vérification d'antivirus
     */
    simulateAntivirusCheck: function() {
        console.log("🛡️ [DEMO] Simulation: Détection d'antivirus");
        
        const commonAntivirus = [
            "avast", "kaspersky", "norton", "mcafee", "avira",
            "bitdefender", "eset", "trend", "sophos", "malwarebytes"
        ];
        
        // Simulation de processus détectés
        const detectedAV = commonAntivirus[Math.floor(Math.random() * commonAntivirus.length)];
        
        console.log(`   Antivirus détecté: ${detectedAV}`);
        console.log("   Action: Réduire l'activité du trojan");
        
        return {
            antivirus_detected: true,
            av_name: detectedAV,
            evasion_strategy: "reduce_activity"
        };
    },
    
    /**
     * Simulation de vérification d'environnement virtuel
     */
    simulateVirtualEnvironmentCheck: function() {
        console.log("💻 [DEMO] Simulation: Détection d'environnement virtuel");
        
        const vmIndicators = [
            "VirtualBox", "VMware", "QEMU", "Hyper-V", "Parallels"
        ];
        
        const isVM = Math.random() < 0.3; // 30% de chance d'être en VM
        
        if (isVM) {
            const vmType = vmIndicators[Math.floor(Math.random() * vmIndicators.length)];
            console.log(`   ⚠️  Environnement virtuel détecté: ${vmType}`);
            console.log("   Action: Arrêt du trojan (éviter l'analyse)");
            return { is_virtual: true, vm_type: vmType, action: "terminate" };
        } else {
            console.log("   ✅ Environnement physique détecté");
            console.log("   Action: Continuer l'exécution");
            return { is_virtual: false, action: "continue" };
        }
    },
    
    /**
     * Simulation de délai d'attente pour éviter l'analyse
     */
    simulateSleepEvasion: function(seconds = 60) {
        console.log(`⏳ [DEMO] Simulation: Attente de ${seconds} secondes`);
        console.log("   Objectif: Éviter les sandboxes avec timeout court");
        
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("   ✅ Délai d'attente terminé, reprise de l'activité");
                resolve({ sleep_completed: true, duration: seconds });
            }, 1000); // En réalité ce serait beaucoup plus long
        });
    }
};

/**
 * Module de collecte d'informations
 */
const InformationGatheringModule = {
    
    /**
     * Simulation de collecte d'informations navigateur
     */
    simulateBrowserDataCollection: function() {
        console.log("🌐 [DEMO] Simulation: Collecte de données navigateur");
        
        // Informations simulées qu'un trojan pourrait collecter
        const browserData = {
            user_agent: navigator.userAgent || "Unknown",
            language: navigator.language || "Unknown",
            platform: navigator.platform || "Unknown",
            cookies_count: Math.floor(Math.random() * 100),
            local_storage_items: Math.floor(Math.random() * 50),
            bookmarks_count: Math.floor(Math.random() * 200),
            history_entries: Math.floor(Math.random() * 1000)
        };
        
        console.log("   Données collectées:");
        console.log(`   • User Agent: ${browserData.user_agent}`);
        console.log(`   • Langue: ${browserData.language}`);
        console.log(`   • Plateforme: ${browserData.platform}`);
        console.log(`   • Cookies: ${browserData.cookies_count}`);
        console.log(`   • Éléments localStorage: ${browserData.local_storage_items}`);
        
        return browserData;
    },
    
    /**
     * Simulation de scan de réseaux locaux
     */
    simulateNetworkScan: function() {
        console.log("🔍 [DEMO] Simulation: Scan du réseau local");
        
        // Génération d'adresses IP locales simulées
        const networkDevices = [];
        const baseIP = "192.168.1.";
        
        for (let i = 1; i <= 10; i++) {
            networkDevices.push({
                ip: baseIP + i,
                hostname: `device-${i}.local`,
                ports_open: [22, 80, 443, 445].filter(() => Math.random() > 0.7),
                device_type: ["router", "computer", "printer", "phone"][Math.floor(Math.random() * 4)]
            });
        }
        
        console.log(`   Appareils détectés: ${networkDevices.length}`);
        networkDevices.forEach(device => {
            console.log(`   • ${device.ip} (${device.hostname}) - ${device.device_type}`);
        });
        
        return networkDevices;
    },
    
    /**
     * Simulation de collecte de mots de passe
     */
    simulatePasswordCollection: function() {
        console.log("🔑 [DEMO] Simulation: Recherche de mots de passe stockés");
        
        const passwordSources = [
            "Chrome Saved Passwords",
            "Firefox Logins",
            "Windows Credential Manager",
            "Edge Passwords",
            "Opera Passwords"
        ];
        
        const foundPasswords = [];
        
        passwordSources.forEach(source => {
            const count = Math.floor(Math.random() * 20);
            if (count > 0) {
                foundPasswords.push({
                    source: source,
                    count: count,
                    encrypted: true
                });
            }
        });
        
        console.log("   Sources de mots de passe trouvées:");
        foundPasswords.forEach(source => {
            console.log(`   • ${source.source}: ${source.count} entrées (chiffrées)`);
        });
        
        return foundPasswords;
    }
};

/**
 * Module spécifique mobile
 */
const MobileModule = {
    
    /**
     * Détection spécifique des appareils mobiles
     */
    detectMobileDevice: function() {
        console.log("📱 [DEMO MOBILE] Détection du type d'appareil...");
        
        const userAgent = navigator.userAgent || "";
        const mobileDetectors = {
            android: /Android/i.test(userAgent),
            ios: /iPhone|iPad|iPod/i.test(userAgent),
            windows_mobile: /Windows Phone/i.test(userAgent),
            blackberry: /BlackBerry|BB10/i.test(userAgent),
            mobile_generic: /Mobile|Tablet/i.test(userAgent),
            touch_device: 'ontouchstart' in window || navigator.maxTouchPoints > 0
        };
        
        console.log("   Détection des plateformes mobiles:");
        for (const [platform, detected] of Object.entries(mobileDetectors)) {
            console.log(`   • ${platform}: ${detected ? '✅' : '❌'}`);
        }
        
        const isMobile = Object.values(mobileDetectors).some(detected => detected);
        
        return {
            is_mobile: isMobile,
            platform_details: mobileDetectors,
            screen_orientation: screen.orientation ? screen.orientation.type : 'unknown',
            device_pixel_ratio: window.devicePixelRatio || 1
        };
    },
    
    /**
     * Analyse des capteurs mobiles disponibles
     */
    analyzeMobileSensors: function() {
        console.log("🔍 [DEMO MOBILE] Analyse des capteurs disponibles...");
        
        const sensors = {
            accelerometer: 'DeviceMotionEvent' in window,
            gyroscope: 'DeviceOrientationEvent' in window,
            magnetometer: 'oncompassneedscalibration' in window,
            ambient_light: 'ondevicelight' in window,
            proximity: 'ondeviceproximity' in window,
            vibration: 'vibrate' in navigator,
            geolocation: 'geolocation' in navigator,
            camera: 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices,
            microphone: 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices
        };
        
        console.log("   Capteurs détectés:");
        for (const [sensor, available] of Object.entries(sensors)) {
            console.log(`   • ${sensor}: ${available ? '✅' : '❌'}`);
        }
        
        return sensors;
    },
    
    /**
     * Test d'accès aux permissions mobiles
     */
    testMobilePermissions: async function() {
        console.log("🔐 [DEMO MOBILE] Test des permissions...");
        
        const permissions = {};
        
        // Test permissions API (Chrome/Edge)
        if ('permissions' in navigator) {
            const permissionsToTest = [
                'camera', 'microphone', 'geolocation', 
                'notifications', 'accelerometer', 'gyroscope'
            ];
            
            for (const permission of permissionsToTest) {
                try {
                    const result = await navigator.permissions.query({name: permission});
                    permissions[permission] = result.state;
                    console.log(`   • ${permission}: ${result.state}`);
                } catch (e) {
                    permissions[permission] = 'not_supported';
                }
            }
        }
        
        return permissions;
    },
    
    /**
     * Simulation de vol de données mobiles spécifiques
     */
    simulateMobileDataTheft: function() {
        console.log("📱 [DEMO MOBILE] Simulation vol de données mobiles...");
        
        const mobileData = {
            // Données de navigation mobile
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight,
                orientation: screen.orientation ? screen.orientation.angle : 0
            },
            
            // Historique de navigation (simulé)
            browsing_history: [
                "https://mobile.facebook.com",
                "https://m.twitter.com", 
                "https://www.instagram.com",
                "https://mobile.whatsapp.com",
                "https://m.youtube.com"
            ],
            
            // Applications web installées (PWA)
            installed_apps: this.getInstalledPWAs(),
            
            // Données de formulaires (simulées)
            form_data: {
                saved_passwords: "❌ Accès refusé pour sécurité",
                autofill_data: "❌ Accès refusé pour sécurité",
                search_history: ["météo paris", "restaurant près de moi", "horaires train"]
            },
            
            // Informations réseau
            network_info: this.getNetworkInfo(),
            
            timestamp: new Date().toISOString()
        };
        
        console.log("   Données mobiles collectées (simulées):");
        console.log(`   • Orientation: ${mobileData.viewport.orientation}°`);
        console.log(`   • Viewport: ${mobileData.viewport.width}x${mobileData.viewport.height}`);
        console.log(`   • Apps installées: ${mobileData.installed_apps.length}`);
        
        return mobileData;
    },
    
    getInstalledPWAs: function() {
        // Simulation - dans la réalité, les PWAs sont plus difficiles à énumérer
        const commonPWAs = [
            { name: "Twitter", url: "https://mobile.twitter.com" },
            { name: "Instagram", url: "https://www.instagram.com" },
            { name: "WhatsApp Web", url: "https://web.whatsapp.com" }
        ];
        
        return commonPWAs.filter(() => Math.random() > 0.5); // Simulation aléatoire
    },
    
    getNetworkInfo: function() {
        if ('connection' in navigator) {
            const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
            return {
                type: conn.effectiveType || 'unknown',
                downlink: conn.downlink || 'unknown',
                rtt: conn.rtt || 'unknown',
                save_data: conn.saveData || false
            };
        }
        return { type: 'unknown' };
    }
};

/**
 * Module de communication
 */
const CommunicationModule = {
    
    /**
     * Simulation d'envoi de données via HTTP
     */
    simulateDataExfiltration: function(data) {
        console.log("📤 [DEMO] Simulation: Exfiltration de données");
        console.log("   Méthode: HTTP POST vers serveur C&C");
        console.log("   Chiffrement: Base64 + XOR");
        
        // Simulation de chiffrement simple
        const encodedData = btoa(JSON.stringify(data));
        
        console.log(`   Données chiffrées: ${encodedData.substring(0, 50)}...`);
        console.log("   Status: Données envoyées avec succès");
        
        return {
            success: true,
            method: "http_post",
            encrypted: true,
            size: encodedData.length
        };
    },
    
    /**
     * Simulation de communication DNS tunneling
     */
    simulateDNSTunneling: function(message) {
        console.log("🌐 [DEMO] Simulation: Communication via DNS Tunneling");
        console.log("   Avantage: Passe souvent inaperçu dans les firewalls");
        
        // Conversion du message en sous-domaines DNS
        const encodedMessage = btoa(message);
        const dnsQuery = `${encodedMessage}.malware.example.com`;
        
        console.log(`   Requête DNS: ${dnsQuery.substring(0, 50)}...`);
        console.log("   Status: Communication établie via DNS");
        
        return {
            success: true,
            method: "dns_tunneling",
            query: dnsQuery
        };
    }
};

/**
 * Fonction de démonstration principale
 */
function runTrojanDemo() {
    console.log("\n🎬 DÉMARRAGE DE LA DÉMONSTRATION ÉDUCATIVE");
    console.log("==========================================");
    
    // Détecter le type d'appareil
    const deviceInfo = MobileModule.detectMobileDevice();
    console.log(`📱 Appareil mobile détecté: ${deviceInfo.is_mobile ? 'Oui' : 'Non'}`);
    
    // 1. Vérifications d'évasion
    console.log("\n1️⃣ PHASE: Vérifications d'évasion");
    const vmCheck = EvasionModule.simulateVirtualEnvironmentCheck();
    
    if (vmCheck.action === "terminate") {
        console.log("❌ Démonstration arrêtée: environnement virtuel détecté");
        return;
    }
    
    EvasionModule.simulateAntivirusCheck();
    
    // 2. Établissement de la persistence
    console.log("\n2️⃣ PHASE: Établissement de la persistence");
    PersistenceModule.simulateRegistryPersistence();
    PersistenceModule.simulateFileCopy();
    PersistenceModule.simulateScheduledTask();
    
    // 3. Collecte d'informations
    console.log("\n3️⃣ PHASE: Collecte d'informations");
    const browserData = InformationGatheringModule.simulateBrowserDataCollection();
    const networkDevices = InformationGatheringModule.simulateNetworkScan();
    const passwords = InformationGatheringModule.simulatePasswordCollection();
    
    // 4. Analyse spécifique mobile (si applicable)
    let mobileData = null;
    if (deviceInfo.is_mobile) {
        console.log("\n📱 PHASE MOBILE: Analyse spécifique mobile");
        const sensors = MobileModule.analyzeMobileSensors();
        mobileData = MobileModule.simulateMobileDataTheft();
        
        // Test des permissions (asynchrone)
        MobileModule.testMobilePermissions().then(permissions => {
            console.log("🔐 Permissions mobiles analysées:", permissions);
        });
    }
    
    // 5. Exfiltration des données
    console.log("\n4️⃣ PHASE: Exfiltration des données");
    const collectedData = {
        device_type: deviceInfo.is_mobile ? 'mobile' : 'desktop',
        device_info: deviceInfo,
        browser: browserData,
        network: networkDevices,
        passwords: passwords,
        mobile_data: mobileData,
        timestamp: new Date().toISOString()
    };
    
    CommunicationModule.simulateDataExfiltration(collectedData);
    CommunicationModule.simulateDNSTunneling("Données collectées avec succès");
    
    console.log("\n✅ DÉMONSTRATION TERMINÉE");
    console.log("📚 Objectif éducatif atteint: Comprendre les techniques des trojans");
    console.log("🔒 Rappel: Ces techniques doivent uniquement servir à améliorer la sécurité");
}

/**
 * Protection contre l'utilisation malveillante
 */
function educationalWarning() {
    console.log("⚠️  AVERTISSEMENT ÉDUCATIF ⚠️");
    console.log("============================");
    console.log("Ce code est destiné UNIQUEMENT à l'éducation en cybersécurité.");
    console.log("L'utilisation malveillante de ces techniques est:");
    console.log("• Illégale dans la plupart des juridictions");
    console.log("• Éthiquement répréhensible");
    console.log("• Peut causer des dommages graves");
    console.log("");
    console.log("Utilisez ces connaissances pour:");
    console.log("✅ Améliorer la sécurité de vos systèmes");
    console.log("✅ Former les utilisateurs aux menaces");
    console.log("✅ Développer de meilleures défenses");
    console.log("❌ JAMAIS pour attaquer d'autres systèmes");
    console.log("============================");
}

// Afficher l'avertissement et démarrer la démo
if (typeof window !== 'undefined') {
    // Environnement navigateur
    educationalWarning();
    
    // Attendre que l'utilisateur confirme qu'il comprend
    if (confirm("Confirmez-vous que vous comprenez que ceci est uniquement éducatif?")) {
        runTrojanDemo();
    } else {
        console.log("❌ Démonstration annulée - Accord éducatif non confirmé");
    }
} else {
    // Environnement Node.js
    educationalWarning();
    runTrojanDemo();
}

// Export pour utilisation dans d'autres modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PersistenceModule,
        EvasionModule,
        InformationGatheringModule,
        CommunicationModule,
        runTrojanDemo,
        educationalWarning
    };
}