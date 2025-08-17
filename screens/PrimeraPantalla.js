// //screens/PrimeraPantalla.js 
// import React from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Alert } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function PrimeraPantalla() {
//   const navigation = useNavigation();

//   const handleLogout = async () => {
//     try {
//       const stored = await AsyncStorage.getItem('userSession');

//       if (stored) {
//         const user = JSON.parse(stored);

//         await fetch('https://www.fancyplus.digital/api/users/logoutMovil', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ id: user.id }),
//         });
//       }

//       await AsyncStorage.removeItem('userSession');
//       await AsyncStorage.removeItem('token');

//       console.log('✅ Sesión cerrada correctamente');
//       navigation.replace('LoginScreen'); // Asegúrate que este nombre está en tu Stack.Navigator

//     } catch (error) {
//       console.log('❌ Error cerrando sesión:', error.message);
//       Alert.alert('Error', 'Hubo un problema al cerrar sesión');
//     }
//   };

//   return (
//     <View style={styles.screen}>
//       <View style={styles.header}>
//         <View style={styles.headerContent}>
//           <Image source={require('../assets/logonegro.png')} style={styles.logo} />
//           <Text style={styles.headerText}>¡BIENVENIDO!</Text>
//         </View>
//         <View style={{ width: 30 }} />
//         <TouchableOpacity onPress={handleLogout}>
//           <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
//         </TouchableOpacity>
//       </View>

//       <ScrollView contentContainerStyle={styles.container}>
//         {[
//           { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
//           { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
//           { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
//           { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
//           { title: 'Agendar cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
//         ].map((section, index) => (
//           <View style={styles.section} key={index}>
//             <Image source={section.icon} style={styles.icon} />
//             <Text style={styles.sectionTitle}>{section.title}</Text>
//             <TouchableOpacity onPress={() => navigation.navigate(section.screen)}>
//               <Image source={require('../assets/flecha.png')} style={styles.arrow} />
//             </TouchableOpacity>
//           </View>
//         ))}

//         <TouchableOpacity style={styles.emergencyButton} onPress={() => alert('Emergencia activada')}>
//           <Text style={styles.emergencyText}>🚨 EMERGENCIA</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: {
//     flex: 1,
//     backgroundColor: '#a2c3db',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: 'rgba(255, 255, 255, 0.3)',
//     borderRadius: 10,
//     paddingVertical: 1,
//     paddingHorizontal: 25,
//   },
//   menuIcon: {
//     width: 30,
//     height: 30,
//     tintColor: '#000',
//   },
//   headerContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   logo: {
//     width: 70,
//     height: 100,
//     resizeMode: 'contain',
//     marginRight: 15,
//   },
//   headerText: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   container: {
//     flexGrow: 1,
//     alignItems: 'center',
//     padding: 20,
//   },
//   emergencyButton: {
//     backgroundColor: '#FF0000',
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 20,
//   },
//   emergencyText: {
//     fontSize: 18,
//     color: '#FFF',
//     fontWeight: 'bold',
//   },
//   section: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255, 255, 255, 0.3)',
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 15,
//     width: '90%',
//   },
//   icon: {
//     width: 50,
//     height: 50,
//     marginRight: 15,
//   },
//   sectionTitle: {
//     flex: 1,
//     fontSize: 18,
//     color: '#000',
//     textAlign: 'center',
//   },
//   arrow: {
//     width: 30,
//     height: 30,
//   },
// });

// screens/PrimeraPantalla.js
// import React, { useCallback, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Image,
//   ScrollView,
//   Alert,
//   BackHandler
// } from 'react-native';
// import { useNavigation, useFocusEffect } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function PrimeraPantalla() {
//   const navigation = useNavigation();

//   // Verifica si hay sesión activa al entrar
//   useEffect(() => {
//     const checkSession = async () => {
//       const token = await AsyncStorage.getItem('token');
//       if (!token) {
//         navigation.replace('LoginScreen');
//       }
//     };
//     checkSession();
//   }, []);

//   const handleLogout = async () => {
//     try {
//       const stored = await AsyncStorage.getItem('userSession');

//       if (stored) {
//         const user = JSON.parse(stored);

//         await fetch('https://www.fancyplus.digital/api/users/logoutMovil', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ id: user.id }),
//         });
//       }

//       await AsyncStorage.removeItem('userSession');
//       await AsyncStorage.removeItem('token');

//       console.log('✅ Sesión cerrada correctamente');
//       navigation.replace('LoginScreen');
//     } catch (error) {
//       console.log('❌ Error cerrando sesión:', error.message);
//       Alert.alert('Error', 'Hubo un problema al cerrar sesión');
//     }
//   };

//   return (
//     <View style={styles.screen}>
//       <View style={styles.header}>
//         <View style={styles.headerContent}>
//           <Image source={require('../assets/logonegro.png')} style={styles.logo} />
//           <Text style={styles.headerText}>¡BIENVENIDO!</Text>
//         </View>
//         <View style={{ width: 30 }} />
//         <TouchableOpacity onPress={handleLogout}>
//           <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
//         </TouchableOpacity>
//       </View>

//       <ScrollView contentContainerStyle={styles.container}>
//         {[
//           { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
//           { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
//           { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
//           { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
//           { title: 'Agendar cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
//         ].map((section, index) => (
//           <View style={styles.section} key={index}>
//             <Image source={section.icon} style={styles.icon} />
//             <Text style={styles.sectionTitle}>{section.title}</Text>
//             <TouchableOpacity onPress={() => navigation.navigate(section.screen)}>
//               <Image source={require('../assets/flecha.png')} style={styles.arrow} />
//             </TouchableOpacity>
//           </View>
//         ))}

//         <TouchableOpacity style={styles.emergencyButton} onPress={() => alert('Emergencia activada')}>
//           <Text style={styles.emergencyText}>🚨 EMERGENCIA</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: {
//     flex: 1,
//     backgroundColor: '#a2c3db',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: 'rgba(255, 255, 255, 0.3)',
//     borderRadius: 10,
//     paddingVertical: 1,
//     paddingHorizontal: 25,
//   },
//   menuIcon: {
//     width: 30,
//     height: 30,
//     tintColor: '#000',
//   },
//   headerContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   logo: {
//     width: 70,
//     height: 100,
//     resizeMode: 'contain',
//     marginRight: 15,
//   },
//   headerText: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   container: {
//     flexGrow: 1,
//     alignItems: 'center',
//     padding: 20,
//   },
//   emergencyButton: {
//     backgroundColor: '#FF0000',
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 20,
//   },
//   emergencyText: {
//     fontSize: 18,
//     color: '#FFF',
//     fontWeight: 'bold',
//   },
//   section: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255, 255, 255, 0.3)',
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 15,
//     width: '90%',
//   },
//   icon: {
//     width: 50,
//     height: 50,
//     marginRight: 15,
//   },
//   sectionTitle: {
//     flex: 1,
//     fontSize: 18,
//     color: '#000',
//     textAlign: 'center',
//   },
//   arrow: {
//     width: 30,
//     height: 30,
//   },
// });

















// screens/PrimeraPantalla.js
// import React from 'react';
// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   Pressable,
//   StatusBar,
//   TouchableOpacity,
//   Alert,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const PrimeraPantalla = () => {
//   const navigation = useNavigation();

//   const handleLogout = async () => {
//     try {
//       const stored = await AsyncStorage.getItem('userSession');

//       if (stored) {
//         const user = JSON.parse(stored);

//         await fetch('https://www.fancyplus.digital/api/users/logoutMovil', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ id: user.id }),
//         });
//       }

//       await AsyncStorage.removeItem('userSession');
//       await AsyncStorage.removeItem('token');

//       console.log('✅ Sesión cerrada correctamente');
//       navigation.replace('LoginScreen');

//     } catch (error) {
//       console.log('❌ Error cerrando sesión:', error.message);
//       Alert.alert('Error', 'Hubo un problema al cerrar sesión');
//     }
//   };

//   const sections = [
//     {
//       title: 'Ritmos Cardiacos',
//       screen: 'Ritmos Cardiacos',
//       icon: require('../assets/cardiaco.png'),
//     },
//     {
//       title: 'Signos Vitales',
//       screen: 'Signos Vitales',
//       icon: require('../assets/vitales.png'),
//     },
//     {
//       title: 'Monitoreo de Postura',
//       screen: 'Monitoreo de Postura',
//       icon: require('../assets/postura.png'),
//     },
//     {
//       title: 'Contactos Médicos',
//       screen: 'Contactos Médicos',
//       icon: require('../assets/doctor.png'),
//     },
//     {
//       title: 'Agendar Cita Médica',
//       screen: 'Agendar Cita Médica',
//       icon: require('../assets/calendario.png'),
//     },
//   ];

//   const handleEmergency = () => {
//     navigation.navigate('Emergencia');
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
//       <View style={styles.header}>
//         <Image source={require('../assets/logonegro.png')} style={styles.logo} />
//         <Text style={styles.title}>¡BIENVENIDO!</Text>
//         <TouchableOpacity onPress={handleLogout}>
//           <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
//         </TouchableOpacity>
//       </View>

//       <View style={styles.body}>
//         {sections.map((section, index) => (
//           <Pressable
//             key={index}
//             onPress={() => navigation.navigate(section.screen)}
//             style={({ pressed }) => [
//               styles.section,
//               pressed ? { backgroundColor: '#3b82f6' } : null,
//             ]}
//           >
//             <Image source={section.icon} style={styles.icon} />
//             <Text style={styles.sectionTitle}>{section.title}</Text>
//             <Image source={require('../assets/flecha.png')} style={styles.arrow} />
//           </Pressable>
//         ))}

//         <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergency}>
//           <Text style={styles.emergencyText}>🚨 EMERGENCIA</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default PrimeraPantalla;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1877f2',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingTop: StatusBar.currentHeight,
//     paddingHorizontal: 20,
//     backgroundColor: '#d3e4f0',
//     paddingBottom: 10,
//     borderBottomLeftRadius: 10,
//     borderBottomRightRadius: 10,
//   },
//   logo: {
//     width: 60,
//     height: 60,
//     resizeMode: 'contain',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     fontFamily: 'monospace',
//   },
//   menuIcon: {
//     width: 30,
//     height: 30,
//     tintColor: '#000',
//   },
//   logoutIcon: {
//     width: 30,
//     height: 30,
//     resizeMode: 'contain',
//   },
//   body: {
//     flex: 1,
//     paddingHorizontal: 20,
//     marginTop: 20,
//   },
//   section: {
//     backgroundColor: '#d3e4f0',
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 15,
//     borderRadius: 15,
//     marginBottom: 15,
//   },
//   icon: {
//     width: 50,
//     height: 50,
//     resizeMode: 'contain',
//     marginRight: 15,
//   },
//   sectionTitle: {
//     flex: 1,
//     fontSize: 18,
//     fontFamily: 'monospace',
//   },
//   arrow: {
//     width: 25,
//     height: 25,
//     resizeMode: 'contain',
//   },
//   emergencyButton: {
//     backgroundColor: 'red',
//     paddingVertical: 12,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginTop: 30,
//   },
//   emergencyText: {
//     color: 'white',
//     fontSize: 18,
//     fontFamily: 'monospace',
//   },
// });











import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  StatusBar,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import Microfono from './Microfono';

const PrimeraPantalla = () => {
  const navigation = useNavigation();
  const [blurIntensity, setBlurIntensity] = useState(50);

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
      Alert.alert('Error', 'Hubo un problema al cerrar sesión');
    }
  };

  const sections = [
    { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
    { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
    { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
    { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
    { title: 'Agendar Cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
  ];

  // Para mostrar nombre usuario bajo "¡BIENVENIDO!"
  const [userName, setUserName] = useState('');

  React.useEffect(() => {
    AsyncStorage.getItem('userSession').then(stored => {
      if (stored) {
        const user = JSON.parse(stored);
        setUserName(user.nombre || '');
      }
    });
  }, []);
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


//   const handleEmergency = async () => {
//   try {
//     const { status } = await Location.requestForegroundPermissionsAsync();
//     if (status !== 'granted') {
//       Alert.alert('Permiso denegado', 'No se pudo acceder a la ubicación.');
//       return;
//     }

//     const location = await Location.getCurrentPositionAsync({});
//     const { latitude, longitude } = location.coords;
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
//       body: JSON.stringify({ iduser: usuario.iduser, lat: latitude, lng: longitude }), // aunque el backend no use iduser, lo enviamos para mantener consistencia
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

  return (
    < SafeAreaView style={{ flex: 1 }}>
    <LinearGradient
      colors={['#9333ea', '#6366f1', '#3b82f6']}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Header fijo sin sombra */}
      <BlurView intensity={blurIntensity} tint="light" style={[styles.header, styles.cardStyle]}>
        <Image source={require('../assets/logonegro.png')} style={styles.logo} />
        <View style={styles.headerTextContainer}>
          <Text style={styles.title}>¡Bienvenido {userName}!</Text>
        </View>
        {/* <TouchableOpacity onPress={handleLogout}>
          <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
        </TouchableOpacity> */}
        <TouchableOpacity onPress={() => navigation.navigate('Perfil')}>
      <Image source={require('../assets/usuario.png')} style={styles.navIcon} />
    </TouchableOpacity>
      </BlurView>

      {/* Contenido con scroll */}
      <ScrollView
        contentContainerStyle={styles.body}
        onScroll={(e) => {
          const y = e.nativeEvent.contentOffset.y;
          setBlurIntensity(Math.min(90, 50 + y / 5));
        }}
        scrollEventThrottle={16}
      >
        {sections.map((section, index) => (
          <Pressable
            key={index}
            onPress={() => navigation.navigate(section.screen)}
            style={({ pressed }) => [
              styles.sectionWrapper,
              pressed ? { opacity: 0.8 } : null,
            ]}
          >
            <BlurView intensity={40} tint="light" style={[styles.section, styles.cardStyle]}>
              <Image source={section.icon} style={styles.icon} />
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Image source={require('../assets/flecha.png')} style={styles.arrow} />
            </BlurView>
          </Pressable>
        ))}
        <Microfono onSend={(uriAudio) => handleEmergency(uriAudio)} />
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
    </SafeAreaView>
  );
};

export default PrimeraPantalla;

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    overflow: 'hidden',
    zIndex: 10,
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'center',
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
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    color: '#000',
    textAlign: 'left',
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    color: '#000',
    textAlign: 'left',
    marginTop: 2,
  },
  logo: { width: 60, height: 60, resizeMode: 'contain' },
  menuIcon: { width: 30, height: 30, tintColor: '#000' },
  body: {
    paddingTop: 100,
    paddingHorizontal: 20,
    paddingBottom: 90, // espacio para nav inferior
  },
  sectionWrapper: { borderRadius: 15, marginBottom: 15, overflow: 'hidden' },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  cardStyle: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  icon: { width: 50, height: 50, resizeMode: 'contain', marginRight: 15 },
  sectionTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: 'monospace',
    color: '#000',
  },
  arrow: { width: 25, height: 25, resizeMode: 'contain', tintColor: '#000' },
  emergencyButton: {
    backgroundColor: 'red',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  emergencyText: {
    color: 'white',
    fontSize: 18,
    fontFamily: 'monospace',
  },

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
});
