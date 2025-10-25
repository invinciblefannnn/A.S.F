#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TROJAN EDUCATIF - DÉMONSTRATION INTERACTIVE
===========================================
ATTENTION: CECI EST UN OUTIL EDUCATIF UNIQUEMENT!
Script de démonstration guidée pour comprendre les trojans.
NE PAS UTILISER À DES FINS MALVEILLANTES!

Auteur: Démonstration éducative
Objectif: Formation interactive en cybersécurité
"""

import os
import sys
import time
import subprocess
import platform
from pathlib import Path

class TrojanDemo:
    def __init__(self):
        self.demo_path = Path(__file__).parent.parent
        self.dist_path = self.demo_path / "dist"
        
    def clear_screen(self):
        """Efface l'écran selon l'OS"""
        os.system('cls' if platform.system() == 'Windows' else 'clear')
        
    def print_header(self, title):
        """Affiche un en-tête formaté"""
        self.clear_screen()
        print("=" * 60)
        print(f"🎯 TROJAN EDUCATIF - {title}")
        print("=" * 60)
        print("⚠️  ATTENTION: OUTIL EDUCATIF UNIQUEMENT!")
        print("📚 Objectif: Formation en cybersécurité")
        print("❌ NE PAS UTILISER À DES FINS MALVEILLANTES!")
        print("=" * 60)
        
    def wait_for_user(self, message="Appuyez sur Entrée pour continuer..."):
        """Attend l'input utilisateur"""
        input(f"\n💡 {message}")
        
    def show_intro(self):
        """Affiche l'introduction de la démo"""
        self.print_header("INTRODUCTION")
        
        print("""
🎓 BIENVENUE DANS LA DÉMONSTRATION ÉDUCATIVE DES TROJANS

Cette démonstration vous permettra de comprendre:

1️⃣ Comment fonctionnent les trojans (chevaux de Troie)
2️⃣ Quelles techniques ils utilisent pour se cacher
3️⃣ Comment ils établissent une connexion avec l'attaquant
4️⃣ Quelles informations ils peuvent collecter
5️⃣ Comment les détecter et s'en protéger

⚖️  CADRE LÉGAL:
Cette démonstration est créée dans un but éducatif uniquement.
L'utilisation malveillante de ces techniques est ILLÉGALE.
Utilisez ces connaissances pour DÉFENDRE, pas pour ATTAQUER.

🛡️  SÉCURITÉ:
Tous les exemples sont limités et sécurisés pour l'apprentissage.
Aucune donnée réelle n'est compromise durant cette démonstration.
""")
        
        self.wait_for_user()
        
        # Confirmation éthique
        response = input("\n🤝 Confirmez-vous comprendre le cadre éthique et légal? (oui/non): ")
        if response.lower() not in ['oui', 'yes', 'o', 'y']:
            print("\n❌ Démonstration annulée - Accord éthique requis")
            sys.exit(0)
            
    def show_trojan_theory(self):
        """Explique la théorie des trojans"""
        self.print_header("THÉORIE - QU'EST-CE QU'UN TROJAN?")
        
        print("""
🐴 DÉFINITION:
Un cheval de Troie (Trojan) est un malware qui se déguise en programme 
légitime pour tromper l'utilisateur et s'installer sur son système.

📋 CARACTÉRISTIQUES:
• Déguisement    → Se fait passer pour un logiciel utile
• Furtivité      → Tente de passer inaperçu 
• Communication  → Établit une connexion avec l'attaquant
• Persistance    → Survit aux redémarrages
• Collecte       → Récupère des informations sensibles

🎭 TECHNIQUES DE DÉGUISEMENT:
""")
        
        disguises = [
            ("WindowsUpdate.exe", "Mise à jour Windows"),
            ("SystemCheck.exe", "Vérification système"),
            ("SecurityUpdate.exe", "Mise à jour sécurité"),
            ("DriverInstaller.exe", "Installation de pilotes"),
            ("GamePatch.exe", "Correctif de jeu")
        ]
        
        for filename, description in disguises:
            print(f"   📁 {filename:<20} → {description}")
            time.sleep(0.5)
            
        print("""
🔄 CYCLE DE VIE D'UN TROJAN:

1. INFECTION     → L'utilisateur exécute le fichier déguisé
2. INSTALLATION  → Le trojan se copie dans le système
3. PERSISTANCE   → Il s'assure de redémarrer automatiquement  
4. COMMUNICATION → Il contacte le serveur de l'attaquant
5. EXPLOITATION → Il exécute les commandes reçues
6. ÉVASION      → Il évite la détection par l'antivirus
""")
        
        self.wait_for_user()
        
    def show_architecture(self):
        """Montre l'architecture client-serveur"""
        self.print_header("ARCHITECTURE CLIENT-SERVEUR")
        
        print("""
🏗️  ARCHITECTURE DE NOTRE DÉMONSTRATION:

[ATTAQUANT]                              [VICTIME]
     │                                        │
     │              INTERNET                  │
     │         ┌─────────────────┐           │
     │         │                 │           │
     ▼         ▼                 ▼           ▼
┌─────────────────┐           ┌─────────────────┐
│   owner.exe     │◄──────────┤   client.exe    │
│   (Serveur)     │           │   (Trojan)      │
│                 │           │                 │
│ • Écoute 4444   │           │ • Se connecte   │
│ • Reçoit infos  │           │ • Envoie données│
│ • Envoie cmds   │           │ • Exécute cmds  │
│ • Interface UI  │           │ • Mode furtif   │
└─────────────────┘           └─────────────────┘

📡 PROTOCOLE DE COMMUNICATION:
1. Le trojan initie la connexion vers le serveur
2. Il envoie ses informations système (OS, utilisateur, IP)
3. Le serveur peut envoyer des commandes
4. Le trojan exécute et renvoie les résultats
5. La connexion reste active pour le contrôle continu

💻 COMMANDES DISPONIBLES:
""")
        
        commands = [
            ("screenshot", "Capture d'écran de la victime"),
            ("keylog", "Enregistrement des frappes clavier"),
            ("list_files", "Liste des fichiers sur le système"),
            ("execute", "Exécution de commandes système"),
            ("download", "Téléchargement de fichiers (simulé)"),
            ("upload", "Upload de fichiers (simulé)")
        ]
        
        for cmd, desc in commands:
            print(f"   🔹 {cmd:<12} → {desc}")
            time.sleep(0.3)
            
        self.wait_for_user()
        
    def check_files(self):
        """Vérifie la présence des fichiers nécessaires"""
        self.print_header("VÉRIFICATION DES FICHIERS")
        
        required_files = [
            ("server/owner.py", "Script serveur principal"),
            ("client/client.py", "Script client trojan"),
            ("scripts/trojan_functions.js", "Fonctions JavaScript"),
            ("scripts/generate_executables.py", "Générateur d'exécutables")
        ]
        
        print("🔍 Vérification des fichiers de démonstration:\n")
        
        all_good = True
        for file_path, description in required_files:
            full_path = self.demo_path / file_path
            if full_path.exists():
                print(f"   ✅ {file_path:<35} → {description}")
            else:
                print(f"   ❌ {file_path:<35} → MANQUANT!")
                all_good = False
            time.sleep(0.2)
            
        print(f"\n📊 Résultat: {'Tous les fichiers sont présents' if all_good else 'Certains fichiers manquent'}")
        
        if not all_good:
            print("\n⚠️  Certains fichiers sont manquants. La démonstration pourrait ne pas fonctionner correctement.")
            self.wait_for_user("Continuer quand même?")
        else:
            print("\n✅ Prêt pour la démonstration!")
            self.wait_for_user()
            
    def generate_executables(self):
        """Génère les exécutables si nécessaire"""
        self.print_header("GÉNÉRATION DES EXÉCUTABLES")
        
        print("🔨 Vérification des exécutables de démonstration:")
        
        exe_files = ["owner.exe", "client.exe"]
        need_generation = False
        
        for exe in exe_files:
            if (self.dist_path / exe).exists():
                print(f"   ✅ {exe} présent")
            else:
                print(f"   ❌ {exe} manquant")
                need_generation = True
                
        if need_generation:
            print("\n📦 Génération des exécutables nécessaire...")
            generate_script = self.demo_path / "scripts" / "generate_executables.py"
            
            if generate_script.exists():
                try:
                    os.chdir(self.demo_path)
                    result = subprocess.run([
                        sys.executable, 
                        str(generate_script)
                    ], capture_output=True, text=True)
                    
                    if result.returncode == 0:
                        print("✅ Exécutables générés avec succès!")
                    else:
                        print(f"❌ Erreur de génération: {result.stderr}")
                        
                except Exception as e:
                    print(f"❌ Erreur lors de la génération: {e}")
            else:
                print("❌ Script de génération manquant")
        else:
            print("\n✅ Tous les exécutables sont présents!")
            
        self.wait_for_user()
        
    def demo_server_start(self):
        """Démontre le démarrage du serveur"""
        self.print_header("DÉMONSTRATION - DÉMARRAGE DU SERVEUR")
        
        print("""
👑 RÔLE DE L'ATTAQUANT - SERVEUR DE CONTRÔLE

Le serveur (owner.exe) est l'outil utilisé par l'attaquant pour:
• Écouter les connexions des trojans infectés
• Contrôler les machines victimes
• Recevoir les données volées
• Envoyer des commandes malveillantes

🚀 DÉMARRAGE DU SERVEUR:
""")
        
        owner_exe = self.dist_path / "owner.exe"
        if owner_exe.exists():
            print(f"📁 Exécutable trouvé: {owner_exe}")
            print("\n🎬 Simulation du démarrage...")
            
            # Simulation visuelle du démarrage
            for i in range(3):
                print(f"   {'.' * (i+1)} Initialisation du serveur")
                time.sleep(1)
                
            print("""
🎯 [SERVEUR EDUCATIF] Écoute sur 0.0.0.0:4444
⚠️  ATTENTION: CECI EST UN OUTIL EDUCATIF UNIQUEMENT!
📚 Objectif: Comprendre le fonctionnement des trojans
------------------------------------------------------------

💡 INTERFACE DE CONTRÔLE:
   👑 [OWNER] > list          # Lister les victimes connectées
   👑 [OWNER] > screenshot    # Capturer l'écran d'une victime  
   👑 [OWNER] > keylog        # Enregistrer les frappes
   👑 [OWNER] > help          # Aide complète
""")
            
            print("\n💻 Pour démarrer réellement le serveur:")
            print(f"   cd {self.dist_path}")
            print("   ./owner.exe")
            
        else:
            print("❌ owner.exe non trouvé. Générer les exécutables d'abord.")
            
        self.wait_for_user()
        
    def demo_client_infection(self):
        """Démontre l'infection par le client"""
        self.print_header("DÉMONSTRATION - INFECTION DE LA VICTIME")
        
        print("""
🎭 RÔLE DE LA VICTIME - INFECTION PAR LE TROJAN

La victime reçoit le trojan déguisé et l'exécute en pensant que c'est:
• Une mise à jour Windows légitime
• Un programme utile téléchargé
• Un fichier reçu par email
• Un logiciel crack ou gratuit

🦠 PROCESSUS D'INFECTION:
""")
        
        infection_steps = [
            "📥 Réception du fichier déguisé",
            "👤 L'utilisateur double-clique (exécution)",
            "🔄 Installation silencieuse du trojan",
            "🏠 Création de la persistance système", 
            "📡 Première connexion au serveur C&C",
            "👻 Passage en mode furtif"
        ]
        
        for i, step in enumerate(infection_steps, 1):
            print(f"   {i}. {step}")
            time.sleep(1)
            
        print("""
🥸 VERSIONS DÉGUISÉES CRÉÉES:
""")
        
        disguised_files = [
            "WindowsUpdate.exe",
            "SystemCheck.exe", 
            "SecurityUpdate.exe",
            "DriverUpdate.exe",
            "TempCleaner.exe"
        ]
        
        for filename in disguised_files:
            disguised_path = self.dist_path / filename
            if disguised_path.exists():
                print(f"   ✅ {filename}")
            else:
                print(f"   📁 {filename} (sera créé)")
            time.sleep(0.3)
            
        print("""
⚠️  CES NOMS SONT CONÇUS POUR TROMPER!
En réalité, ces fichiers contiennent tous le même trojan.
La victime pense exécuter un programme Windows légitime.

💻 Pour simuler l'infection:
""")
        print(f"   cd {self.dist_path}")
        print("   ./client.exe              # Version normale")
        print("   ./WindowsUpdate.exe       # Version déguisée")
        
        self.wait_for_user()
        
    def demo_communication(self):
        """Démontre la communication client-serveur"""
        self.print_header("DÉMONSTRATION - COMMUNICATION C&C")
        
        print("""
📡 COMMUNICATION COMMANDE & CONTRÔLE (C&C)

Une fois infectée, la machine victime établit une communication
bidirectionnelle avec le serveur de l'attaquant.

🔄 FLUX DE COMMUNICATION:

VICTIME → SERVEUR (Données volées):
""")
        
        victim_to_server = [
            "📊 Informations système (OS, utilisateur, IP)",
            "🔑 Mots de passe récupérés", 
            "📁 Liste des fichiers sensibles",
            "📸 Captures d'écran périodiques",
            "⌨️  Frappes clavier enregistrées",
            "🌐 Historique de navigation"
        ]
        
        for data in victim_to_server:
            print(f"   • {data}")
            time.sleep(0.4)
            
        print("""
SERVEUR → VICTIME (Commandes malveillantes):
""")
        
        server_to_victim = [
            "📷 screenshot → Capturer l'écran maintenant",
            "⌨️  keylog → Activer l'enregistrement clavier", 
            "📂 download file.txt → Voler un fichier spécifique",
            "💾 upload malware.exe → Installer un autre malware",
            "🖥️  execute calc.exe → Exécuter un programme",
            "🔄 update → Mettre à jour le trojan"
        ]
        
        for cmd in server_to_victim:
            print(f"   • {cmd}")
            time.sleep(0.4)
            
        print("""
🔐 CHIFFREMENT DES COMMUNICATIONS:
Les trojans modernes chiffrent leurs communications pour éviter la détection:

• Base64 + XOR simple (comme dans notre démo)
• Chiffrement AES avec clé partagée  
• Communications via HTTPS/TLS
• Tunneling DNS pour contourner les firewalls
• Protocoles personnalisés non-standard

💡 EXEMPLE DE DONNÉES CHIFFRÉES:
   Original : {"type":"keylog","data":"password123"}
   Chiffré  : eWR0aHN8fGFhc2Rmc2RmZ3NkZmdzZGY=
""")
        
        self.wait_for_user()
        
    def demo_evasion_techniques(self):
        """Démontre les techniques d'évasion"""
        self.print_header("DÉMONSTRATION - TECHNIQUES D'ÉVASION")
        
        print("""
🥷 TECHNIQUES D'ÉVASION DES TROJANS

Les trojans utilisent diverses techniques pour éviter la détection:

1️⃣ DÉTECTION D'ANTIVIRUS:
""")
        
        antivirus_list = ["Windows Defender", "Kaspersky", "Norton", "McAfee", "Avira"]
        print("   🔍 Recherche des processus antivirus actifs...")
        for av in antivirus_list:
            print(f"   • Scan {av}...", end="")
            time.sleep(0.5)
            detected = "❌ Non détecté" if av == "Windows Defender" else "✅ Présent" 
            print(f" {detected}")
            
        print("   ⚡ Action: Réduire l'activité si antivirus détecté")
        
        print("""
2️⃣ DÉTECTION D'ENVIRONNEMENT VIRTUEL:
""")
        
        vm_indicators = ["VirtualBox", "VMware", "QEMU", "Hyper-V"]
        print("   🖥️  Vérification des indicateurs de virtualisation...")
        for vm in vm_indicators:
            print(f"   • Check {vm}...", end="")
            time.sleep(0.4)
            print(" ❌ Non détecté")
            
        print("   ✅ Environnement physique → Continuer l'exécution")
        
        print("""
3️⃣ DÉLAI D'ATTENTE (SLEEP EVASION):
   ⏳ Attendre 5 minutes avant l'activation...
   💡 Objectif: Éviter les sandboxes avec timeout court
   
4️⃣ POLYMORPHISME:
   🔄 Modification automatique du code à chaque exécution
   🎭 Signatures différentes pour échapper aux antivirus
   
5️⃣ INJECTION DE PROCESSUS:
   💉 Se cache dans des processus légitimes (explorer.exe, svchost.exe)
   👻 Invisible dans la liste des processus suspects

6️⃣ ROOTKIT TECHNIQUES:
   🕳️  Modification du système pour se cacher
   🔍 Masquage des fichiers, processus, connexions réseau
""")
        
        self.wait_for_user()
        
    def demo_detection_methods(self):
        """Démontre les méthodes de détection"""
        self.print_header("DÉMONSTRATION - MÉTHODES DE DÉTECTION")
        
        print("""
🔍 COMMENT DÉTECTER LES TROJANS

En tant que défenseur, voici comment identifier les infections:

1️⃣ SURVEILLANCE RÉSEAU:
""")
        
        network_commands = [
            "netstat -an | grep :4444",
            "ss -tulpn | grep :4444", 
            "lsof -i :4444",
            "tcpdump -i any port 4444"
        ]
        
        for cmd in network_commands:
            print(f"   💻 {cmd}")
            time.sleep(0.3)
            
        print("""
2️⃣ SURVEILLANCE DES PROCESSUS:
""")
        
        process_commands = [
            "tasklist | findstr client.exe",
            "ps aux | grep client", 
            "wmic process list full",
            "Get-Process | Where-Object {$_.ProcessName -like '*client*'}"
        ]
        
        for cmd in process_commands:
            print(f"   💻 {cmd}")
            time.sleep(0.3)
            
        print("""
3️⃣ ANALYSE DES FICHIERS SUSPECTS:
   🔍 Vérifier les signatures MD5/SHA256
   📊 Analyser avec VirusTotal
   🔬 Exécuter dans une sandbox (Cuckoo, Joe Sandbox)
   📝 Examiner les métadonnées des fichiers

4️⃣ SURVEILLANCE DU REGISTRE WINDOWS:
   🗃️  HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run
   📋 Tâches planifiées suspectes
   🔧 Services Windows non-standard

5️⃣ OUTILS DE DÉTECTION RECOMMANDÉS:
""")
        
        detection_tools = [
            ("Process Monitor", "Surveillance activité fichiers/registre"),
            ("Wireshark", "Analyse trafic réseau"),
            ("Autoruns", "Programmes de démarrage automatique"), 
            ("RKill", "Arrêt des processus malveillants"),
            ("Malwarebytes", "Scan anti-malware spécialisé")
        ]
        
        for tool, description in detection_tools:
            print(f"   🛠️  {tool:<18} → {description}")
            time.sleep(0.3)
            
        self.wait_for_user()
        
    def demo_cleanup_protection(self):
        """Démontre le nettoyage et la protection"""
        self.print_header("DÉMONSTRATION - NETTOYAGE ET PROTECTION")
        
        print("""
🧹 NETTOYAGE D'UNE INFECTION TROJAN

Si une infection est détectée, voici les étapes de nettoyage:

1️⃣ ISOLATION IMMÉDIATE:
   🔌 Déconnecter le réseau/Internet
   🔒 Empêcher la communication avec le serveur C&C
   💾 Sauvegarder les preuves pour analyse forensique

2️⃣ IDENTIFICATION ET ARRÊT:
""")
        
        cleanup_steps = [
            "Identifier tous les processus malveillants",
            "Arrêter les processus trojans actifs",
            "Bloquer les connexions réseau suspectes", 
            "Sauvegarder les logs système"
        ]
        
        for i, step in enumerate(cleanup_steps, 1):
            print(f"   {i}. {step}")
            time.sleep(0.5)
            
        print("""
3️⃣ SUPPRESSION COMPLÈTE:
   📁 Supprimer les fichiers malveillants
   🗃️  Nettoyer les entrées de registre
   📋 Supprimer les tâches planifiées
   🔧 Désinstaller les services malveillants

4️⃣ ANALYSE POST-INFECTION:
   🔍 Scanner complètement le système
   🔐 Changer tous les mots de passe
   📊 Vérifier les accès non-autorisés
   📈 Surveiller l'activité anormale

🛡️  MESURES DE PROTECTION PRÉVENTIVES:

1️⃣ FORMATION UTILISATEUR:
""")
        
        user_training = [
            "Ne pas ouvrir les pièces jointes suspectes",
            "Vérifier l'expéditeur des emails",
            "Éviter les téléchargements depuis des sites douteux", 
            "Méfiance envers les logiciels 'gratuits'",
            "Utiliser uniquement les sources officielles"
        ]
        
        for tip in user_training:
            print(f"   📚 {tip}")
            time.sleep(0.3)
            
        print("""
2️⃣ SÉCURISATION TECHNIQUE:
   🛡️  Antivirus/anti-malware à jour
   🔥 Pare-feu configuré correctement
   🔄 Mises à jour système automatiques
   🔐 Contrôle de compte utilisateur (UAC)
   📊 Surveillance réseau continue

3️⃣ SAUVEGARDE ET RÉCUPÉRATION:
   💾 Sauvegardes régulières et testées
   ☁️  Stockage sécurisé hors-ligne
   🔄 Plan de récupération documenté
   🧪 Tests de restauration périodiques
""")
        
        self.wait_for_user()
        
    def show_conclusion(self):
        """Affiche la conclusion de la démo"""
        self.print_header("CONCLUSION ET RESSOURCES")
        
        print("""
🎓 FÉLICITATIONS! DÉMONSTRATION TERMINÉE

Vous avez maintenant une compréhension complète de:

✅ Le fonctionnement des trojans (chevaux de Troie)
✅ Leurs techniques d'infection et de persistance
✅ Les méthodes d'évasion utilisées
✅ Comment les détecter et s'en protéger
✅ Les bonnes pratiques de sécurité

🔑 POINTS CLÉS À RETENIR:

1. 🎭 DÉGUISEMENT: Les trojans imitent des programmes légitimes
2. 🔗 COMMUNICATION: Ils établissent un lien avec l'attaquant  
3. 🥷 ÉVASION: Ils utilisent de nombreuses techniques furtives
4. 🔍 DÉTECTION: La surveillance active est essentielle
5. 🛡️  PRÉVENTION: La formation utilisateur est cruciale

📚 RESSOURCES POUR APPROFONDIR:

🎯 Certifications recommandées:
   • CEH (Certified Ethical Hacker)
   • CISSP (Certified Information Systems Security Professional)
   • GCIH (GIAC Certified Incident Handler)

📖 Lectures suggérées:
   • "Practical Malware Analysis" - Michael Sikorski
   • "The Art of Memory Forensics" - Michael Hale Ligh
   • MITRE ATT&CK Framework

🌐 Laboratoires pratiques:
   • TryHackMe (tryhackme.com)
   • HackTheBox (hackthebox.eu)
   • VulnHub (vulnhub.com)

⚖️  RAPPEL ÉTHIQUE ET LÉGAL:

✅ UTILISEZ CES CONNAISSANCES POUR:
   • Améliorer la sécurité de vos systèmes
   • Former d'autres utilisateurs aux menaces
   • Développer de meilleures défenses
   • Faire des tests de pénétration autorisés

❌ N'UTILISEZ JAMAIS POUR:
   • Attaquer des systèmes non-autorisés
   • Voler des informations personnelles
   • Causer des dommages à autrui
   • Activités illégales en général

🤝 MERCI DE VOTRE PARTICIPATION!

Cette démonstration a été créée pour éduquer et sensibiliser.
Utilisez ces connaissances de manière éthique et responsable.
Ensemble, nous pouvons rendre le cyberespace plus sûr pour tous!

═══════════════════════════════════════════════════════════
   Créé avec 🛡️ pour améliorer la cybersécurité mondiale
═══════════════════════════════════════════════════════════
""")
        
        self.wait_for_user("Appuyez sur Entrée pour terminer la démonstration...")
        
    def run_demo(self):
        """Lance la démonstration complète"""
        try:
            # 1. Introduction
            self.show_intro()
            
            # 2. Théorie des trojans  
            self.show_trojan_theory()
            
            # 3. Architecture
            self.show_architecture()
            
            # 4. Vérification des fichiers
            self.check_files()
            
            # 5. Génération des exécutables
            self.generate_executables()
            
            # 6. Démo serveur
            self.demo_server_start()
            
            # 7. Démo infection client
            self.demo_client_infection()
            
            # 8. Communication C&C
            self.demo_communication()
            
            # 9. Techniques d'évasion
            self.demo_evasion_techniques()
            
            # 10. Méthodes de détection
            self.demo_detection_methods()
            
            # 11. Nettoyage et protection
            self.demo_cleanup_protection()
            
            # 12. Conclusion
            self.show_conclusion()
            
        except KeyboardInterrupt:
            self.print_header("DÉMONSTRATION INTERROMPUE")
            print("\n👋 Démonstration interrompue par l'utilisateur.")
            print("💡 Vous pouvez relancer le script à tout moment.")
            print("📚 N'oubliez pas: utilisez ces connaissances de manière éthique!")
            
        except Exception as e:
            self.print_header("ERREUR")
            print(f"\n❌ Une erreur s'est produite: {e}")
            print("💡 Vérifiez que tous les fichiers sont présents.")
            print("🔧 Consultez la documentation pour résoudre le problème.")

def main():
    """Fonction principale"""
    print("🎯 Initialisation de la démonstration éducative...")
    time.sleep(1)
    
    demo = TrojanDemo()
    demo.run_demo()

if __name__ == "__main__":
    main()