// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ScrollView,
//   ActivityIndicator,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function PerfilScreen() {
//   const [perfil, setPerfil] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Función para obtener token y userId guardados
// const fetchPerfil = async () => {
//   try {
//     const token = await AsyncStorage.getItem('token');
//     if (!token) {
//       console.log('No hay token almacenado');
//       setLoading(false);
//       return;
//     }

//     const response = await fetch('https://www.fancyplus.digital/api/users/perfil', {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     console.log('Status de respuesta:', response.status);

//     if (!response.ok) {
//       console.log('Error en la respuesta:', response.status);
//       setLoading(false);
//       return;
//     }

//     const data = await response.json();
//     console.log('Datos recibidos:', data);
//     setPerfil(data);
//     setLoading(false);
//   } catch (error) {
//     console.error('Error en fetchPerfil:', error);
//     setLoading(false);
//   }
// };

//   useEffect(() => {
//     fetchPerfil();
//   }, []);

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="#3b82f6" />
//       </View>
//     );
//   }

//   if (!perfil) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.errorText}>No se pudo cargar el perfil</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>Mi Perfil</Text>

//       <View style={styles.iconContainer}>
//         <Image
//           source={require('../assets/usericon.png')}
//           style={styles.personIcon}
//         />
//       </View>

//       <Text style={styles.name}>{perfil.name} {perfil.apellidos}</Text>
//       <Text style={styles.email}>{perfil.email}</Text>

//       <View style={styles.separator} />

//       <Text style={styles.sectionTitle}>Datos Personales</Text>

//       <View style={styles.dataRow}>
//         <Text style={styles.label}>Edad:</Text>
//         <Text style={styles.value}>{perfil.edad ?? 'N/A'}</Text>
//       </View>

//       <View style={styles.dataRow}>
//         <Text style={styles.label}>Teléfono:</Text>
//         <Text style={styles.value}>{perfil.telefono ?? 'N/A'}</Text>
//       </View>

//       <View style={styles.dataRow}>
//         <Text style={styles.label}>Código Postal:</Text>
//         <Text style={styles.value}>{perfil.cp ?? 'N/A'}</Text>
//       </View>

//       <View style={styles.dataRow}>
//         <Text style={styles.label}>Municipio:</Text>
//         <Text style={styles.value}>{perfil.municipio ?? 'N/A'}</Text>
//       </View>

//       <View style={styles.dataRow}>
//         <Text style={styles.label}>Estado:</Text>
//         <Text style={styles.value}>{perfil.estado ?? 'N/A'}</Text>
//       </View>

//       <View style={styles.dataRow}>
//         <Text style={styles.label}>País:</Text>
//         <Text style={styles.value}>{perfil.pais ?? 'N/A'}</Text>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     paddingTop: 40,
//     backgroundColor: '#fff',
//     flexGrow: 1,
//     alignItems: 'center',
//   },
//   center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   header: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     fontFamily: 'monospace',
//     marginBottom: 25,
//     alignSelf: 'flex-start',
//   },
//   iconContainer: {
//     backgroundColor: '#e0e0e0',
//     borderRadius: 80,
//     padding: 20,
//     marginBottom: 15,
//   },
//   personIcon: {
//     width: 100,
//     height: 100,
//     tintColor: '#3b82f6',
//   },
//   name: {
//     fontSize: 22,
//     fontWeight: '600',
//     fontFamily: 'monospace',
//     color: '#333',
//     marginBottom: 5,
//     alignSelf: 'center',
//   },
//   email: {
//     fontSize: 16,
//     fontFamily: 'monospace',
//     color: '#666',
//     marginBottom: 25,
//     alignSelf: 'center',
//   },
//   separator: {
//     borderBottomColor: '#ddd',
//     borderBottomWidth: 1,
//     alignSelf: 'stretch',
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: '700',
//     fontFamily: 'monospace',
//     marginBottom: 15,
//     alignSelf: 'flex-start',
//   },
//   dataRow: {
//     flexDirection: 'row',
//     width: '100%',
//     marginBottom: 12,
//   },
//   label: {
//     flex: 1,
//     fontWeight: '600',
//     fontFamily: 'monospace',
//     color: '#555',
//   },
//   value: {
//     flex: 1,
//     fontFamily: 'monospace',
//     color: '#000',
//   },
//   errorText: {
//     fontSize: 18,
//     color: 'red',
//   },
// });





































// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ScrollView,
//   ActivityIndicator,
//   StatusBar,
//   TouchableOpacity,
//   Alert,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { LinearGradient } from 'expo-linear-gradient';
// import { BlurView } from 'expo-blur';
// import { useNavigation } from '@react-navigation/native';
// import { Linking } from 'react-native'; 
// import { Ionicons } from '@expo/vector-icons';
// import { CommonActions } from '@react-navigation/native';
// import { useIsFocused } from '@react-navigation/native';

// export default function PerfilScreen() {
//   const [user, setUser] = useState(null);
//   const [perfil, setPerfil] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigation = useNavigation();
//   const [isPremium, setIsPremium] = useState(false);
//   const [iduser, setIduser] = useState(null);
// const isFocused = useIsFocused(); // detecta si esta pantalla está activa

//   // Sección para navegación inferior (igual que PrimeraPantalla)
//   const sections = [
//     { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
//     { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
//     { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
//     { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
//     { title: 'Agendar Cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
//   ];

//   const fetchPerfil = async () => {
//     try {
//       const token = await AsyncStorage.getItem('token');
//       if (!token) {
//         setLoading(false);
//         return;
//       }

//       const response = await fetch('https://www.fancyplus.digital/api/users/perfil', {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (!response.ok) {
//         setLoading(false);
//         return;
//       }

//       const data = await response.json();
//       setPerfil(data);
//       if (data.iduser) {
//          setIduser(data.iduser);
//       }else if (data.id) {
//         setIduser(data.id);
//       }
     
//       setLoading(false);
//     } catch (error) {
//       console.error('Error en fetchPerfil:', error);
//       setLoading(false);
//     }
//   };

// useEffect(() => {
//   const fetchData = async () => {
//     try {
//       const session = await AsyncStorage.getItem('userSession');
//       if (session) {
//         const parsed = JSON.parse(session);
//         setUser(parsed);
//              // Guardar el id del usuario en el estado
//         if (parsed.iduser) {
//           setIduser(parsed.iduser);
//         } else if (parsed.id) { // por si viene con otro nombre
//           setIduser(parsed.id);
//         }

//         const type = String(parsed.account_type || parsed.accountType || '')
//           .trim()
//           .toLowerCase();
//         setIsPremium(type === 'premium');
//       }

//       await fetchPerfil();
//     } catch (err) {
//       console.log('Error cargando datos:', err);
//     }
//   };

//   fetchData();
// }, []);
// //         setIduser(parsed.iduser || parsed.id);
// //         const type = String(parsed.account_type || parsed.accountType || '')
// //           .trim()
// //           .toLowerCase();
// //         setIsPremium(type === 'premium');
// //       }

// //       await fetchPerfil();
// //     } catch (err) {
// //       console.log('Error cargando datos:', err);
// //     }
// //   };

// //   fetchData();
// // }, []);

//   const handleLogout = async () => {
//   try {
//     const stored = await AsyncStorage.getItem('userSession');
//     if (stored) {
//       const user = JSON.parse(stored);
//       await fetch('https://www.fancyplus.digital/api/users/logoutMovil', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ id: user.id }),
//       });
//     }
//     await AsyncStorage.removeItem('userSession');
//     await AsyncStorage.removeItem('token');

//     // 🔹 Esto reinicia el stack de navegación
//     navigation.dispatch(
//       CommonActions.reset({
//         index: 0,
//         routes: [{ name: 'LoginScreen' }],
//       })
//     );
//   } catch (error) {
//     Alert.alert('Error', 'Hubo un problema al cerrar sesión');
//   }
// };

// // Botón Premium
// const handlePremium = () => {
//   console.log('IDUSER:', iduser);
//   if (iduser) {
//     navigation.navigate('PaypalScreen', { iduser });
//   } else {
//     Alert.alert('Error', 'No se pudo obtener el ID de usuario');
//   }
// };



//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="#3b82f6" />
//       </View>
//     );
//   }

//   if (!perfil) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.errorText}>No se pudo cargar el perfil</Text>
//       </View>
//     );
//   }
//    const handleEmergency = () => {
//     navigation.navigate('Emergencia');
//   };
// // Dentro de tu PerfilScreen.js

// // const handlePremium = () => {
// //   if (isPremium) {
// //     Alert.alert('Ya eres cliente premium');
// //     return;
// //   }

// //   if (iduser) {
// //     navigation.navigate('Paypal', { iduser });
// //   } else {
// //     Alert.alert('Error', 'No se pudo obtener tu ID de usuario');
// //   }
// // };



//   return (
//     <LinearGradient
//       colors={['#9333ea', '#6366f1', '#3b82f6']}
//       start={{ x: 0, y: 1 }}
//       end={{ x: 1, y: 0 }}
//       style={styles.gradient}
//     >
//       <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

//       {/* Header superior */}
//       <BlurView intensity={50} tint="light" style={styles.header}>
//         <Image source={require('../assets/logonegro.png')} style={styles.logo} />
//         <Text style={styles.headerText}>Mi Perfil</Text>
//         <TouchableOpacity onPress={handleLogout}>
//           <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
//         </TouchableOpacity>
//       </BlurView>

//       <ScrollView contentContainerStyle={styles.container}>
//         <View style={styles.iconContainer}>
//           <Image source={require('../assets/usericon.png')} style={styles.personIcon} />
//         </View>

//         <Text style={styles.name}>{perfil.name} {perfil.apellidos}</Text>
//         <Text style={styles.email}>{perfil.email}</Text>

//         <BlurView intensity={40} tint="light" style={styles.separator} />

//        <Text style={styles.sectionTitle}>Datos Personales</Text>

// <View style={styles.cardContainer}>
//   {[
//     ['Edad', perfil.edad],
//     ['Teléfono', perfil.telefono],
//     ['Código Postal', perfil.cp],
//     ['Municipio', perfil.municipio],
//     ['Estado', perfil.estado],
//     ['País', perfil.pais],
//   ].map(([label, value]) => (
//     <View key={label} style={styles.card}>
//       <Text style={styles.cardLabel}>{label}</Text>
//       <Text style={styles.cardValue}>{value ?? 'N/A'}</Text>
//     </View>
//   ))}
// </View>
// {/* 🔹 Apartado Premium / Free */}
// {isPremium ? (
// <View style={styles.premiumBox}>
//   <Image
//     source={require('../assets/crown.png')} // ruta a tu imagen
//     style={{ width: 45, height: 45, marginRight: 10 }}
//     resizeMode="contain"
//   />
//   <Text style={{ fontWeight: 'bold', color: '#9b4503ff' }}>CLIENTE PREMIUM</Text>
// </View>

// ) : (
//   // <TouchableOpacity
//   //   style={styles.upgradeButton}
//   //   onPress={() => Linking.openURL('https://www.fancyplus.digital/login')}
//   // >
//   //   <Text style={styles.upgradeText}>CONVIÉRTETE EN PREMIUM</Text>
//   //   <Image
//   //   source={require('../assets/free.png')} // 👈 cambia la ruta a donde tengas la imagen
//   //   style={{ width: 50, height: 50, marginLeft: 8 }}
//   //   resizeMode="contain"
//   // />
//   // </TouchableOpacity>
//   <TouchableOpacity
//     style={styles.upgradeButton}
//     onPress={handlePremium} // 🔹 Ahora usa tu función que navega a PaypalScreen
//   >
//     <Text style={styles.upgradeText}>CONVIÉRTETE EN PREMIUM</Text>
//     <Image source={require('../assets/free.png')} style={{ width: 50, height: 50, marginLeft: 8 }} resizeMode="contain" />
//   </TouchableOpacity>
// )}

//       </ScrollView>

//  {/* NAV INFERIOR */}
// <BlurView intensity={50} tint="light" style={styles.bottomNav}>
//   {/* Ícono Casa */}
//   <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//     <Image source={require('../assets/casa.png')} style={styles.navIcon} />
//   </TouchableOpacity>

//   {/* Ícono Monitoreo de Postura */}
//   <TouchableOpacity onPress={() => navigation.navigate('Monitoreo de Postura')}>
//     <Image source={require('../assets/postura.png')} style={styles.navIcon} />
//   </TouchableOpacity>

//   {/* Espacio para el botón de emergencia */}
//   <View style={{ width: 70 }} />

//   {/* Ícono Contactos Médicos */}
//   <TouchableOpacity onPress={() => navigation.navigate('Contactos Médicos')}>
//     <Image source={require('../assets/doctor.png')} style={styles.navIcon} />
//   </TouchableOpacity>

//   {/* Ícono Agendar Cita Médica */}
//   <TouchableOpacity onPress={() => navigation.navigate('Agendar Cita Médica')}>
//     <Image source={require('../assets/calendario.png')} style={styles.navIcon} />
//   </TouchableOpacity>
// </BlurView>

// {/* Botón de Emergencia flotante */}
// <TouchableOpacity
//   style={styles.floatingEmergencyButton}
//   onPress={handleEmergency}
// >
//   <Image source={require('../assets/emergencia.png')} style={styles.floatingImage} />
// </TouchableOpacity>

//     </LinearGradient>
//   );
// }


































// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ScrollView,
//   ActivityIndicator,
//   StatusBar,
//   TouchableOpacity,
//   Alert,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { LinearGradient } from 'expo-linear-gradient';
// import { BlurView } from 'expo-blur';
// import { useNavigation } from '@react-navigation/native';
// import { Linking } from 'react-native'; 
// import { Ionicons } from '@expo/vector-icons';
// import { CommonActions } from '@react-navigation/native';

// export default function PerfilScreen() {
//   const [user, setUser] = useState(null);
//   const [perfil, setPerfil] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigation = useNavigation();
//   const [isPremium, setIsPremium] = useState(false);

//   // Sección para navegación inferior (igual que PrimeraPantalla)
//   const sections = [
//     { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
//     { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
//     { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
//     { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
//     { title: 'Agendar Cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
//   ];

//   const fetchPerfil = async () => {
//     try {
//       const token = await AsyncStorage.getItem('token');
//       if (!token) {
//         setLoading(false);
//         return;
//       }

//       const response = await fetch('https://www.fancyplus.digital/api/users/perfil', {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (!response.ok) {
//         setLoading(false);
//         return;
//       }

//       const data = await response.json();
//       setPerfil(data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error en fetchPerfil:', error);
//       setLoading(false);
//     }
//   };

// useEffect(() => {
//   const fetchData = async () => {
//     try {
//       const session = await AsyncStorage.getItem('userSession');
//       if (session) {
//         const parsed = JSON.parse(session);
//         setUser(parsed);

//         const type = String(parsed.account_type || parsed.accountType || '')
//           .trim()
//           .toLowerCase();
//         setIsPremium(type === 'premium');
//       }

//       await fetchPerfil();
//     } catch (err) {
//       console.log('Error cargando datos:', err);
//     }
//   };

//   fetchData();
// }, []);

//   const handleLogout = async () => {
//   try {
//     const stored = await AsyncStorage.getItem('userSession');
//     if (stored) {
//       const user = JSON.parse(stored);
//       await fetch('https://www.fancyplus.digital/api/users/logoutMovil', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ id: user.id }),
//       });
//     }
//     await AsyncStorage.removeItem('userSession');
//     await AsyncStorage.removeItem('token');

//     // 🔹 Esto reinicia el stack de navegación
//     navigation.dispatch(
//       CommonActions.reset({
//         index: 0,
//         routes: [{ name: 'LoginScreen' }],
//       })
//     );
//   } catch (error) {
//     Alert.alert('Error', 'Hubo un problema al cerrar sesión');
//   }
// };

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="#3b82f6" />
//       </View>
//     );
//   }

//   if (!perfil) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.errorText}>No se pudo cargar el perfil</Text>
//       </View>
//     );
//   }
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

//   return (
//     <LinearGradient
//       colors={['#9333ea', '#6366f1', '#3b82f6']}
//       start={{ x: 0, y: 1 }}
//       end={{ x: 1, y: 0 }}
//       style={styles.gradient}
//     >
//       <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

//       {/* Header superior */}
//       <BlurView intensity={50} tint="light" style={styles.header}>
//         <Image source={require('../assets/logonegro.png')} style={styles.logo} />
//         <Text style={styles.headerText}>Mi Perfil</Text>
//         <TouchableOpacity onPress={handleLogout}>
//           <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
//         </TouchableOpacity>
//       </BlurView>

//       <ScrollView contentContainerStyle={styles.container}>
//         <View style={styles.iconContainer}>
//           <Image source={require('../assets/usericon.png')} style={styles.personIcon} />
//         </View>

//         <Text style={styles.name}>{perfil.name} {perfil.apellidos}</Text>
//         <Text style={styles.email}>{perfil.email}</Text>

//         <BlurView intensity={40} tint="light" style={styles.separator} />

//        <Text style={styles.sectionTitle}>Datos Personales</Text>

// <View style={styles.cardContainer}>
//   {[
//     ['Edad', perfil.edad],
//     ['Teléfono', perfil.telefono],
//     ['Código Postal', perfil.cp],
//     ['Municipio', perfil.municipio],
//     ['Estado', perfil.estado],
//     ['País', perfil.pais],
//   ].map(([label, value]) => (
//     <View key={label} style={styles.card}>
//       <Text style={styles.cardLabel}>{label}</Text>
//       <Text style={styles.cardValue}>{value ?? 'N/A'}</Text>
//     </View>
//   ))}
// </View>
// {/* 🔹 Apartado Premium / Free */}
// {isPremium ? (
// <View style={styles.premiumBox}>
//   <Image
//     source={require('../assets/crown.png')} // ruta a tu imagen
//     style={{ width: 45, height: 45, marginRight: 10 }}
//     resizeMode="contain"
//   />
//   <Text style={{ fontWeight: 'bold', color: '#9b4503ff' }}>CLIENTE PREMIUM</Text>
// </View>

// ) : (
//   <TouchableOpacity
//     style={styles.upgradeButton}
//     onPress={() => Linking.openURL('https://www.fancyplus.digital/login')}
//   >
//     <Text style={styles.upgradeText}>CONVIÉRTETE EN PREMIUM</Text>
//     <Image
//     source={require('../assets/free.png')} // 👈 cambia la ruta a donde tengas la imagen
//     style={{ width: 50, height: 50, marginLeft: 8 }}
//     resizeMode="contain"
//   />
//   </TouchableOpacity>
// )}


//       </ScrollView>

//  {/* NAV INFERIOR */}
// <BlurView intensity={50} tint="light" style={styles.bottomNav}>
//   {/* Ícono Casa */}
//   <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//     <Image source={require('../assets/casa.png')} style={styles.navIcon} />
//   </TouchableOpacity>

//   {/* Ícono Monitoreo de Postura */}
//   <TouchableOpacity onPress={() => navigation.navigate('Monitoreo de Postura')}>
//     <Image source={require('../assets/postura.png')} style={styles.navIcon} />
//   </TouchableOpacity>

//   {/* Espacio para el botón de emergencia */}
//   <View style={{ width: 70 }} />

//   {/* Ícono Contactos Médicos */}
//   <TouchableOpacity onPress={() => navigation.navigate('Contactos Médicos')}>
//     <Image source={require('../assets/doctor.png')} style={styles.navIcon} />
//   </TouchableOpacity>

//   {/* Ícono Agendar Cita Médica */}
//   <TouchableOpacity onPress={() => navigation.navigate('Agendar Cita Médica')}>
//     <Image source={require('../assets/calendario.png')} style={styles.navIcon} />
//   </TouchableOpacity>
// </BlurView>

// {/* Botón de Emergencia flotante */}
// <TouchableOpacity
//   style={styles.floatingEmergencyButton}
//   onPress={handleEmergency}
// >
//   <Image source={require('../assets/emergencia.png')} style={styles.floatingImage} />
// </TouchableOpacity>

//     </LinearGradient>
//   );
// }
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useNavigation } from '@react-navigation/native';
import { Linking } from 'react-native'; 
import { CommonActions } from '@react-navigation/native';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';

export default function PerfilScreen() {
  const [user, setUser] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  const [isPremium, setIsPremium] = useState(false);

  const fetchPerfil = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }
      const response = await fetch('https://www.fancyplus.digital/api/users/perfil', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        setLoading(false);
        return;
      }
      const data = await response.json();
      setPerfil(data);
      setLoading(false);
    } catch (error) {
      console.error('Error en fetchPerfil:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const session = await AsyncStorage.getItem('userSession');
        if (session) {
          const parsed = JSON.parse(session);
          setUser(parsed);
          const type = String(parsed.account_type || parsed.accountType || '')
            .trim()
            .toLowerCase();
          setIsPremium(type === 'premium');
        }
        await fetchPerfil();
      } catch (err) {
        console.log('Error cargando datos:', err);
      }
    };
    fetchData();
  }, []);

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
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'LoginScreen' }],
        })
      );
    } catch (error) {
      Alert.alert('Error', 'Hubo un problema al cerrar sesión');
    }
  };

// const handleEmergency = async () => {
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


  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  if (!perfil) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>No se pudo cargar el perfil</Text>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={['#9333ea', '#6366f1', '#3b82f6']}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradient}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <BlurView intensity={50} tint="light" style={styles.header}>
        <Image source={require('../assets/logonegro.png')} style={styles.logo} />
        <Text style={styles.headerText}>Mi Perfil</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
        </TouchableOpacity>
      </BlurView>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.iconContainer}>
          <Image source={require('../assets/usericon.png')} style={styles.personIcon} />
        </View>
        <Text style={styles.name}>{perfil.name} {perfil.apellidos}</Text>
        <Text style={styles.email}>{perfil.email}</Text>

        <BlurView intensity={40} tint="light" style={styles.separator} />
        <Text style={styles.sectionTitle}>Datos Personales</Text>

        <View style={styles.cardContainer}>
          {[
            ['Edad', perfil.edad],
            ['Teléfono', perfil.telefono],
            ['Código Postal', perfil.cp],
            ['Municipio', perfil.municipio],
            ['Estado', perfil.estado],
            ['País', perfil.pais],
          ].map(([label, value]) => (
            <View key={label} style={styles.card}>
              <Text style={styles.cardLabel}>{label}</Text>
              <Text style={styles.cardValue}>{value ?? 'N/A'}</Text>
            </View>
          ))}
        </View>

        {isPremium ? (
          <View style={styles.premiumBox}>
            <Image
              source={require('../assets/crown.png')}
              style={{ width: 45, height: 45, marginRight: 10 }}
              resizeMode="contain"
            />
            <Text style={{ fontWeight: 'bold', color: '#9b4503ff' }}>CLIENTE PREMIUM</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.upgradeButton}
            onPress={() => Linking.openURL('https://www.fancyplus.digital/login')}
          >
            <Text style={styles.upgradeText}>CONVIÉRTETE EN PREMIUM</Text>
            <Image
              source={require('../assets/free.png')}
              style={{ width: 50, height: 50, marginLeft: 8 }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </ScrollView>

      <BlurView intensity={50} tint="light" style={styles.bottomNav}>
        <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
          <Image source={require('../assets/casa.png')} style={styles.navIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Monitoreo de Postura')}>
          <Image source={require('../assets/postura.png')} style={styles.navIcon} />
        </TouchableOpacity>
        <View style={{ width: 70 }} />
        <TouchableOpacity onPress={() => navigation.navigate('Contactos Médicos')}>
          <Image source={require('../assets/doctor.png')} style={styles.navIcon} />
        </TouchableOpacity>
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
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: StatusBar.currentHeight,
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    overflow: 'hidden',
    zIndex: 10,
  },
  logo: { width: 60, height: 60, resizeMode: 'contain' },
  headerText: {
    flex: 1,
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    color: '#000',
    textAlign: 'center',
  },
  menuIcon: { width: 30, height: 30, tintColor: '#000' },

  container: {
    paddingHorizontal: 20,
    paddingBottom: 90, // espacio para nav inferior
    paddingTop: StatusBar.currentHeight + 80,
    flexGrow: 1,
    alignItems: 'center',
  },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  iconContainer: {
    backgroundColor: '#e0e0e0',
    borderRadius: 100,
    // padding: 10,
    marginBottom: 15,
  },
  personIcon: {
    width: 120,
    height: 120,
  },
  name: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily: 'monospace',
    color: '#000',
    marginBottom: 5,
    alignSelf: 'center',
  },
  email: {
    fontSize: 16,
    fontFamily: 'monospace',
    color: '#000',
    marginBottom: 25,
    alignSelf: 'center',
  },

  separator: {
    width: '100%',
    height: 1,
    borderRadius: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'monospace',
    color: '#000',
    marginBottom: 15,
    alignSelf: 'flex-start',
  },
  dataRow: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 12,
  },
  label: {
    flex: 1,
    fontWeight: '600',
    fontFamily: 'monospace',
    color: '#333',
  },
  value: {
    flex: 1,
    fontFamily: 'monospace',
    color: '#000',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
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
 cardContainer: {
  width: '100%',
  marginBottom: 30,
  gap: 12,
},

card: {
  backgroundColor: '#ffffff',   // fondo blanco puro
  borderRadius: 16,             // bordes bien redonditos
  paddingVertical: 15,
  paddingHorizontal: 20,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',

  // sombra suave
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 6,
  elevation: 3,
},

cardLabel: {
  fontSize: 16,
  fontWeight: '700',
  fontFamily: 'monospace',
  color: '#4f46e5',
},

cardValue: {
  fontSize: 16,
  fontWeight: '600',
  fontFamily: 'monospace',
  color: '#1e293b',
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
premiumBox: {
  flexDirection: 'row',
  backgroundColor: '#fef3c7', // amarillo claro
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 12,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 20,
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
  elevation: 3,
},
premiumText: {
  fontSize: 18,
  fontWeight: 'bold',
  fontFamily: 'monospace',
  color: '#b45309', // dorado oscuro
},
upgradeButton: {
  flexDirection: 'row',
  backgroundColor: '#0062ffff',
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 12,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 20,
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
  elevation: 3,
},
upgradeText: {
  fontSize: 16,
  fontWeight: 'bold',
  fontFamily: 'monospace',
  color: '#fff',
},

});
