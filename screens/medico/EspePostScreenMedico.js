import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function EspePostScreenMedico() {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Panel superior */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hola,</Text>
            <Text style={styles.name}>Medico!</Text>
          </View>
          <View style={styles.icons}>
            <TouchableOpacity onPress={() => navigation.navigate('PrimeraPantallaMedico')}>
              <Image source={require('../medico/assets/casa.png')} style={styles.iconImage} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Título con flecha */}
        <View style={styles.titleContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('ContactosScreen')}>
            <Image source={require('../medico/assets/flechaiz.png')} style={styles.backArrow} />
          </TouchableOpacity>
          <Text style={styles.title}>Perfil</Text>
        </View>

        {/* Imagen de la médica */}
        <Image source={require('../medico/assets/doc3.jpeg')} style={styles.docImage} />

        {/* Información de la médica */}
        <View style={styles.infoContainer}>
          <Text style={styles.label}>Nombre:</Text>
          <Text style={styles.info}>Dra. Sofía Martínez</Text>

          <Text style={styles.label}>Especialidad:</Text>
          <Text style={styles.info}>Dermatología</Text>

          <Text style={styles.label}>Teléfono:</Text>
          <Text style={styles.info}>+52 442 654 3210</Text>

          <Text style={styles.label}>Correo:</Text>
          <Text style={styles.info}>sofia.martinez@email.com</Text>

          <Text style={styles.label}>Ubicación:</Text>
          <Text style={styles.info}>Clínica Dermatológica de Querétaro</Text>

          <Text style={styles.label}>Horario:</Text>
          <Text style={styles.info}>Lunes a Viernes, 10:00 a.m. - 6:00 p.m.</Text>

          <Text style={styles.info}>Disponibilidad de Videollamada: Sí</Text>

          <Text style={styles.label}>NOTAS:</Text>
          <Text style={styles.info}>
            Especialista en el cuidado de la piel, diagnóstico y tratamiento de enfermedades dermatológicas. Experta en rejuvenecimiento facial y control de afecciones cutáneas.
          </Text>
        </View>

        {/* Botón de acción */}
        {/* <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('CitaScreen')}>
          <Text style={styles.buttonText}>Agendar una cita</Text>
        </TouchableOpacity> */}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingBottom: 40,
  },
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    paddingTop: 40,
  },
  header: {
    backgroundColor: '#a2c3db',
    width: '90%',
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconImage: {
    width: 28,
    height: 28,
    marginRight: 10,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  backArrow: {
    width: 24,
    height: 24,
    marginRight: 8,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  infoContainer: {
    backgroundColor: '#a2c3db',
    padding: 15,
    borderRadius: 10,
    width: '90%',
    marginVertical: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  info: {
    fontSize: 16,
    color: '#000',
    marginBottom: 5,
  },
  docImage: {
    width: 120,
    height: 120,
    borderRadius: 10,
    marginTop: 15,
  },
  button: {
    backgroundColor: '#a2c3db',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    width: '90%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
