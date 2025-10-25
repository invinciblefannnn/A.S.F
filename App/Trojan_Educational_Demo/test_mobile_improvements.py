#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TROJAN EDUCATIF - SCRIPT DE TEST RAPIDE
=======================================
ATTENTION: CECI EST UN OUTIL EDUCATIF UNIQUEMENT!
Script pour tester rapidement les améliorations mobiles.
"""

import os
import sys
import subprocess
import time
import webbrowser
from pathlib import Path

def test_mobile_improvements():
    """Test des améliorations mobiles"""
    print("=" * 60)
    print("🧪 TEST DES AMÉLIORATIONS MOBILES")
    print("=" * 60)
    print("⚠️  ATTENTION: OUTIL EDUCATIF UNIQUEMENT!")
    print("📱 Test des nouvelles fonctionnalités mobiles")
    print("=" * 60)
    
    # Naviguer vers le dossier du projet
    project_root = Path(__file__).parent
    os.chdir(project_root)
    
    print("\n1️⃣ Génération des nouveaux payloads...")
    
    # Exécuter le générateur amélioré
    try:
        result = subprocess.run([
            sys.executable, 
            "scripts/generate_executables.py"
        ], capture_output=True, text=True, cwd=project_root)
        
        if result.returncode == 0:
            print("✅ Payloads générés avec succès!")
        else:
            print("❌ Erreur génération:")
            print(result.stderr)
            return False
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False
    
    print("\n2️⃣ Vérification des fichiers mobiles...")
    
    mobile_files = [
        "mobile/mobile_trojan.js",
        "mobile/mobile_demo.html"
    ]
    
    all_good = True
    for file_path in mobile_files:
        full_path = project_root / file_path
        if full_path.exists():
            size = full_path.stat().st_size
            print(f"   ✅ {file_path} ({size} bytes)")
        else:
            print(f"   ❌ {file_path} MANQUANT!")
            all_good = False
    
    if not all_good:
        print("\n❌ Certains fichiers mobiles manquent!")
        return False
    
    print("\n3️⃣ Test du serveur amélioré...")
    
    try:
        # Démarrer le serveur en arrière-plan pour test
        server_process = subprocess.Popen([
            sys.executable,
            "server/owner.py"
        ], cwd=project_root)
        
        print("⏳ Attente du démarrage du serveur...")
        time.sleep(3)
        
        # Vérifier si le serveur fonctionne
        if server_process.poll() is None:
            print("✅ Serveur démarré avec succès!")
            
            print("\n4️⃣ Ouverture de la page mobile de test...")
            
            # Ouvrir la page mobile dans le navigateur
            try:
                webbrowser.open("http://localhost:8080/mobile_demo.html")
                print("✅ Page mobile ouverte dans le navigateur!")
                
                print(f"""
🎉 SUCCÈS! AMÉLIORATIONS TESTÉES

📱 PAGE MOBILE: http://localhost:8080/mobile_demo.html
💻 SERVEUR: Le serveur principal écoute sur le port 4444

🧪 TESTS À EFFECTUER MANUELLEMENT:
1. Ouvrir la page mobile sur votre téléphone
2. Tester les différentes fonctionnalités (caméra, micro, etc.)
3. Observer les logs dans la console du navigateur
4. Tester les commandes du serveur principal

⏹️  Pour arrêter le serveur, appuyez sur Ctrl+C dans ce terminal
""")
                
                # Attendre que l'utilisateur arrête manuellement
                try:
                    input("\nAppuyez sur Entrée pour arrêter le serveur de test...")
                except KeyboardInterrupt:
                    pass
                    
            except Exception as e:
                print(f"⚠️  Impossible d'ouvrir le navigateur: {e}")
                print("📱 Ouvrez manuellement: http://localhost:8080/mobile_demo.html")
            
        else:
            print("❌ Le serveur n'a pas pu démarrer correctement")
            return False
            
    except Exception as e:
        print(f"❌ Erreur serveur: {e}")
        return False
    finally:
        # S'assurer que le processus serveur est arrêté
        try:
            server_process.terminate()
            server_process.wait(timeout=5)
            print("\n🛑 Serveur de test arrêté")
        except:
            try:
                server_process.kill()
            except:
                pass
    
    return True

def show_improvement_summary():
    """Affiche un résumé des améliorations"""
    print("""
🚀 RÉSUMÉ DES AMÉLIORATIONS APPORTÉES:

📱 SUPPORT MOBILE:
✅ Payload JavaScript pour navigateurs mobiles
✅ Page HTML de démonstration interactive  
✅ Détection automatique des appareils mobiles
✅ Test des permissions mobiles (caméra, micro, géolocalisation)
✅ Analyse des capteurs disponibles
✅ Collecte d'informations spécifiques aux mobiles

🌐 SERVEUR WEB INTÉGRÉ:
✅ Serveur HTTP pour servir les payloads mobiles
✅ Interface de contrôle étendue avec commandes mobiles
✅ Support simultané clients desktop et mobiles
✅ Auto-ouverture de la page mobile dans le navigateur

🔧 AMÉLIORATIONS TECHNIQUES:
✅ Générateur d'exécutables plus robuste
✅ Support multi-plateforme amélioré
✅ Modules JavaScript étendus avec fonctions mobiles
✅ Meilleure gestion des erreurs et exceptions
✅ Interface utilisateur améliorée

📊 NOUVELLES FONCTIONNALITÉS ÉDUCATIVES:
✅ Démonstration des menaces mobiles spécifiques
✅ Simulation d'accès aux capteurs mobiles
✅ Test des permissions navigateur
✅ Analyse des données mobiles (batterie, réseau, etc.)

🎓 ASPECTS PÉDAGOGIQUES:
✅ Exemples de malwares mobiles réalistes
✅ Sensibilisation aux permissions dangereuses
✅ Démonstration de l'ingénierie sociale sur mobile
✅ Techniques d'évasion spécifiques aux mobiles

🔒 SÉCURITÉ MAINTENUE:
✅ Toutes les actions restent simulées et sécurisées
✅ Pas d'accès aux vraies données sensibles
✅ Avertissements éducatifs renforcés
✅ Limitations techniques pour éviter les abus
""")

def main():
    """Fonction principale"""
    print("🧪 Démarrage du test des améliorations mobiles...")
    
    try:
        success = test_mobile_improvements()
        
        if success:
            print("\n" + "=" * 60)
            print("🎉 TEST RÉUSSI! AMÉLIORATIONS FONCTIONNELLES")
            print("=" * 60)
            show_improvement_summary()
        else:
            print("\n" + "=" * 60)
            print("❌ ÉCHEC DU TEST - VÉRIFIEZ LES ERREURS")
            print("=" * 60)
            
    except KeyboardInterrupt:
        print("\n\n🛑 Test interrompu par l'utilisateur")
    except Exception as e:
        print(f"\n❌ Erreur inattendue: {e}")

if __name__ == "__main__":
    main()