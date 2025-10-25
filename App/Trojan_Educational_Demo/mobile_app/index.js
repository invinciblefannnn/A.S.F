/**
 * TROJAN CONTROLLER - APPLICATION MOBILE NATIVE
 * =============================================
 * ATTENTION: CECI EST UN OUTIL EDUCATIF UNIQUEMENT!
 * Application mobile de contrôle pour trojans éducatifs
 * NE PAS UTILISER À DES FINS MALVEILLANTES!
 * 
 * @format
 */

import React from 'react';
import {AppRegistry} from 'react-native';
import {Provider as PaperProvider} from 'react-native-paper';
import {NavigationContainer} from '@react-navigation/native';
import App from './src/App';
import {name as appName} from './app.json';

// Configuration du thème sombre pour l'app
const theme = {
  colors: {
    primary: '#e74c3c',
    accent: '#f39c12',
    background: '#2c3e50',
    surface: '#34495e',
    text: '#ecf0f1',
    disabled: '#7f8c8d',
    placeholder: '#bdc3c7',
    backdrop: 'rgba(0,0,0,0.5)',
  },
};

const Main = () => (
  <PaperProvider theme={theme}>
    <NavigationContainer>
      <App />
    </NavigationContainer>
  </PaperProvider>
);

AppRegistry.registerComponent(appName, () => Main);