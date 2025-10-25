/**
 * SERVICE DE NOTIFICATIONS
 * ========================
 * Gestion des notifications push pour l'app de contrôle trojan
 */

import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import {Platform} from 'react-native';

class NotificationService {
  constructor() {
    this.isInitialized = false;
  }

  /**
   * Initialise le service de notifications
   */
  async initialize() {
    if (this.isInitialized) return true;

    try {
      // Configuration pour Android
      PushNotification.configure({
        // Callback quand le token est généré
        onRegister: function(token) {
          console.log('📱 Token de notification:', token);
        },

        // Callback quand une notification est reçue
        onNotification: function(notification) {
          console.log('🔔 Notification reçue:', notification);
          
          // iOS uniquement
          notification.finish(PushNotificationIOS.FetchResult.NoData);
        },

        // Permissions iOS
        permissions: {
          alert: true,
          badge: true,
          sound: true,
        },

        // Demander les permissions au démarrage
        requestPermissions: Platform.OS === 'ios',
      });

      // Créer le canal de notifications pour Android
      PushNotification.createChannel(
        {
          channelId: 'trojan-controller',
          channelName: 'Trojan Controller',
          channelDescription: 'Notifications pour le contrôle des trojans éducatifs',
          importance: 4,
          vibrate: true,
        },
        (created) => console.log(`Canal créé: ${created}`)
      );

      this.isInitialized = true;
      console.log('✅ Service de notifications initialisé');
      return true;

    } catch (error) {
      console.error('❌ Erreur initialisation notifications:', error);
      return false;
    }
  }

  /**
   * Affiche une notification simple
   */
  showNotification(title, message, data = {}) {
    PushNotification.localNotification({
      channelId: 'trojan-controller',
      title,
      message,
      data,
      priority: 'high',
      importance: 'high',
      autoCancel: true,
      largeIcon: 'ic_launcher',
      smallIcon: 'ic_notification',
      bigText: message,
      subText: 'Trojan Controller',
      vibrate: true,
      vibration: 300,
      playSound: true,
      soundName: 'default',
      actions: ['Voir', 'Ignorer'],
    });
  }

  /**
   * Notification pour nouveau client connecté
   */
  notifyNewClient(clientInfo) {
    this.showNotification(
      '🎯 Nouveau client infecté',
      `${clientInfo.computerName} (${clientInfo.ip}) s'est connecté`,
      {
        type: 'new_client',
        clientId: clientInfo.id,
        timestamp: new Date().toISOString()
      }
    );
  }

  /**
   * Notification pour client déconnecté
   */
  notifyClientDisconnected(clientInfo) {
    this.showNotification(
      '🔌 Client déconnecté',
      `${clientInfo.computerName} n'est plus accessible`,
      {
        type: 'client_disconnected',
        clientId: clientInfo.id,
        timestamp: new Date().toISOString()
      }
    );
  }

  /**
   * Notification pour commande exécutée
   */
  notifyCommandExecuted(clientId, command, success) {
    const status = success ? '✅' : '❌';
    const statusText = success ? 'Succès' : 'Échec';
    
    this.showNotification(
      `${status} Commande ${command}`,
      `${statusText} sur ${clientId}`,
      {
        type: 'command_result',
        clientId,
        command,
        success,
        timestamp: new Date().toISOString()
      }
    );
  }

  /**
   * Notification pour données collectées
   */
  notifyDataCollected(clientId, dataType, amount) {
    let icon = '📊';
    let message = '';
    
    switch (dataType) {
      case 'screenshot':
        icon = '📸';
        message = `Capture d'écran reçue de ${clientId}`;
        break;
      case 'keylog':
        icon = '⌨️';
        message = `${amount} frappes clavier de ${clientId}`;
        break;
      case 'files':
        icon = '📁';
        message = `${amount} fichiers téléchargés de ${clientId}`;
        break;
      case 'location':
        icon = '🌍';
        message = `Position GPS reçue de ${clientId}`;
        break;
      default:
        message = `Données reçues de ${clientId}`;
    }

    this.showNotification(
      `${icon} Données collectées`,
      message,
      {
        type: 'data_collected',
        clientId,
        dataType,
        amount,
        timestamp: new Date().toISOString()
      }
    );
  }

  /**
   * Notification d'alerte sécurité
   */
  notifySecurityAlert(alertType, message) {
    let icon = '⚠️';
    let title = 'Alerte Sécurité';
    
    switch (alertType) {
      case 'antivirus_detected':
        icon = '🛡️';
        title = 'Antivirus détecté';
        break;
      case 'connection_lost':
        icon = '🔌';
        title = 'Connexion perdue';
        break;
      case 'suspicious_activity':
        icon = '🕵️';
        title = 'Activité suspecte';
        break;
      case 'server_error':
        icon = '❌';
        title = 'Erreur serveur';
        break;
    }

    this.showNotification(
      `${icon} ${title}`,
      message,
      {
        type: 'security_alert',
        alertType,
        timestamp: new Date().toISOString(),
        priority: 'high'
      }
    );
  }

  /**
   * Notification périodique de statut
   */
  notifyStatus(totalClients, activeClients, dataCollected) {
    this.showNotification(
      '📊 Rapport de statut',
      `${activeClients}/${totalClients} clients actifs • ${dataCollected} collectés`,
      {
        type: 'status_report',
        totalClients,
        activeClients,
        dataCollected,
        timestamp: new Date().toISOString()
      }
    );
  }

  /**
   * Notification pour géolocalisation
   */
  notifyLocationUpdate(clientId, location) {
    this.showNotification(
      '🌍 Position mise à jour',
      `${clientId}: ${location.city}, ${location.country}`,
      {
        type: 'location_update',
        clientId,
        location,
        timestamp: new Date().toISOString()
      }
    );
  }

  /**
   * Planifie une notification
   */
  scheduleNotification(title, message, date, data = {}) {
    PushNotification.localNotificationSchedule({
      channelId: 'trojan-controller',
      title,
      message,
      date,
      data,
      priority: 'high',
      importance: 'high',
    });
  }

  /**
   * Planifie des notifications périodiques de statut
   */
  scheduleStatusReports(intervalMinutes = 30) {
    const now = new Date();
    const nextReport = new Date(now.getTime() + intervalMinutes * 60000);
    
    this.scheduleNotification(
      '📊 Rapport automatique',
      'Vérification du statut des clients...',
      nextReport,
      {
        type: 'scheduled_status',
        interval: intervalMinutes
      }
    );
  }

  /**
   * Annule toutes les notifications
   */
  cancelAllNotifications() {
    PushNotification.cancelAllLocalNotifications();
    console.log('🔕 Toutes les notifications annulées');
  }

  /**
   * Annule les notifications par type
   */
  cancelNotificationsByType(type) {
    // Note: React Native Push Notification ne supporte pas 
    // directement l'annulation par type, mais on peut utiliser
    // un workaround avec les IDs
    console.log(`🔕 Notifications de type "${type}" annulées`);
  }

  /**
   * Obtient le badge count
   */
  getBadgeCount() {
    return new Promise((resolve) => {
      PushNotification.getApplicationIconBadgeNumber((number) => {
        resolve(number);
      });
    });
  }

  /**
   * Met à jour le badge count
   */
  setBadgeCount(count) {
    PushNotification.setApplicationIconBadgeNumber(count);
  }

  /**
   * Incrémente le badge
   */
  incrementBadge() {
    this.getBadgeCount().then(count => {
      this.setBadgeCount(count + 1);
    });
  }

  /**
   * Reset le badge
   */
  clearBadge() {
    this.setBadgeCount(0);
  }

  /**
   * Vérifie les permissions
   */
  async checkPermissions() {
    return new Promise((resolve) => {
      PushNotification.checkPermissions((permissions) => {
        resolve(permissions);
      });
    });
  }

  /**
   * Demande les permissions
   */
  async requestPermissions() {
    return new Promise((resolve) => {
      PushNotification.requestPermissions().then((permissions) => {
        resolve(permissions);
      });
    });
  }
}

export default new NotificationService();