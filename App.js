import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GoogleSignin } from "@react-native-google-signin/google-signin";

import PrimeraPantalla from './screens/PrimeraPantalla';
import CardiacoScreen from './screens/CardiacoScreen';
import SignosVitalesScreen from './screens/SignosVitalesScreen';
import PosturaScreen from './screens/PosturaScreen';
import ContactosScreen from './screens/ContactosScreen';
import CitaScreen from './screens/CitaScreen';
import LoginScreen from './screens/LoginScreen';
import GeneralScreen from './screens/GeneralScreen';
import CardiologoScreen from './screens/CardiologoScreen';
import EspePostScreen from './screens/EspePostScreen';
import PrimeraPantallaMedico from './screens/medico/PrimeraPantallaMedico';
import EspePostScreenMedico from './screens/medico/EspePostScreenMedico';
import CitasSofiaScreen from './screens/medico/CitasProgramadasScreen';
import PerfilScreen from './screens/PerfilScreen';
import PaypalScreen from './screens/PaypalScreen';

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '36976509453-mbh7h14ov8377uvq2dvpo38tbiik0plq.apps.googleusercontent.com',
      androidClientId: '36976509453-4n31dlrt4p2v8kci96r47rqpcscpc294.apps.googleusercontent.com', // Android Client
      offlineAccess: true,
      profileImageSize: 150,
    });
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="Inicio" component={PrimeraPantalla} />
        <Stack.Screen name="Ritmos Cardiacos" component={CardiacoScreen} />
        <Stack.Screen name="Signos Vitales" component={SignosVitalesScreen} />
        <Stack.Screen name="Monitoreo de Postura" component={PosturaScreen} />
        <Stack.Screen name="Contactos Médicos" component={ContactosScreen} />
        <Stack.Screen name="Agendar Cita Médica" component={CitaScreen} />
        <Stack.Screen name="GeneralScreen" component={GeneralScreen} />
        <Stack.Screen name="CardiologoScreen" component={CardiologoScreen} />
        <Stack.Screen name="EspePostScreen" component={EspePostScreen} />
        <Stack.Screen name="PrimeraPantallaMedico" component={PrimeraPantallaMedico} />
        <Stack.Screen name="EspePostScreenMedico" component={EspePostScreenMedico} />
        <Stack.Screen name="CitasSofiaScreen" component={CitasSofiaScreen} />
        <Stack.Screen name="Perfil" component={PerfilScreen} />
        <Stack.Screen name="PaypalScreen" component={PaypalScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
