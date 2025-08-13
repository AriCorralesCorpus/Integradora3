import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const citasMock = [
  {
    id: '2',
    medico: 'Dr. Sofía Martínez',
    especialidad: 'Dermatólogo',
    paciente: 'Carlos Ruiz',
    hora: '11:00 AM',
    sintomas: 'Erupción en la piel',
    fecha: new Date().toDateString()
  },
  {
    id: '3',
    medico: 'Dr. Sofía Martínez',
    especialidad: 'Dermatólogo',
    paciente: 'Ana García',
    hora: '02:00 PM',
    sintomas: 'Comezón persistente',
    fecha: new Date().toDateString()
  }
];

export default function CitasSofiaScreen() {
  const navigation = useNavigation();
  const [citas, setCitas] = useState([]);

  useEffect(() => {
    const hoy = new Date().toDateString();
    const citasFiltradas = citasMock.filter(
      (cita) => cita.fecha === hoy && cita.medico === 'Dr. Sofía Martínez'
    );
    setCitas(citasFiltradas);
  }, []);

  const handleLogout = async () => {
    const stored = await AsyncStorage.getItem('userSession');
    const user = JSON.parse(stored);
    await fetch('http://10.13.14.143:3000/api/logout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: user.id }),
    });
    await AsyncStorage.removeItem('userSession');
    navigation.replace('LoginScreen');
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.hora}>{item.hora}</Text>
      <Text style={styles.nombre}>Paciente: {item.paciente}</Text>
      <Text style={styles.sintomas}>Síntomas: {item.sintomas}</Text>
      <Text style={styles.especialidad}>Especialidad: {item.especialidad}</Text>
    </View>
  );

  return (
    <View style={styles.screen}>
     
<View style={styles.header}>
  <View style={styles.headerContent}>
    <Image source={require('../medico/assets/logonegro.png')} style={styles.logo} />
    <Text style={styles.headerText}>¡BIENVENIDO MEDICO!</Text>
  </View>
  <TouchableOpacity onPress={handleLogout}>
    <Image source={require('../medico/assets/puerta.png')} style={styles.menuIcon} />
  </TouchableOpacity>
</View>


<View style={styles.subHeader}>
  <TouchableOpacity onPress={() => navigation.goBack()}>
    <Image source={require('../medico/assets/flechaiz.png')} style={styles.backIcon} />
  </TouchableOpacity>
  <Text style={styles.headerText}>Citas Pendientes</Text>
</View>


      {citas.length > 0 ? (
        <FlatList
          data={citas}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      ) : (
        <Text style={styles.noCitas}>No hay citas programadas para hoy.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',  // ← CAMBIADO A FONDO BLANCO
    paddingTop: 50,
  },
  subHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  backgroundColor: '#fff', // ← fondo blanco
  borderRadius: 10,
  paddingHorizontal: 25,
  paddingVertical: 5,
  marginHorizontal: 10,
  marginBottom: 10,
},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#a2c3db',
    borderRadius: 10,
    paddingHorizontal: 25,
    paddingVertical: 5,
    marginHorizontal: 10,
    marginBottom: 10,  // Agregado margen inferior entre headers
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
  menuIcon: {
    width: 30,
    height: 30,
    tintColor: '#000',
  },
  backIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#000',
  },
  list: {
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  hora: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  nombre: {
    marginTop: 5,
    fontSize: 16,
  },
  sintomas: {
    marginTop: 3,
    fontSize: 14,
    color: '#555',
  },
  especialidad: {
    marginTop: 3,
    fontSize: 14,
    fontStyle: 'italic',
    color: '#888',
  },
  noCitas: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#999',
  },
});
