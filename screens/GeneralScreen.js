// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// export default function GeneralScreen() {
//   const navigation = useNavigation();

//   return (
//     <ScrollView contentContainerStyle={styles.scrollContainer}>
//       <View style={styles.container}>
//         {/* Panel superior */}
//         <View style={styles.header}>
//           <View>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>Victor!</Text>
//           </View>
//           <View style={styles.icons}>
//             <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//               <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Título con flecha */}
//         <View style={styles.titleContainer}>
//           <TouchableOpacity onPress={() => navigation.navigate('ContactosScreen')}>
//             <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//           </TouchableOpacity>
//           <Text style={styles.title}>Información del Médico</Text>
//         </View>
// {/* Imagen del médico */}
//         <Image source={require('../assets/doc1.jpeg')} style={styles.docImage} />
//         {/* Información del doctor */}
//         <View style={styles.infoContainer}>
//           <Text style={styles.label}> Nombre:</Text>
//           <Text style={styles.info}>DR. Emma Green</Text>

//           <Text style={styles.label}>Especialidad:</Text>
//           <Text style={styles.info}>Medicina General</Text>

//           <Text style={styles.label}>Teléfono:</Text>
//           <Text style={styles.info}>+52 442 123 4567</Text>

//           <Text style={styles.label}>Correo:</Text>
//           <Text style={styles.info}>emma.green@email.com</Text>

//           <Text style={styles.label}>Ubicación:</Text>
//           <Text style={styles.info}>Hospital Central de Querétaro</Text>

//           <Text style={styles.label}>Horario:</Text>
//           <Text style={styles.info}>Lunes a Viernes, 8:00 a.m. - 6:00 p.m.</Text>

//           <Text style={styles.info}>Disponibilidad de Videollamada: Sí</Text>
          
//           <Text style={styles.label}>NOTAS:</Text>
//           <Text style={styles.info}>Experto en diagnóstico y tratamiento de enfermedades comunes. Ofrece consultas presenciales y virtuales.</Text>
//         </View>

//         {/* Botón de acción */}
//         <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('CitaScreen')}>
//           <Text style={styles.buttonText}>Agendar una cita</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }



// //screens/GeneralScreen.js    
// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function GeneralScreen() {
//   const [userName, setUserName] = useState('');
//   const navigation = useNavigation();
//   const route = useRoute();

//   const [medico, setMedico] = useState(null);
//   const { id } = route.params || {};

//   const getMedicoImage = (id) => {
//     switch (id) {
//       case 1:
//         return require('../assets/doc1.jpeg');
//       case 2:
//         return require('../assets/doc2.png');
//       case 3:
//         return require('../assets/doc2.png');
//       default:
//         return require('../assets/doc1.jpeg');
//     }
//   };

//   useEffect(() => {
//       const fetchUserName = async () => {
//     try {
//       const session = await AsyncStorage.getItem('userSession');
//       if (session) {
//         const user = JSON.parse(session);
//         setUserName(user.nombre || '');
//       }
//     } catch (err) {
//       console.log('Error al cargar usuario:', err);
//     }
//   };

//   fetchUserName();

//     if (id) {
//       axios.get(`https://www.fancyplus.digital/api/medicos/medicos/datos-generales/${id}`)
//         .then(response => setMedico(response.data))
//         .catch(error => {
//           console.error('Error al obtener los datos del médico:', error);
//         });
//     }
//   }, [id]);

//   return (
//     <ScrollView contentContainerStyle={styles.scrollContainer}>
//       <View style={styles.container}>
//         <View style={styles.header}>
//           <View>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>{userName || 'Usuario'}!</Text>
//           </View>
//           <View style={styles.icons}>
//             <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//               <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View style={styles.titleContainer}>
//           <TouchableOpacity onPress={() => navigation.navigate('Contactos Médicos')}>
//             <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//           </TouchableOpacity>
//           <Text style={styles.title}>Información del Médico</Text>
//         </View>

//         <Image source={getMedicoImage(id)} style={styles.docImage} />

//         <View style={styles.infoContainer}>
//           <Text style={styles.label}>Nombre:</Text>
//           <Text style={styles.info}>{medico?.nombre || 'Cargando...'}</Text>

//           <Text style={styles.label}>Especialidad:</Text>
//           <Text style={styles.info}>{medico?.especialidad || 'Cargando...'}</Text>

//           <Text style={styles.label}>Teléfono:</Text>
//           <Text style={styles.info}>{medico?.telefono || 'Cargando...'}</Text>

//           <Text style={styles.label}>Correo:</Text>
//           <Text style={styles.info}>{medico?.correo || 'Cargando...'}</Text>

//           <Text style={styles.label}>Ubicación:</Text>
//           <Text style={styles.info}>{medico?.direccion_clinica || 'Cargando...'}</Text>

//           <Text style={styles.label}>Horario:</Text>
//           <Text style={styles.info}>Lunes a Viernes, 8:00 a.m. - 6:00 p.m.</Text>

//           <Text style={styles.info}>Disponibilidad de Videollamada: Sí</Text>

//           <Text style={styles.label}>NOTAS:</Text>
//           <Text style={styles.info}>Experto en diagnóstico y tratamiento de enfermedades comunes. Ofrece consultas presenciales y virtuales.</Text>
//         </View>

//         {/* <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('CitaScreen')}>
//           <Text style={styles.buttonText}>Agendar una cita</Text>
//         </TouchableOpacity> */}
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scrollContainer: {
//     paddingBottom: 40,
//   },
//   container: {
//     flex: 1,
//     backgroundColor: '#f3f4f6',
//     alignItems: 'center',
//     paddingTop: 40,
//   },
//   header: {
//     backgroundColor: '#a2c3db',
//     width: '90%',
//     padding: 20,
//     borderRadius: 20,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   greeting: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   name: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   icons: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   iconImage: {
//     width: 28,
//     height: 28,
//     marginRight: 10,
//   },
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   backArrow: {
//     width: 24,
//     height: 24,
//     marginRight: 8,
//     resizeMode: 'contain',
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   infoContainer: {
//     backgroundColor: '#a2c3db',
//     padding: 15,
//     borderRadius: 10,
//     width: '90%',
//     marginVertical: 10,
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   info: {
//     fontSize: 16,
//     color: '#000',
//     marginBottom: 5,
//   },
//   docImage: {
//     width: 120,
//     height: 120,
//     borderRadius: 10,
//     marginTop: 15,
//   },
//   button: {
//     backgroundColor: '#a2c3db',
//     padding: 15,
//     borderRadius: 8,
//     marginTop: 20,
//     width: '90%',
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
// });



















// screens/GeneralScreen.js
import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity, ScrollView,
  StatusBar, RefreshControl, ActivityIndicator
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Alert } from 'react-native';
import * as Location from 'expo-location';

export default function GeneralScreen() {
  const [userName, setUserName] = useState('');
  const [medico, setMedico] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params || {};

  const sections = [
    { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
    { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
    { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
    { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
    { title: 'Agendar Cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
  ];

  const getMedicoImage = (id) => {
    switch (id) {
      case 1:
        return require('../assets/doc1.jpeg');
      case 2:
        return require('../assets/doc2.png');
      case 3:
        return require('../assets/doc2.png');
      default:
        return require('../assets/doc1.jpeg');
    }
  };

  const fetchData = async () => {
    try {
      const session = await AsyncStorage.getItem('userSession');
      if (session) {
        const user = JSON.parse(session);
        setUserName(user.nombre || '');
      }
      if (id) {
        const res = await axios.get(`https://www.fancyplus.digital/api/medicos/medicos/datos-generales/${id}`);
        setMedico(res.data);
      }
    } catch (err) {
      console.log('Error al cargar datos:', err);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleLogout = async () => {
    try {
      const stored = await AsyncStorage.getItem('userSession');
      if (stored) {
        const user = JSON.parse(stored);
        await fetch('https://www.fancyplus.digital/api/users/logoutMovil', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: user.id }),
        });
      }
      await AsyncStorage.removeItem('userSession');
      await AsyncStorage.removeItem('token');
      navigation.replace('LoginScreen');
    } catch (error) {
      alert('Error al cerrar sesión');
    }
  };

  if (loading) return <ActivityIndicator style={styles.center} size="large" color="#004c8c" />;
//   const handleEmergency = async () => {
//   try {
//     // Opcional: si tu endpoint no requiere autenticación, puedes quitar esta parte
//     const session = await AsyncStorage.getItem('userSession');
//     if (!session) {
//       Alert.alert('Error', 'No hay sesión activa');
//       return;
//     }

//     const usuario = JSON.parse(session);

//     const res = await fetch('https://www.fancyplus.digital/api/users/enviar-emergencia', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json'
//         // Si tu API requiere token, añade:
//         // 'Authorization': `Bearer ${token}`
//       },
//       body: JSON.stringify({ iduser: usuario.iduser }) // aunque el backend no use iduser, lo enviamos para mantener consistencia
//     });

//     const contentType = res.headers.get('content-type');
//     let data;

//     if (contentType && contentType.includes('application/json')) {
//       data = await res.json();
//     } else {
//       const text = await res.text();
//       console.warn('Respuesta no JSON del servidor:', text);
//       Alert.alert('Error', 'El servidor devolvió una respuesta no válida.');
//       return;
//     }

//     if (data.success) {
//       Alert.alert('Emergencia', data.message || 'Mensaje enviado correctamente');
//     } else {
//       Alert.alert('Error', data.error || 'No se pudo enviar el mensaje');
//     }
//   } catch (err) {
//     console.error('Error al enviar emergencia:', err);
//     Alert.alert('Error', 'Error al enviar mensaje de emergencia');
//   }
// };
const handleEmergency = async (uriAudio = null) => {
  try {
    // 1. Pedir permiso de ubicación
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'No se pudo acceder a la ubicación.');
      return;
    }

    // 2. Obtener coordenadas
    const location = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = location.coords;

    // 3. Obtener sesión de usuario
    const session = await AsyncStorage.getItem('userSession');
    if (!session) {
      Alert.alert('Error', 'No hay sesión activa');
      return;
    }
    const usuario = JSON.parse(session);

    // 4. Crear FormData (soporta texto + archivos)
    const formData = new FormData();
    formData.append("iduser", usuario.iduser);
    formData.append("lat", latitude);
    formData.append("lng", longitude);

    // 🔊 Si hay audio grabado, adjuntarlo
    if (uriAudio) {
      formData.append("audio", {
        uri: uriAudio,
        type: "audio/m4a",   // 👈 asegúrate que coincide con el formato de expo-av
        name: "nota-voz.m4a"
      });
    }

    // 5. Enviar al backend
    const res = await fetch("https://www.fancyplus.digital/api/users/enviar-emergencia", {
      method: "POST",
      body: formData,
      headers: {
        "Content-Type": "multipart/form-data", 
      },
    });

    // 6. Procesar respuesta (puede no ser JSON válido)
    const text = await res.text();
    console.log("📩 Respuesta del servidor:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      Alert.alert("Error", `El servidor devolvió algo inesperado:\n${text}`);
      return;
    }

    // 7. Mostrar notificación
    if (data.success) {
      Alert.alert("Emergencia", data.message || "Mensaje enviado con éxito");
    } else {
      Alert.alert("Error", data.error || "No se pudo enviar la emergencia");
    }

  } catch (err) {
    console.error("Error al enviar emergencia:", err);
    Alert.alert("Error", `Fallo en la app: ${err.message}`);
  }
};

  return (
    <LinearGradient
      colors={['#9333ea', '#6366f1', '#3b82f6']}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradient}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* NAV SUPERIOR */}
      <BlurView intensity={50} tint="light" style={styles.header}>
        <Image source={require('../assets/logonegro.png')} style={styles.logo} />
        <Text style={styles.headerText}>Información del Médico</Text>
        {/* <TouchableOpacity onPress={handleLogout}>
          <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
        </TouchableOpacity> */}
      </BlurView>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />}
      >
        <View style={styles.container}>
          <TouchableOpacity style={styles.backContainer} onPress={() => navigation.navigate('Contactos Médicos')}>
            <Image source={require('../assets/regresa.png')} style={styles.backArrow} />
            <Text style={styles.backText}>Regresar</Text>
          </TouchableOpacity>

          <Image source={getMedicoImage(id)} style={styles.docImage} />

          <View style={styles.infoContainer}>
            <Text style={styles.label}>Nombre:</Text>
            <Text style={styles.info}>{medico?.nombre || 'Cargando...'}</Text>

            <Text style={styles.label}>Especialidad:</Text>
            <Text style={styles.info}>{medico?.especialidad || 'Cargando...'}</Text>

            <Text style={styles.label}>Teléfono:</Text>
            <Text style={styles.info}>{medico?.telefono || 'Cargando...'}</Text>

            <Text style={styles.label}>Correo:</Text>
            <Text style={styles.info}>{medico?.correo || 'Cargando...'}</Text>

            <Text style={styles.label}>Ubicación:</Text>
            <Text style={styles.info}>{medico?.direccion_clinica || 'Cargando...'}</Text>

            <Text style={styles.label}>Horario:</Text>
            <Text style={styles.info}>Lunes a Viernes, 8:00 a.m. - 6:00 p.m.</Text>

            <Text style={styles.info}>Disponibilidad de Videollamada: Sí</Text>

            <Text style={styles.label}>Notas:</Text>
            <Text style={styles.info}>
              Experto en diagnóstico y tratamiento de enfermedades comunes. Ofrece consultas presenciales y virtuales.
            </Text>
          </View>
        </View>
      </ScrollView>

    {/* NAV INFERIOR */}
    <BlurView intensity={50} tint="light" style={styles.bottomNav}>
      {/* Ícono Casa */}
      <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
        <Image source={require('../assets/casa.png')} style={styles.navIcon} />
      </TouchableOpacity>
    
      {/* Ícono Monitoreo de Postura */}
      <TouchableOpacity onPress={() => navigation.navigate('Monitoreo de Postura')}>
        <Image source={require('../assets/postura.png')} style={styles.navIcon} />
      </TouchableOpacity>
    
      {/* Espacio para el botón de emergencia */}
      <View style={{ width: 70 }} />
    
      {/* Ícono Contactos Médicos */}
      <TouchableOpacity onPress={() => navigation.navigate('Contactos Médicos')}>
        <Image source={require('../assets/doctor.png')} style={styles.navIcon} />
      </TouchableOpacity>
    
      {/* Ícono Agendar Cita Médica */}
      <TouchableOpacity onPress={() => navigation.navigate('Agendar Cita Médica')}>
        <Image source={require('../assets/calendario.png')} style={styles.navIcon} />
      </TouchableOpacity>
    </BlurView>
    
   {/* Botón Emergencia flotante */}
      <TouchableOpacity style={styles.floatingEmergencyButton} onPress={handleEmergency}>
        <Image source={require('../assets/emergencia.png')} style={styles.floatingImage} />
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  header: {
    position: 'absolute', top: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: StatusBar.currentHeight, paddingHorizontal: 20, paddingBottom: 10,
    borderBottomLeftRadius: 10, borderBottomRightRadius: 10,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)', zIndex: 10
  },
  logo: { width: 60, height: 60, resizeMode: 'contain' },
  headerText: { flex: 1, fontSize: 20, fontWeight: 'bold', color: '#000', textAlign: 'center' },
  menuIcon: { width: 30, height: 30, tintColor: '#000' },
  scrollContainer: { paddingBottom: 90, paddingTop: StatusBar.currentHeight + 80 },
  container: { flex: 1, alignItems: 'center' },
  backContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  backArrow: { width: 40, height: 30, marginRight: 6, resizeMode: 'contain'},
  backText: { fontSize: 20, fontWeight: 'bold', color: '#000' },
  docImage: { width: 120, height: 120, borderRadius: 10, marginBottom: 15 },
  infoContainer: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    padding: 15, borderRadius: 10, width: '90%',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)'
  },
  label: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  info: { fontSize: 16, color: '#000', marginBottom: 5 },
 bottomNav: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  paddingHorizontal: 15,
  paddingVertical: 10,
  borderTopLeftRadius: 15,
  borderTopRightRadius: 15,
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,0.4)',
  backgroundColor: 'transparent',
  zIndex: 20,
},

navIcon: {
  width: 30,
  height: 30,
  resizeMode: 'contain',
},

floatingEmergencyButton: {
  position: 'absolute',
  bottom: 15, // solo un poco más alto que el nav
  alignSelf: 'center',
  width: 70,
  height: 70,
  zIndex: 30,
},

floatingImage: {
  width: '100%',
  height: '100%',
  resizeMode: 'contain',
},

  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
