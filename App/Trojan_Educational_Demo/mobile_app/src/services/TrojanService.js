/**
 * SERVICE PRINCIPAL DE COMMUNICATION AVEC LE SERVEUR TROJAN
 * =========================================================
 * ATTENTION: OUTIL EDUCATIF UNIQUEMENT!
 * Gestion de la communication avec le serveur de contrôle des trojans
 */

import NetInfo from '@react-native-community/netinfo';

class TrojanService {
  constructor() {
    this.serverHost = null;
    this.serverPort = null;
    this.isConnected = false;
    this.socket = null;
    this.clients = [];
    this.listeners = [];
  }

  /**
   * Initialise le service
   */
  async initialize() {
    console.log('🔧 Initialisation du service Trojan...');
    
    // Surveiller la connectivité réseau
    NetInfo.addEventListener(state => {
      console.log('Connexion réseau:', state.isConnected);
      if (!state.isConnected && this.isConnected) {
        this.handleDisconnection();
      }
    });
    
    return true;
  }

  /**
   * Se connecte au serveur trojan
   */
  async connect(host, port) {
    try {
      console.log(`🌐 Connexion au serveur ${host}:${port}...`);
      
      this.serverHost = host;
      this.serverPort = port;
      
      // Simulation de connexion WebSocket
      // Dans une vraie app, on utiliserait une vraie WebSocket
      this.socket = {
        readyState: 1, // OPEN
        send: (data) => {
          console.log('📤 Envoi:', data);
          // Simuler la réponse du serveur
          setTimeout(() => this.handleServerMessage(data), 100);
        },
        close: () => {
          this.isConnected = false;
          console.log('🔌 Connexion fermée');
        }
      };
      
      this.isConnected = true;
      
      // Démarrer la simulation de clients
      this.startClientSimulation();
      
      console.log('✅ Connecté au serveur trojan');
      return true;
      
    } catch (error) {
      console.error('❌ Erreur connexion:', error);
      return false;
    }
  }

  /**
   * Démarre la simulation de clients connectés
   */
  startClientSimulation() {
    // Clients simulés pour la démonstration
    const simulatedClients = [
      {
        id: 'client_001',
        computerName: 'PC-VICTIM-01',
        username: 'jean.dupont',
        ip: '192.168.1.101',
        os: 'Windows 10 Pro',
        location: 'Paris, France',
        antivirus: 'Windows Defender',
        firstSeen: '2024-01-15 09:30:00',
        lastSeen: new Date().toISOString(),
        dataCollected: '2.5 MB',
        status: 'active'
      },
      {
        id: 'client_002',
        computerName: 'LAPTOP-MARTIN',
        username: 'marie.martin',
        ip: '192.168.1.105',
        os: 'Windows 11 Home',
        location: 'Lyon, France',
        antivirus: 'Kaspersky',
        firstSeen: '2024-01-15 14:20:00',
        lastSeen: new Date(Date.now() - 300000).toISOString(), // 5 min ago
        dataCollected: '1.8 MB',
        status: 'idle'
      },
      {
        id: 'client_003',
        computerName: 'ANDROID-PIXEL',
        username: 'paul.bernard',
        ip: '192.168.1.110',
        os: 'Android 13',
        location: 'Marseille, France',
        antivirus: 'Aucun',
        firstSeen: '2024-01-15 16:45:00',
        lastSeen: new Date(Date.now() - 900000).toISOString(), // 15 min ago
        dataCollected: '0.9 MB',
        status: 'disconnected'
      }
    ];
    
    this.clients = simulatedClients;
    this.notifyClientsUpdate();
    
    // Simuler l'activité des clients
    setInterval(() => {
      this.simulateClientActivity();
    }, 10000); // Toutes les 10 secondes
  }

  /**
   * Simule l'activité des clients
   */
  simulateClientActivity() {
    this.clients.forEach(client => {
      // Probabilité de mise à jour
      if (Math.random() < 0.3) {
        client.lastSeen = new Date().toISOString();
        
        // Simuler collecte de données
        const currentSize = parseFloat(client.dataCollected);
        const newData = Math.random() * 0.1;
        client.dataCollected = (currentSize + newData).toFixed(1) + ' MB';
        
        // Simuler changement de statut
        if (Math.random() < 0.1) {
          const statuses = ['active', 'idle', 'busy'];
          client.status = statuses[Math.floor(Math.random() * statuses.length)];
        }
      }
    });
    
    this.notifyClientsUpdate();
  }

  /**
   * Envoie une commande à un client
   */
  async sendCommand(clientId, command, params = {}) {
    try {
      console.log(`📤 Envoi commande "${command}" au client ${clientId}`);
      
      const commandData = {
        type: 'command',
        clientId,
        command,
        params,
        timestamp: new Date().toISOString()
      };
      
      if (this.socket && this.socket.readyState === 1) {
        this.socket.send(JSON.stringify(commandData));
      }
      
      // Simuler la réponse
      const response = await this.simulateCommandResponse(clientId, command);
      
      return {
        success: true,
        response,
        timestamp: new Date().toISOString()
      };
      
    } catch (error) {
      console.error('❌ Erreur envoi commande:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Simule la réponse à une commande
   */
  async simulateCommandResponse(clientId, command) {
    // Simuler un délai
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
    
    switch (command) {
      case 'screenshot':
        return {
          type: 'screenshot',
          data: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB...',
          resolution: '1920x1080',
          timestamp: new Date().toISOString()
        };
        
      case 'keylog':
        return {
          type: 'keylog',
          data: ['password123', 'user@email.com', 'document.pdf'],
          count: Math.floor(Math.random() * 50),
          timestamp: new Date().toISOString()
        };
        
      case 'location':
        return {
          type: 'location',
          latitude: 48.8566 + (Math.random() - 0.5) * 0.1,
          longitude: 2.3522 + (Math.random() - 0.5) * 0.1,
          accuracy: Math.floor(Math.random() * 100),
          timestamp: new Date().toISOString()
        };
        
      case 'download':
        return {
          type: 'file_list',
          files: [
            {name: 'passwords.txt', size: '2.1 KB', type: 'text'},
            {name: 'documents.zip', size: '15.8 MB', type: 'archive'},
            {name: 'photos.tar', size: '124.5 MB', type: 'archive'}
          ],
          path: 'C:\\Users\\' + (this.clients.find(c => c.id === clientId)?.username || 'user'),
          timestamp: new Date().toISOString()
        };
        
      default:
        return {
          type: 'unknown',
          message: `Commande "${command}" non reconnue`,
          timestamp: new Date().toISOString()
        };
    }
  }

  /**
   * Envoie une commande globale à tous les clients
   */
  async sendGlobalCommand(command, params = {}) {
    console.log(`📡 Envoi commande globale "${command}" à tous les clients`);
    
    const results = [];
    for (const client of this.clients) {
      if (client.status === 'active' || client.status === 'idle') {
        const result = await this.sendCommand(client.id, command, params);
        results.push({clientId: client.id, result});
      }
    }
    
    return results;
  }

  /**
   * Obtient la liste des clients
   */
  async getClients() {
    return this.clients;
  }

  /**
   * Obtient les statistiques du dashboard
   */
  async getDashboardStats() {
    const totalClients = this.clients.length;
    const activeClients = this.clients.filter(c => 
      c.status === 'active' || c.status === 'idle'
    ).length;
    
    const totalData = this.clients.reduce((sum, client) => {
      return sum + parseFloat(client.dataCollected);
    }, 0);
    
    const lastActivity = this.clients.reduce((latest, client) => {
      const clientTime = new Date(client.lastSeen);
      return clientTime > latest ? clientTime : latest;
    }, new Date(0));
    
    return {
      totalClients,
      activeClients,
      dataCollected: totalData.toFixed(1) + ' MB',
      lastActivity: this.formatRelativeTime(lastActivity)
    };
  }

  /**
   * Obtient les activités récentes
   */
  async getRecentActivities() {
    const activities = [
      {
        action: 'Screenshot capturé',
        clientId: 'client_001',
        timestamp: '14:32',
        icon: 'camera',
        color: '#3498db',
        status: 'Succès'
      },
      {
        action: 'Keylogger activé',
        clientId: 'client_002',
        timestamp: '14:28',
        icon: 'keyboard',
        color: '#f39c12',
        status: 'Actif'
      },
      {
        action: 'Fichiers téléchargés',
        clientId: 'client_001',
        timestamp: '14:25',
        icon: 'download',
        color: '#27ae60',
        status: 'Terminé'
      }
    ];
    
    return activities;
  }

  /**
   * Gère la réception des messages du serveur
   */
  handleServerMessage(data) {
    try {
      const message = JSON.parse(data);
      console.log('📥 Message serveur reçu:', message.type);
      
      // Traiter différents types de messages
      switch (message.type) {
        case 'client_connected':
          this.handleClientConnected(message.client);
          break;
        case 'client_disconnected':
          this.handleClientDisconnected(message.clientId);
          break;
        case 'command_response':
          this.handleCommandResponse(message);
          break;
      }
      
    } catch (error) {
      console.error('❌ Erreur parsing message:', error);
    }
  }

  /**
   * Gère la connexion d'un nouveau client
   */
  handleClientConnected(client) {
    const existingIndex = this.clients.findIndex(c => c.id === client.id);
    if (existingIndex >= 0) {
      this.clients[existingIndex] = client;
    } else {
      this.clients.push(client);
    }
    this.notifyClientsUpdate();
  }

  /**
   * Gère la déconnexion d'un client
   */
  handleClientDisconnected(clientId) {
    const client = this.clients.find(c => c.id === clientId);
    if (client) {
      client.status = 'disconnected';
      this.notifyClientsUpdate();
    }
  }

  /**
   * Gère la réponse d'une commande
   */
  handleCommandResponse(message) {
    // Notifier les écouteurs de la réponse
    this.listeners.forEach(listener => {
      if (listener.type === 'command_response') {
        listener.callback(message);
      }
    });
  }

  /**
   * Gère la déconnexion du serveur
   */
  handleDisconnection() {
    console.log('🔌 Déconnexion du serveur détectée');
    this.isConnected = false;
    
    // Marquer tous les clients comme déconnectés
    this.clients.forEach(client => {
      client.status = 'disconnected';
    });
    
    this.notifyClientsUpdate();
  }

  /**
   * Ajoute un écouteur d'événements
   */
  addEventListener(type, callback) {
    this.listeners.push({type, callback});
  }

  /**
   * Supprime un écouteur d'événements  
   */
  removeEventListener(type, callback) {
    this.listeners = this.listeners.filter(
      l => !(l.type === type && l.callback === callback)
    );
  }

  /**
   * Notifie les écouteurs des mises à jour clients
   */
  notifyClientsUpdate() {
    this.listeners.forEach(listener => {
      if (listener.type === 'clients_update') {
        listener.callback(this.clients);
      }
    });
  }

  /**
   * Ajoute un écouteur pour les mises à jour des clients
   */
  onClientsUpdate(callback) {
    this.addEventListener('clients_update', callback);
  }

  /**
   * Formate le temps relatif
   */
  formatRelativeTime(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins}m`;
    if (diffMins < 1440) return `Il y a ${Math.floor(diffMins / 60)}h`;
    return `Il y a ${Math.floor(diffMins / 1440)}j`;
  }

  /**
   * Déconnecte du serveur
   */
  disconnect() {
    if (this.socket) {
      this.socket.close();
    }
    this.isConnected = false;
    this.clients = [];
    console.log('🔌 Déconnecté du serveur trojan');
  }
}

export default new TrojanService();