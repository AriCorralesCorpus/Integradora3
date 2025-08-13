import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PrimeraPantallaMedico() {
  const navigation = useNavigation();

  // const handleLogout = () => {
  //   alert('Sesión cerrada'); // Aquí puedes manejar la lógica para cerrar sesión
  // };

  const handleLogout = async () => {
  const stored = await AsyncStorage.getItem('userSession');
  const user = JSON.parse(stored);

  await fetch('http://10.13.14.143:3000/api/logout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: user.id }),
  });

  await AsyncStorage.removeItem('userSession');
  navigation.replace('LoginScreen'); // o como se llame tu pantalla de login
};



  return (
    <View style={styles.screen}>
      {/* Encabezado con fondo transparente */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Image source={require('../medico/assets/logonegro.png')} style={styles.logo} />
          <Text style={styles.headerText}>¡BIENVENIDO MEDICO!</Text>
        </View>
        {/* Espacio para mantener estructura simétrica */}
        <View style={{ width: 30 }} />
       <TouchableOpacity onPress={handleLogout}>
  <Image source={require('../medico/assets/puerta.png')} style={styles.menuIcon} />
</TouchableOpacity>
      </View>

      {/* Contenido principal */}
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.headerText}>PANEL DE SEGUIMIENTO</Text>
        {/* Secciones con iconos y flechas */}
        {/* Asegúrate de que cada sección llame a la navegación correcta */}
        {[
          // { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../medico/assets/cardiaco.png') },
          // { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../medico/assets/vitales.png') },
          // { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../medico/assets/postura.png') },
          { title: 'Perfil', screen: 'EspePostScreenMedico', icon: require('../medico/assets/doctor.png') },
          { title: 'Citas Programadas', screen: 'CitasSofiaScreen', icon: require('../medico/assets/calendario.png') },
        ].map((section, index) => (
          <View style={styles.section} key={index}>
            <Image source={section.icon} style={styles.icon} />
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <TouchableOpacity onPress={() => navigation.navigate(section.screen)}>
              <Image source={require('../medico/assets/flecha.png')} style={styles.arrow} />
            </TouchableOpacity>
          </View>
        ))}

        {/* Botón de emergencia */}
        {/* <TouchableOpacity style={styles.emergencyButton} onPress={() => alert('Emergencia activada')}>
          <Text style={styles.emergencyText}>🚨 EMERGENCIA</Text>
        </TouchableOpacity> */}

        {/* Botón de cerrar sesión */}
        {/* <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity> */}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#a2c3db',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 10,
    paddingVertical: 1,
    paddingHorizontal: 25,
  },
  menuIcon: {
    width: 30,
    height: 30,
    tintColor: '#000',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 70,
    height: 100,
    resizeMode: 'contain',
    marginRight: 15,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
  },
  emergencyButton: {
    backgroundColor: '#FF0000',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  emergencyText: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: 'bold',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: '90%',
  },
  icon: {
    width: 50,
    height: 50,
    marginRight: 15,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 18,
    color: '#000',
    textAlign: 'center',
  },
  arrow: {
    width: 30,
    height: 30,
  },
  logoutButton: {
    backgroundColor: '#FF6347', // Color del botón de cerrar sesión
    padding: 15,
    borderRadius: 10,
  },
  logoutText: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: 'bold',
  },
});
