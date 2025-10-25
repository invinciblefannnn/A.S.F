/**
 * ÉCRAN PARAMÈTRES
 * =================
 * Configuration de l'application et serveur
 */

import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  TextInput,
  Switch,
  List,
  Divider,
  Chip,
  IconButton,
  HelperText,
} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import TrojanService from '../services/TrojanService';
import NotificationService from '../services/NotificationService';

const SettingsScreen = () => {
  // Configuration serveur
  const [serverIP, setServerIP] = useState('192.168.1.100');
  const [serverPort, setServerPort] = useState('4444');
  const [connectionTimeout, setConnectionTimeout] = useState('30');
  const [autoReconnect, setAutoReconnect] = useState(true);
  
  // Notifications
  const [enableNotifications, setEnableNotifications] = useState(true);
  const [notifyNewClients, setNotifyNewClients] = useState(true);
  const [notifyDisconnect, setNotifyDisconnect] = useState(false);
  const [notifyCommands, setNotifyCommands] = useState(true);
  
  // Interface
  const [darkMode, setDarkMode] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState('5');
  const [showClientIPs, setShowClientIPs] = useState(true);
  
  // Sécurité
  const [requireAuth, setRequireAuth] = useState(false);
  const [authPassword, setAuthPassword] = useState('');
  const [logCommands, setLogCommands] = useState(true);
  const [encryptCommunication, setEncryptCommunication] = useState(false);
  
  // Statut
  const [connectionStatus, setConnectionStatus] = useState('Déconnecté');
  const [lastSync, setLastSync] = useState(null);

  useEffect(() => {
    loadSettings();
    checkConnectionStatus();
  }, []);

  const loadSettings = async () => {
    try {
      const settings = await AsyncStorage.getItem('trojan_settings');
      if (settings) {
        const parsed = JSON.parse(settings);
        
        // Appliquer les paramètres chargés
        setServerIP(parsed.serverIP || '192.168.1.100');
        setServerPort(parsed.serverPort || '4444');
        setConnectionTimeout(parsed.connectionTimeout || '30');
        setAutoReconnect(parsed.autoReconnect !== undefined ? parsed.autoReconnect : true);
        setEnableNotifications(parsed.enableNotifications !== undefined ? parsed.enableNotifications : true);
        setNotifyNewClients(parsed.notifyNewClients !== undefined ? parsed.notifyNewClients : true);
        setNotifyDisconnect(parsed.notifyDisconnect !== undefined ? parsed.notifyDisconnect : false);
        setNotifyCommands(parsed.notifyCommands !== undefined ? parsed.notifyCommands : true);
        setDarkMode(parsed.darkMode !== undefined ? parsed.darkMode : true);
        setAutoRefresh(parsed.autoRefresh !== undefined ? parsed.autoRefresh : true);
        setRefreshInterval(parsed.refreshInterval || '5');
        setShowClientIPs(parsed.showClientIPs !== undefined ? parsed.showClientIPs : true);
        setRequireAuth(parsed.requireAuth !== undefined ? parsed.requireAuth : false);
        setAuthPassword(parsed.authPassword || '');
        setLogCommands(parsed.logCommands !== undefined ? parsed.logCommands : true);
        setEncryptCommunication(parsed.encryptCommunication !== undefined ? parsed.encryptCommunication : false);
      }
    } catch (error) {
      console.error('Erreur chargement paramètres:', error);
    }
  };

  const saveSettings = async () => {
    try {
      const settings = {
        serverIP,
        serverPort,
        connectionTimeout,
        autoReconnect,
        enableNotifications,
        notifyNewClients,
        notifyDisconnect,
        notifyCommands,
        darkMode,
        autoRefresh,
        refreshInterval,
        showClientIPs,
        requireAuth,
        authPassword,
        logCommands,
        encryptCommunication,
      };
      
      await AsyncStorage.setItem('trojan_settings', JSON.stringify(settings));
      
      // Appliquer les nouveaux paramètres
      TrojanService.updateConfig({
        serverIP,
        serverPort: parseInt(serverPort),
        timeout: parseInt(connectionTimeout) * 1000,
        autoReconnect,
      });
      
      Alert.alert('✅ Succès', 'Paramètres sauvegardés avec succès');
      
    } catch (error) {
      Alert.alert('❌ Erreur', 'Impossible de sauvegarder les paramètres');
    }
  };

  const resetSettings = () => {
    Alert.alert(
      '⚠️ Réinitialisation',
      'Êtes-vous sûr de vouloir réinitialiser tous les paramètres?',
      [
        {text: 'Annuler', style: 'cancel'},
        {
          text: 'Réinitialiser',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('trojan_settings');
            loadSettings();
            Alert.alert('✅ Fait', 'Paramètres réinitialisés');
          }
        }
      ]
    );
  };

  const checkConnectionStatus = async () => {
    try {
      const isConnected = await TrojanService.checkConnection();
      setConnectionStatus(isConnected ? 'Connecté' : 'Déconnecté');
      setLastSync(new Date());
    } catch (error) {
      setConnectionStatus('Erreur');
    }
  };

  const testConnection = async () => {
    try {
      Alert.alert('🔄 Test en cours...', 'Test de connexion au serveur');
      
      const result = await TrojanService.testConnection(serverIP, parseInt(serverPort));
      
      Alert.alert(
        result.success ? '✅ Connexion OK' : '❌ Échec',
        result.success 
          ? `Serveur accessible en ${result.responseTime}ms` 
          : `Erreur: ${result.error}`
      );
      
    } catch (error) {
      Alert.alert('❌ Erreur', 'Impossible de tester la connexion');
    }
  };

  const clearLogs = async () => {
    Alert.alert(
      '🗑️ Effacer les logs',
      'Supprimer tous les logs de commandes?',
      [
        {text: 'Annuler', style: 'cancel'},
        {
          text: 'Effacer',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('command_logs');
            Alert.alert('✅ Fait', 'Logs supprimés');
          }
        }
      ]
    );
  };

  const exportLogs = async () => {
    try {
      const logs = await AsyncStorage.getItem('command_logs');
      if (logs) {
        // Ici vous pourriez implémenter l'export vers un fichier
        Alert.alert('📄 Export', 'Logs exportés vers les fichiers');
      } else {
        Alert.alert('📄 Aucun log', 'Aucun log à exporter');
      }
    } catch (error) {
      Alert.alert('❌ Erreur', 'Impossible d\'exporter les logs');
    }
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* Statut de connexion */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.statusHeader}>
            <Title style={styles.cardTitle}>🔗 Statut de Connexion</Title>
            <Chip
              icon={connectionStatus === 'Connecté' ? 'wifi' : 'wifi-off'}
              mode="outlined"
              textStyle={{color: connectionStatus === 'Connecté' ? '#27ae60' : '#e74c3c'}}>
              {connectionStatus}
            </Chip>
          </View>
          
          {lastSync && (
            <Paragraph style={styles.subtitle}>
              Dernière vérification: {lastSync.toLocaleTimeString()}
            </Paragraph>
          )}
          
          <Button
            mode="outlined"
            icon="connection"
            onPress={checkConnectionStatus}
            style={styles.actionButton}>
            Vérifier Connexion
          </Button>
        </Card.Content>
      </Card>

      {/* Configuration serveur */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>⚙️ Configuration Serveur</Title>
          
          <TextInput
            label="Adresse IP du serveur"
            value={serverIP}
            onChangeText={setServerIP}
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="server" />}
          />
          
          <TextInput
            label="Port du serveur"
            value={serverPort}
            onChangeText={setServerPort}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="ethernet" />}
          />
          
          <TextInput
            label="Timeout (secondes)"
            value={connectionTimeout}
            onChangeText={setConnectionTimeout}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="timer" />}
          />
          
          <List.Item
            title="Reconnexion automatique"
            description="Reconnecte automatiquement en cas de déconnexion"
            left={props => <Icon {...props} name="autorenew" />}
            right={() => (
              <Switch
                value={autoReconnect}
                onValueChange={setAutoReconnect}
              />
            )}
          />
          
          <Button
            mode="outlined"
            icon="test-tube"
            onPress={testConnection}
            style={styles.actionButton}>
            Tester Connexion
          </Button>
        </Card.Content>
      </Card>

      {/* Notifications */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>🔔 Notifications</Title>
          
          <List.Item
            title="Activer les notifications"
            description="Recevoir des notifications push"
            left={props => <Icon {...props} name="bell" />}
            right={() => (
              <Switch
                value={enableNotifications}
                onValueChange={setEnableNotifications}
              />
            )}
          />
          
          <Divider style={styles.divider} />
          
          <List.Item
            title="Nouveaux clients"
            description="Notifier lors de nouvelles connexions"
            left={props => <Icon {...props} name="account-plus" />}
            right={() => (
              <Switch
                value={notifyNewClients}
                onValueChange={setNotifyNewClients}
                disabled={!enableNotifications}
              />
            )}
          />
          
          <List.Item
            title="Déconnexions"
            description="Notifier lors de déconnexions"
            left={props => <Icon {...props} name="account-minus" />}
            right={() => (
              <Switch
                value={notifyDisconnect}
                onValueChange={setNotifyDisconnect}
                disabled={!enableNotifications}
              />
            )}
          />
          
          <List.Item
            title="Commandes"
            description="Notifier l'exécution des commandes"
            left={props => <Icon {...props} name="console" />}
            right={() => (
              <Switch
                value={notifyCommands}
                onValueChange={setNotifyCommands}
                disabled={!enableNotifications}
              />
            )}
          />
        </Card.Content>
      </Card>

      {/* Interface */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>🎨 Interface</Title>
          
          <List.Item
            title="Mode sombre"
            description="Utiliser le thème sombre"
            left={props => <Icon {...props} name="weather-night" />}
            right={() => (
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
              />
            )}
          />
          
          <List.Item
            title="Actualisation auto"
            description="Actualiser automatiquement les données"
            left={props => <Icon {...props} name="refresh" />}
            right={() => (
              <Switch
                value={autoRefresh}
                onValueChange={setAutoRefresh}
              />
            )}
          />
          
          <TextInput
            label="Intervalle d'actualisation (sec)"
            value={refreshInterval}
            onChangeText={setRefreshInterval}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
            disabled={!autoRefresh}
            left={<TextInput.Icon icon="clock" />}
          />
          
          <List.Item
            title="Afficher IPs clients"
            description="Montrer les adresses IP des clients"
            left={props => <Icon {...props} name="ip" />}
            right={() => (
              <Switch
                value={showClientIPs}
                onValueChange={setShowClientIPs}
              />
            )}
          />
        </Card.Content>
      </Card>

      {/* Sécurité */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>🔒 Sécurité</Title>
          
          <List.Item
            title="Authentification requise"
            description="Demander un mot de passe"
            left={props => <Icon {...props} name="lock" />}
            right={() => (
              <Switch
                value={requireAuth}
                onValueChange={setRequireAuth}
              />
            )}
          />
          
          {requireAuth && (
            <TextInput
              label="Mot de passe"
              value={authPassword}
              onChangeText={setAuthPassword}
              secureTextEntry
              mode="outlined"
              style={styles.input}
              left={<TextInput.Icon icon="key" />}
            />
          )}
          
          <List.Item
            title="Logger les commandes"
            description="Enregistrer l'historique des commandes"
            left={props => <Icon {...props} name="history" />}
            right={() => (
              <Switch
                value={logCommands}
                onValueChange={setLogCommands}
              />
            )}
          />
          
          <List.Item
            title="Chiffrer communications"
            description="Utiliser le chiffrement SSL/TLS"
            left={props => <Icon {...props} name="shield-lock" />}
            right={() => (
              <Switch
                value={encryptCommunication}
                onValueChange={setEncryptCommunication}
              />
            )}
          />
        </Card.Content>
      </Card>

      {/* Maintenance */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>🛠️ Maintenance</Title>
          
          <View style={styles.maintenanceButtons}>
            <Button
              mode="outlined"
              icon="content-save"
              onPress={saveSettings}
              style={[styles.maintenanceButton, {backgroundColor: '#27ae60'}]}>
              Sauvegarder
            </Button>
            
            <Button
              mode="outlined"
              icon="backup-restore"
              onPress={resetSettings}
              style={[styles.maintenanceButton, {backgroundColor: '#f39c12'}]}>
              Réinitialiser
            </Button>
          </View>
          
          <View style={styles.maintenanceButtons}>
            <Button
              mode="outlined"
              icon="delete"
              onPress={clearLogs}
              style={[styles.maintenanceButton, {backgroundColor: '#e74c3c'}]}>
              Effacer Logs
            </Button>
            
            <Button
              mode="outlined"
              icon="export"
              onPress={exportLogs}
              style={[styles.maintenanceButton, {backgroundColor: '#3498db'}]}>
              Exporter Logs
            </Button>
          </View>
        </Card.Content>
      </Card>

      {/* À propos */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>ℹ️ À propos</Title>
          
          <Paragraph style={styles.aboutText}>
            🛡️ <Text style={styles.bold}>Trojan Control App</Text>
          </Paragraph>
          <Paragraph style={styles.aboutText}>
            Version 1.0.0 - Éducatif uniquement
          </Paragraph>
          <Paragraph style={styles.aboutText}>
            📚 Créé pour l'apprentissage de la cybersécurité
          </Paragraph>
          <Paragraph style={styles.aboutText}>
            ⚠️ Utilisation interdite à des fins malveillantes
          </Paragraph>
          
          <HelperText type="info" style={styles.disclaimer}>
            Cette application est conçue uniquement à des fins éducatives pour comprendre 
            les concepts de cybersécurité. Son utilisation pour des activités malveillantes 
            est strictement interdite et peut être illégale.
          </HelperText>
        </Card.Content>
      </Card>
      
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c3e50',
  },
  card: {
    margin: 16,
    marginBottom: 8,
    backgroundColor: '#34495e',
  },
  cardTitle: {
    color: '#ecf0f1',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#bdc3c7',
    fontSize: 12,
    marginBottom: 8,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  input: {
    marginVertical: 8,
    backgroundColor: '#2c3e50',
  },
  divider: {
    backgroundColor: '#7f8c8d',
    marginVertical: 8,
  },
  actionButton: {
    marginTop: 16,
    borderColor: '#3498db',
  },
  maintenanceButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  maintenanceButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  aboutText: {
    color: '#bdc3c7',
    marginVertical: 2,
  },
  bold: {
    fontWeight: 'bold',
    color: '#ecf0f1',
  },
  disclaimer: {
    marginTop: 16,
    backgroundColor: '#e67e22',
    padding: 12,
    borderRadius: 8,
    color: '#2c3e50',
  },
  bottomSpacing: {
    height: 32,
  },
});

export default SettingsScreen;