// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// export default function ContactosScreen() {
//   const navigation = useNavigation();

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Panel superior */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.greeting}>Hola,</Text>
//           <Text style={styles.name}>Victor!</Text>
//         </View>
//         <View style={styles.icons}>
//           <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//             <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* Título con flecha */}
//       <View style={styles.titleContainer}>
//   <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//     <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//   </TouchableOpacity>
//   <Text style={styles.title}>Contactos médicos</Text>
// </View>

//       {/* Lista de doctores */}
//       <View style={styles.doctorCard}>
//         <Image source={require('../assets/doc1.jpeg')} style={styles.avatar} />
//         <View style={styles.info}>
//           <Text style={styles.doctorName}>Dr. Emma Green</Text>
//           <Text style={styles.specialty}>General</Text>
//         </View>
//         <TouchableOpacity onPress={() => navigation.navigate('GeneralScreen')}>
//           <Text style={styles.arrow}>›</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.doctorCard}>
//         <Image source={require('../assets/doc2.png')} style={styles.avatar} />
//         <View style={styles.info}>
//           <Text style={styles.doctorName}>Dr. Juan Pérez</Text>
//           <Text style={styles.specialty}>Cardiologo</Text>
//         </View>
//         <TouchableOpacity onPress={() => navigation.navigate('CardiologoScreen')}>
//           <Text style={styles.arrow}>›</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.doctorCard}>
//         <Image source={require('../assets/doc3.jpeg')} style={styles.avatar} />
//         <View style={styles.info}>
//           <Text style={styles.doctorName}>Dr. Sofía Martínez</Text>
//           <Text style={styles.specialty}>Dermatologico</Text>
//         </View>
//         <TouchableOpacity onPress={() => navigation.navigate('EspePostScreen')}>
//           <Text style={styles.arrow}>›</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     paddingTop: 60,
//     alignItems: 'center',
//     backgroundColor: '#f3f4f6',
//     paddingBottom: 40,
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
//   },
//   name: {
//     fontSize: 22,
//     fontWeight: 'bold',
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
//     width: '90%',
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
//   },
//   doctorCard: {
//     width: '90%',
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 15,
//     marginBottom: 10,
//     elevation: 3,
//   },
//   avatar: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//   },
//   info: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   doctorName: {
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//   specialty: {
//     color: 'gray',
//     fontSize: 13,
//   },
//   arrow: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#000',
//   },
// });









// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator,
//   Alert,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';

// export default function ContactosScreen() {
//   const navigation = useNavigation();
//   const [medicos, setMedicos] = useState([]);
//   const [loading, setLoading] = useState(true);

//   /* ———— CONFIGURA TU BASE URL UNA SOLA VEZ ———— */
//   const api = axios.create({
//     baseURL: 'https://www.fancyplus.digital/api', // 👈 nuevo prefijo
//     timeout: 8000,
//   });

//   /* ———— OBTENER MÉDICOS ———— */
//   const obtenerMedicos = async () => {
//     try {
//       const { data } = await api.get('/medicos'); // ➡️ GET /api/users/medicos
//       setMedicos(data);
//     } catch (error) {
//       console.error('Error al obtener médicos:', error);
//       Alert.alert('Ups', 'No pudimos cargar la lista de médicos');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     obtenerMedicos();
//   }, []);

//   /* ———— NAVEGACIÓN POR ESPECIALIDAD ———— */
//   const irADetalle = (medico) => {
//     // Pasa todo el objeto si necesitas los datos en la pantalla destino
//     switch (medico.especialidad) {
//       case 'Medicina General':
//         navigation.navigate('GeneralScreen', { medico });
//         break;
//       case 'Cardiología':
//         navigation.navigate('CardiologoScreen', { medico });
//         break;
//       case 'Dermatología':
//         navigation.navigate('EspePostScreen', { medico });
//         break;
//       default:
//         navigation.navigate('DetalleMedico', { medico });
//     }
//   };

//   /* ———— RENDER ———— */
//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Panel superior */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.greeting}>Hola,</Text>
//           <Text style={styles.name}>Victor!</Text>
//         </View>
//         <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//           <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//         </TouchableOpacity>
//       </View>

//       {/* Título con flecha */}
//       <View style={styles.titleContainer}>
//         <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//           <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//         </TouchableOpacity>
//         <Text style={styles.title}>Contactos médicos</Text>
//       </View>

//       {/* Loading */}
//       {loading && <ActivityIndicator size="large" />}

//       {/* Lista de doctores */}
//       {!loading &&
//         medicos.map((medico) => (
//           <View key={medico.id} style={styles.doctorCard}>
//             <Image
//               source={
//                 medico.nombre.includes('Emma')
//                   ? require('../assets/doc1.jpeg')
//                   : medico.nombre.includes('Juan')
//                   ? require('../assets/doc2.png')
//                   : medico.nombre.includes('Sofía')
//                   ? require('../assets/doc3.jpeg')
//                   : require('../assets/doc1.jpeg')
//               }
//               style={styles.avatar}
//             />
//             <View style={styles.info}>
//               <Text style={styles.doctorName}>{medico.nombre}</Text>
//               <Text style={styles.specialty}>{medico.especialidad}</Text>
//             </View>
//             <TouchableOpacity onPress={() => irADetalle(medico)}>
//               <Text style={styles.arrow}>›</Text>
//             </TouchableOpacity>
//           </View>
//         ))}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     paddingTop: 60,
//     alignItems: 'center',
//     backgroundColor: '#f3f4f6',
//     paddingBottom: 40,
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
//   greeting: { fontSize: 18, fontWeight: 'bold' },
//   name: { fontSize: 22, fontWeight: 'bold' },
//   iconImage: { width: 28, height: 28 },
//   titleContainer: {
//     width: '90%',
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   backArrow: { width: 24, height: 24, marginRight: 8, resizeMode: 'contain' },
//   title: { fontSize: 20, fontWeight: 'bold' },
//   doctorCard: {
//     width: '90%',
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 15,
//     marginBottom: 10,
//     elevation: 3,
//   },
//   avatar: { width: 50, height: 50, borderRadius: 25 },
//   info: { flex: 1, marginLeft: 12 },
//   doctorName: { fontWeight: 'bold', fontSize: 16 },
//   specialty: { color: 'gray', fontSize: 13 },
//   arrow: { fontSize: 24, fontWeight: 'bold' },
// });


//screens/ContactosScreen.js     
// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';

// export default function ContactosScreen() {
//   const navigation = useNavigation();
//   const [medicos, setMedicos] = useState([]);

//   useEffect(() => {
//     axios.get('https://www.fancyplus.digital/api/medicos')
//       .then(response => setMedicos(response.data))
//       .catch(error => console.error('Error al obtener médicos:', error));
//   }, []);

//   const getMedicoImage = (id) => {
//     switch (id) {
//       case 1:
//         return require('../assets/doc1.jpeg');
//       case 2:
//         return require('../assets/doc2.png');
//       case 3:
//         return require('../assets/doc3.jpeg');
//       default:
//         return require('../assets/doc1.jpeg');
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.scrollContainer}>
//       <View style={styles.container}>
//         <Text style={styles.title}>Médicos disponibles</Text>

//         {medicos.map((medico) => (
//           <TouchableOpacity
//             key={medico.id}
//             style={styles.card}
//             onPress={() => navigation.navigate('GeneralScreen', { id: medico.id })}
//           >
//             <Image source={getMedicoImage(medico.id)} style={styles.image} />
//             <View>
//               <Text style={styles.name}>{medico.nombre}</Text>
//               <Text style={styles.specialty}>{medico.especialidad}</Text>
//             </View>
//           </TouchableOpacity>
//         ))}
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
//     padding: 20,
//     backgroundColor: '#f3f4f6',
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     color: '#000',
//   },
//   card: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#a2c3db',
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 15,
//   },
//   image: {
//     width: 60,
//     height: 60,
//     borderRadius: 10,
//     marginRight: 15,
//   },
//   name: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   specialty: {
//     fontSize: 16,
//     color: '#000',
//   },
// });









// screens/ContactosScreen.js
// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, ActivityIndicator
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function ContactosScreen() {
//   const navigation = useNavigation();
//   const [medicos, setMedicos] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [userName, setUserName] = useState('');

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const userSessionRaw = await AsyncStorage.getItem('userSession');
//         const user = JSON.parse(userSessionRaw);
//         setUserName(user?.nombre || '');

//         const response = await axios.get('https://www.fancyplus.digital/api/medicos');
//         setMedicos(response.data);
//       } catch (error) {
//         console.error('Error al obtener médicos o usuario:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const getMedicoImage = (id) => {
//     switch (id) {
//       case 1:
//         return require('../assets/doc1.jpeg');
//       case 2:
//         return require('../assets/doc2.png');
//       case 3:
//         return require('../assets/doc3.jpeg');
//       default:
//         return require('../assets/doc1.jpeg');
//     }
//   };

//   if (loading) return <ActivityIndicator style={styles.center} size="large" color="#004c8c" />;

//   return (
//     <ScrollView contentContainerStyle={styles.scrollContainer}>
//       <View style={styles.container}>
        
//         {/* Header con nombre e ícono de casa */}
//         <View style={styles.header}>
//           <View>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>{userName || 'Usuario'}!</Text>
//           </View>
//           <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//             <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//           </TouchableOpacity>
//         </View>

//         {/* Título */}
//         <Text style={styles.title}>Médicos disponibles</Text>

//         {/* Lista de médicos */}
//         {medicos.map((medico) => (
//           <TouchableOpacity
//             key={medico.id_medico}
//             style={styles.card}
//             onPress={() => navigation.navigate('GeneralScreen', { id: medico.id_medico })}
//           >
//             <Image source={getMedicoImage(medico.id_medico)} style={styles.image} />
//             <View>
//               <Text style={styles.nameCard}>{medico.nombre}</Text>
//               <Text style={styles.specialty}>{medico.especialidad}</Text>
//             </View>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </ScrollView>
//   );
// }

// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, ActivityIndicator, Linking
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function ContactosScreen() {
//   const navigation = useNavigation();
//   const [medicos, setMedicos] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [userName, setUserName] = useState('');

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const userSessionRaw = await AsyncStorage.getItem('userSession');
//         const user = JSON.parse(userSessionRaw);
//         setUserName(user?.nombre || '');

//         // Cambia la URL a la que funciona:
//         const response = await axios.get('https://www.fancyplus.digital/api/medicos/medicos');
//         setMedicos(response.data);
//       } catch (error) {
//         console.error('Error al obtener médicos o usuario:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const getMedicoImage = (id) => {
//     switch (id) {
//       case 1:
//         return require('../assets/doc1.jpeg');
//       case 2:
//         return require('../assets/doc2.png');
//       case 3:
//         return require('../assets/doc3.jpeg');
//       default:
//         return require('../assets/doc1.jpeg');
//     }
//   };

//   if (loading) return <ActivityIndicator style={styles.center} size="large" color="#004c8c" />;

//   return (
//     <ScrollView contentContainerStyle={styles.scrollContainer}>
//       <View style={styles.container}>
//         {/* Header con nombre e ícono de casa */}
//         <View style={styles.header}>
//           <View>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>{userName || 'Usuario'}!</Text>
//           </View>
//           <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//             <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//           </TouchableOpacity>
//         </View>

//         {/* Título */}
//         <Text style={styles.title}>Médicos disponibles</Text>

//         {/* Lista de médicos */}
//         {medicos.map((medico) => (
//           <TouchableOpacity
//             key={medico.id}
//             style={styles.card}
//             onPress={() => navigation.navigate('GeneralScreen', { id: medico.id })}
//           >
//             <Image source={getMedicoImage(medico.id)} style={styles.image} />
//             <View>
//               <Text style={styles.nameCard}>{medico.nombre} {medico.apellidos}</Text>
//               <Text style={styles.specialty}>{medico.especialidad}</Text>
//               {/* Aquí agregamos clínica, dirección y link al CV */}
//               {/* {medico.clinica && <Text style={styles.specialty}>Clínica: {medico.clinica}</Text>}
//               {medico.direccion_clinica && <Text style={styles.specialty}>Dirección: {medico.direccion_clinica}</Text>} */}
//               {medico.cv_url && (
//                 <Text
//                   style={[styles.specialty, { color: 'blue', textDecorationLine: 'underline' }]}
//                   onPress={() => Linking.openURL(`https://www.fancyplus.digital/uploads/cvs/${medico.cv_url}`)}
//                 >
//                   Ver CV
//                 </Text>
//               )}
//             </View>
//           </TouchableOpacity>
//         ))}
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
//     paddingTop: 60,
//     paddingHorizontal: 20,
//     backgroundColor: '#f3f4f6',
//     alignItems: 'center',
//   },
//   header: {
//     backgroundColor: '#a2c3db',
//     width: '100%',
//     padding: 20,
//     borderRadius: 30,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 25,
//   },
//   greeting: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   name: {
//     fontSize: 22,
//     fontWeight: 'bold',
//   },
//   iconImage: {
//     width: 28,
//     height: 28,
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     color: '#000',
//     alignSelf: 'flex-start',
//   },
//   card: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#a2c3db',
//     padding: 15,
//     borderRadius: 15,
//     marginBottom: 15,
//     width: '100%',
//   },
//   image: {
//     width: 60,
//     height: 60,
//     borderRadius: 10,
//     marginRight: 15,
//   },
//   nameCard: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   specialty: {
//     fontSize: 16,
//     color: '#000',
//   },
//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });











// screens/ContactosScreen.js
import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Image,
  ActivityIndicator, Linking, StatusBar, RefreshControl
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Alert } from 'react-native';
import * as Location from 'expo-location';

export default function ContactosScreen() {
  const navigation = useNavigation();
  const [medicos, setMedicos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');
  const [refreshing, setRefreshing] = useState(false);
const [showPremiumAlert, setShowPremiumAlert] = useState(false); // estado para alerta

  const sections = [
    { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
    { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
    { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
    { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
    { title: 'Agendar Cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
  ];

  const fetchData = async () => {
    try {
      const userSessionRaw = await AsyncStorage.getItem('userSession');
      const user = JSON.parse(userSessionRaw);
      setUserName(user?.nombre || '');

      // Verificar tipo de cuenta
      const type = String(user?.account_type || user?.accountType || '')
        .trim()
        .toLowerCase();
      if (type === 'free') {
        setShowPremiumAlert(true);
      }

      const response = await axios.get('https://www.fancyplus.digital/api/medicos/medicos');
      setMedicos(response.data);
    } catch (error) {
      console.error('Error al obtener médicos o usuario:', error);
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
      navigation.replace('LoginScreen');
    } catch (error) {
      alert('Error al cerrar sesión');
    }
  };

  const getMedicoImage = (id) => {
    switch (id) {
      case 1:
        return require('../assets/doc1.jpeg');
      case 2:
        return require('../assets/doc2.png');
      case 3:
        return require('../assets/doc3.jpeg');
      default:
        return require('../assets/doc1.jpeg');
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
        <Text style={styles.headerText}>Contactos Médicos</Text>
        {/* <TouchableOpacity onPress={handleLogout}>
          <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
        </TouchableOpacity> */}
      </BlurView>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />
        }
      >
        <View style={styles.container}>
          <Text style={styles.title}>Médicos disponibles</Text>

          {medicos.map((medico) => (
            <TouchableOpacity
              key={medico.id}
              style={styles.card}
              onPress={() => navigation.navigate('GeneralScreen', { id: medico.id })}
            >
              <Image source={getMedicoImage(medico.id)} style={styles.image} />
              <View>
                <Text style={styles.nameCard}>{medico.nombre} {medico.apellidos}</Text>
                <Text style={styles.specialty}>{medico.especialidad}</Text>
                {medico.cv_url && (
                  <Text
                    style={[styles.specialty, { color: 'blue', textDecorationLine: 'underline' }]}
                    onPress={() => Linking.openURL(`https://www.fancyplus.digital/uploads/cvs/${medico.cv_url}`)}
                  >
                    Ver CV
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* ALERTA PREMIUM - cubre solo el contenido principal */}
{showPremiumAlert && (
  <View
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.5)', // fondo para bloquear
      zIndex: 15,
    }}
    pointerEvents="auto" // bloquea interacción detrás
  >
    <View
      style={{
        width: '80%',
        backgroundColor: 'white',
        padding: 22,
        borderRadius: 12,
        alignItems: 'center',
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>PREMIUM</Text>
      <Text style={{ textAlign: 'center', marginBottom: 18 }}>
        Para desactivar la función de conocer los perfiles de los médicos especialistas necesitas convertirte en cliente premium en la página oficial.
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: '#FFD700',
          paddingVertical: 10,
          paddingHorizontal: 20,
          borderRadius: 8,
        }}
        onPress={() => Linking.openURL('https://www.fancyplus.digital/login')}
      >
        <Text style={{ fontWeight: 'bold', color: '#000' }}>Convertirse en Premium</Text>
      </TouchableOpacity>
    </View>
  </View>
)}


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
  headerText: { flex: 1, fontSize: 22, fontWeight: 'bold', color: '#000', textAlign: 'center' },
  menuIcon: { width: 30, height: 30, tintColor: '#000' },
  scrollContainer: { paddingBottom: 90, paddingTop: StatusBar.currentHeight + 80 },
  container: { flex: 1, alignItems: 'center' },
  title: {
    fontSize: 20, fontWeight: 'bold', marginBottom: 20, color: '#000', alignSelf: 'flex-start',
    paddingHorizontal: 20
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.3)',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    width: '90%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  image: { width: 60, height: 60, borderRadius: 10, marginRight: 15 },
  nameCard: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  specialty: { fontSize: 16, color: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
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

});
