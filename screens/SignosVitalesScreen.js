// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { AnimatedCircularProgress } from 'react-native-circular-progress';

// export default function SignosVitalesScreen() {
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
//           <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//             <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//           </TouchableOpacity>
//           <Text style={styles.title}>Signos vitales</Text>
//         </View>

//         {/* Círculo de Progreso */}
//         <View style={styles.progressContainer}>
//           <AnimatedCircularProgress
//             size={180}
//             width={16}
//             fill={46}
//             tintColor="#D3406E"
//             backgroundColor="#E6E6E6"
//             rotation={-180}
//             arcSweepAngle={270}
//             lineCap="round"
//           >
//             {fill => (
//               <Text style={styles.progressText}>{Math.round(fill)}</Text>
//             )}
//           </AnimatedCircularProgress>
//         </View>

//         {/* Datos vitales */}
//         <View style={styles.dataBlock}>
//           <View style={styles.vitalRow}>
//             {/* <Image source={require('../assets/heart.png')} style={styles.infoImage} /> */}
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Frecuencia Cardíaca: 72 bpm</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Saturación de Oxígeno: 98%</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/fdcb6e/000000?text=R' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Respiración: 18 rpm</Text>
//           </View>
//           <Image source={require('../assets/medida.png')} style={styles.arrow} />
//         </View>

//         {/* Sección de recomendaciones */}
//         <View style={styles.recommendationsContainer}>
//           <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
//           <Text style={styles.recommendationText}>
//             - Mantén una frecuencia cardíaca en reposo entre 60-100 bpm.
//           </Text>
//           <Text style={styles.recommendationText}>
//             - Una buena oxigenación está entre 95% y 100%.
//           </Text>
//           <Text style={styles.recommendationText}>
//             - El ritmo respiratorio normal es de 12 a 20 respiraciones por minuto.
//           </Text>
//           <Text style={styles.recommendationText}>
//             - Haz ejercicio con regularidad, evita el estrés y mantente hidratado.
//           </Text>
//           <Image source={require('../assets/temp.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/tensión.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/respira.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scrollContainer: {
//     paddingBottom: 40, // para permitir scroll completo
//   },
//   container: {
//     flex: 1,
//     backgroundColor: '#f3f4f6',
//     alignItems: 'center',
//     paddingTop: 60,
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
//   progressContainer: {
//     marginVertical: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   progressText: {
//     fontSize: 48,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   dataBlock: {
//     marginTop: 20,
//     width: '90%',
//   },
//   vitalRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginVertical: 10,
//   },
//   vitalIcon: {
//     width: 40,
//     height: 30,
//     marginRight: 10,
//     borderRadius: 5,
//   },
//   vitalText: {
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   recommendationsContainer: {
//     backgroundColor: '#ffffff',
//     marginTop: 30,
//     padding: 20,
//     borderRadius: 15,
//     width: '90%',
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 5,
//   },
//   recommendationsTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#2d3436',
//   },
//   recommendationText: {
//     fontSize: 14,
//     marginBottom: 6,
//     color: '#636e72',
//   },
//   infoImage: {
//     width: '100%',
//     height: 250,
//     resizeMode: 'contain',
//     alignSelf: 'center',
//     marginTop: 15,
//   },
//   arrow: {
//   width: '100%',    // ancho completo del contenedor padre (el bloque de datos)
//   height: 400,      // ajusta la altura a tu gusto
//   resizeMode: 'contain',  // para que la imagen no se deforme
//   // marginTop: 1,
//   borderRadius: 10,
// },
// });






//screens/SignosVitalesScreen.js   
// import React, { useEffect, useState } from 'react';
// import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function SignosVitalesScreen() {
//   const [signos, setSignos] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchSignos = async () => {
//       try {
//         const userSessionRaw = await AsyncStorage.getItem('userSession');
//         console.log('🔍 userSession raw:', userSessionRaw);
//         if (!userSessionRaw) {
//           setError('Usuario no autenticado');
//           setLoading(false);
//           return;
//         }

//         const user = JSON.parse(userSessionRaw);
//         const usuario_id = user.id; // Aquí usamos el campo correcto "id"
//         console.log('✅ iduser:', usuario_id);

//         const url = `https://www.fancyplus.digital/api/signos/${usuario_id}`;
//         console.log('🌍 URL:', url);

//         const response = await fetch(url);

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Error API: ${text}`);
//         }

//         const data = await response.json();
//         setSignos(data);
//       } catch (err) {
//         console.error('❌ Error en fetchSignos:', err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSignos();
//   }, []);

//   if (loading)
//     return <ActivityIndicator style={styles.center} size="large" color="#004c8c" />;

//   if (error)
//     return (
//       <View style={styles.center}>
//         <Text style={{ color: 'red', textAlign: 'center', paddingHorizontal: 20 }}>{error}</Text>
//       </View>
//     );

//   if (!signos)
//     return (
//       <View style={styles.center}>
//         <Text>No hay datos disponibles</Text>
//       </View>
//     );

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Últimos signos vitales</Text>
//       <Text>Usuario ID: {signos.usuario_id}</Text>
//       <Text>Fecha y hora: {new Date(signos.fecha_hora).toLocaleString()}</Text>
//       <Text>Ritmo cardíaco: {signos.ritmo_cardiaco}</Text>
//       <Text>Temperatura: {signos.temperatura}</Text>
//       <Text>Oxigenación: {signos.oxigenacion ?? signos.oxigeno ?? 'N/A'}</Text>
//       <Text>Estado LED: {signos.estado_led}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: '#fff' },
//   center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
// });






//screens/SignosVitalesScreen.js 
// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, ActivityIndicator
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { AnimatedCircularProgress } from 'react-native-circular-progress';

// export default function SignosVitalesScreen() {
//   const navigation = useNavigation();
//   const [signos, setSignos] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [nombre, setNombre] = useState(''); // Estado para nombre usuario

//   useEffect(() => {
//     const fetchSignos = async () => {
//       try {
//         const userSessionRaw = await AsyncStorage.getItem('userSession');
//         if (!userSessionRaw) {
//           setError('Usuario no autenticado');
//           setLoading(false);
//           return;
//         }

//         const user = JSON.parse(userSessionRaw);
//         setNombre(user.nombre || ''); // asignar nombre usuario aquí
//         const usuario_id = user.id;

//         const url = `https://www.fancyplus.digital/api/signos/${usuario_id}`;
//         const response = await fetch(url);
//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Error API: ${text}`);
//         }

//         const data = await response.json();
//         setSignos(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSignos();
//   }, []);

//   if (loading)
//     return <ActivityIndicator style={styles.center} size="large" color="#004c8c" />;

//   if (error)
//     return (
//       <View style={styles.center}>
//         <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
//       </View>
//     );

//   if (!signos)
//     return (
//       <View style={styles.center}>
//         <Text>No hay datos disponibles</Text>
//       </View>
//     );

//   return (
//     <ScrollView contentContainerStyle={styles.scrollContainer}>
//       <View style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <View>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>{nombre || 'Usuario'}!</Text> {/* Aquí el nombre dinámico */}
//           </View>
//           <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//             <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//           </TouchableOpacity>
//         </View>

//         {/* Título y flecha */}
//         <View style={styles.titleContainer}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//           </TouchableOpacity>
//           <Text style={styles.title}>Signos vitales</Text>
//         </View>

//         {/* Progreso (ritmo cardíaco visual) */}
//         <View style={styles.progressContainer}>
//           <AnimatedCircularProgress
//             size={180}
//             width={16}
//             fill={signos.ritmo_cardiaco ?? 0}
//             tintColor="#D3406E"
//             backgroundColor="#E6E6E6"
//             rotation={-180}
//             arcSweepAngle={270}
//             lineCap="round"
//           >
//             {fill => <Text style={styles.progressText}>{Math.round(fill)} bpm</Text>}
//           </AnimatedCircularProgress>
//         </View>

//         {/* Datos vitales */}
//         <View style={styles.dataBlock}>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Frecuencia Cardíaca: {signos.ritmo_cardiaco} bpm</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Oxigenación: {signos.oxigenacion ?? signos.oxigeno ?? 'N/A'}%</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/fdcb6e/000000?text=T' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Temperatura: {signos.temperatura} °C</Text>
//           </View>
//           <Text style={{ textAlign: 'center', marginTop: 10 }}>
//             Fecha: {new Date(signos.fecha_hora).toLocaleString()}
//           </Text>
//         </View>

//         {/* Recomendaciones */}
//         <View style={styles.recommendationsContainer}>
//           <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
//           <Text style={styles.recommendationText}>- Frecuencia cardíaca en reposo: 60-100 bpm.</Text>
//           <Text style={styles.recommendationText}>- Oxigenación ideal: 95%-100%.</Text>
//           <Text style={styles.recommendationText}>- Temperatura normal: 36.1°C a 37.2°C.</Text>
//           <Text style={styles.recommendationText}>- Haz ejercicio, evita el estrés y mantente hidratado.</Text>
//           <Image source={require('../assets/temp.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scrollContainer: { paddingBottom: 40 },
//   container: { flex: 1, backgroundColor: '#f3f4f6', alignItems: 'center', paddingTop: 60 },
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
//   titleContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
//   backArrow: { width: 24, height: 24, marginRight: 8 },
//   title: { fontSize: 20, fontWeight: 'bold' },
//   progressContainer: { marginVertical: 20, alignItems: 'center' },
//   progressText: { fontSize: 32, fontWeight: 'bold', color: '#000' },
//   dataBlock: { marginTop: 20, width: '90%' },
//   vitalRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
//   vitalIcon: { width: 40, height: 30, marginRight: 10, borderRadius: 5 },
//   vitalText: { fontSize: 16, fontWeight: '600' },
//   recommendationsContainer: {
//     backgroundColor: '#ffffff',
//     marginTop: 30,
//     padding: 20,
//     borderRadius: 15,
//     width: '90%',
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 5,
//   },
//   recommendationsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#2d3436' },
//   recommendationText: { fontSize: 14, marginBottom: 6, color: '#636e72' },
//   infoImage: { width: '100%', height: 250, resizeMode: 'contain', alignSelf: 'center', marginTop: 15 },
//   center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// });










// screens/SignosVitalesScreen.js
// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { AnimatedCircularProgress } from 'react-native-circular-progress';

// export default function SignosVitalesScreen() {
//   const navigation = useNavigation();
//   const [signos, setSignos] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [nombre, setNombre] = useState('');

//   useEffect(() => {
//     const fetchSignos = async () => {
//       try {
//         const userSessionRaw = await AsyncStorage.getItem('userSession');
//         if (!userSessionRaw) {
//           setError('Usuario no autenticado');
//           setLoading(false);
//           return;
//         }

//         const user = JSON.parse(userSessionRaw);
//         setNombre(user.nombre || '');
//         const usuario_id = user.id;

//         const url = `https://www.fancyplus.digital/api/signos/${usuario_id}`;
//         const response = await fetch(url);

//         if (!response.ok) {
//           const text = await response.text();
//           throw new Error(`Error API: ${text}`);
//         }

//         const data = await response.json();
//         setSignos(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSignos();
//   }, []);

//   if (loading) return <ActivityIndicator style={styles.center} size="large" color="#004c8c" />;
//   if (error) return (
//     <View style={styles.center}>
//       <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
//     </View>
//   );
//   if (!signos) return (
//     <View style={styles.center}>
//       <Text>No hay datos disponibles</Text>
//     </View>
//   );

//   return (
//     <ScrollView contentContainerStyle={styles.scrollContainer}>
//       <View style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <View>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>{nombre || 'Usuario'}!</Text>
//           </View>
//           <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//             <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//           </TouchableOpacity>
//         </View>

//         {/* Título y flecha */}
//         <View style={styles.titleContainer}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//           </TouchableOpacity>
//           <Text style={styles.title}>Signos vitales</Text>
//         </View>

//         {/* Progreso (ritmo cardíaco visual) */}
//         <View style={styles.progressContainer}>
//           <AnimatedCircularProgress
//             size={180}
//             width={16}
//             fill={signos.ritmo_cardiaco ?? 0}
//             tintColor="#D3406E"
//             backgroundColor="#E6E6E6"
//             rotation={-180}
//             arcSweepAngle={270}
//             lineCap="round"
//           >
//             {fill => <Text style={styles.progressText}>{Math.round(fill)} bpm</Text>}
//           </AnimatedCircularProgress>
//         </View>

//         {/* Datos vitales */}
//         <View style={styles.dataBlock}>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Frecuencia Cardíaca: {signos.ritmo_cardiaco} bpm</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Oxigenación: {signos.spo2 ?? 'N/A'}%</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/fdcb6e/000000?text=T' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Temperatura: {signos.temp_Corporal ?? 'N/A'} °C</Text>
//           </View>
//           <Text style={{ textAlign: 'center', marginTop: 10 }}>
//             Fecha: {new Date(signos.timestamp).toISOString().split('T')[0]}
//           </Text>
//         </View>

//         {/* Recomendaciones */}
//         <View style={styles.recommendationsContainer}>
//           <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
//           <Text style={styles.recommendationText}>- Frecuencia cardíaca en reposo: 60-100 bpm.</Text>
//           <Text style={styles.recommendationText}>- Oxigenación ideal: 95%-100%.</Text>
//           <Text style={styles.recommendationText}>- Temperatura normal: 36.1°C a 37.2°C.</Text>
//           <Text style={styles.recommendationText}>- Haz ejercicio, evita el estrés y mantente hidratado.</Text>
//           <Image source={require('../assets/temp.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scrollContainer: {
//     paddingBottom: 40
//   },
//   container: {
//     flex: 1,
//     backgroundColor: '#f3f4f6',
//     alignItems: 'center',
//     paddingTop: 60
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
//     fontWeight: 'bold'
//   },
//   name: {
//     fontSize: 22,
//     fontWeight: 'bold'
//   },
//   iconImage: {
//     width: 28,
//     height: 28
//   },
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10
//   },
//   backArrow: {
//     width: 24,
//     height: 24,
//     marginRight: 8
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: 'bold'
//   },
//   progressContainer: {
//     marginVertical: 20,
//     alignItems: 'center'
//   },
//   progressText: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#000'
//   },
//   dataBlock: {
//     marginTop: 20,
//     width: '90%'
//   },
//   vitalRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginVertical: 10
//   },
//   vitalIcon: {
//     width: 40,
//     height: 30,
//     marginRight: 10,
//     borderRadius: 5
//   },
//   vitalText: {
//     fontSize: 16,
//     fontWeight: '600'
//   },
//   recommendationsContainer: {
//     backgroundColor: '#ffffff',
//     marginTop: 30,
//     padding: 20,
//     borderRadius: 15,
//     width: '90%',
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 5,
//   },
//   recommendationsTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#2d3436'
//   },
//   recommendationText: {
//     fontSize: 14,
//     marginBottom: 6,
//     color: '#636e72'
//   },
//   infoImage: {
//     width: '100%',
//     height: 250,
//     resizeMode: 'contain',
//     alignSelf: 'center',
//     marginTop: 15
//   },
//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center'
//   }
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
//   RefreshControl,
//   Dimensions,
//   StatusBar
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { AnimatedCircularProgress } from 'react-native-circular-progress';
// import { BlurView } from 'expo-blur';
// import { LinearGradient } from 'expo-linear-gradient';

// export default function SignosVitalesScreen() {
//   const navigation = useNavigation();
//   const [signos, setSignos] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [nombre, setNombre] = useState('');
//   const [refreshing, setRefreshing] = useState(false);

//   const sections = [
//     { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
//     { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
//     { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
//     { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
//     { title: 'Agendar Cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
//   ];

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
//       navigation.replace('LoginScreen');
//     } catch (error) {
//       alert('Error al cerrar sesión');
//     }
//   };
  
//   const fetchSignos = async () => {
//     try {
//       const userSessionRaw = await AsyncStorage.getItem('userSession');
//       if (!userSessionRaw) {
//         setError('Usuario no autenticado');
//         setLoading(false);
//         return;
//       }

//       const user = JSON.parse(userSessionRaw);
//       setNombre(user.nombre || '');
//       const usuario_id = user.id;

//       const url = `https://www.fancyplus.digital/api/signos/${usuario_id}`;
//       const response = await fetch(url);

//       if (!response.ok) {
//         const text = await response.text();
//         throw new Error(`Error API: ${text}`);
//       }

//       const data = await response.json();
//       setSignos(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     fetchSignos();
//   }, []);

//   const onRefresh = () => {
//     setRefreshing(true);
//     fetchSignos();
//   };

//   if (loading) return <ActivityIndicator style={styles.center} size="large" color="#3b82f6" />;
//   if (error) return (
//     <View style={styles.center}>
//       <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
//     </View>
//   );
//   if (!signos) return (
//     <View style={styles.center}>
//       <Text>No hay datos disponibles</Text>
//     </View>
//   );

//   const screenWidth = Dimensions.get('window').width;

//    const handleEmergency = () => {
//     navigation.navigate('Emergencia');
//   };
//   return (
//     <LinearGradient
//          colors={['#9333ea', '#6366f1', '#3b82f6']}
//          start={{ x: 0, y: 1 }}
//          end={{ x: 1, y: 0 }}
//          style={styles.gradient}
//        >
//          <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
   
//          {/* HEADER SUPERIOR */}
//          <BlurView intensity={50} tint="light" style={styles.header}>
//            <Image source={require('../assets/logonegro.png')} style={styles.logo} />
//            <Text style={styles.headerText}>Signos Vitales</Text>
//            {/* <TouchableOpacity onPress={handleLogout}>
//              <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
//            </TouchableOpacity> */}
//          </BlurView>

//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />
//         }
//         scrollEventThrottle={16}
//       >
//         <View style={styles.container}>
//           {/* Saludo y botón home */}
//           {/* <View style={styles.saludoContainer}>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>{nombre || 'Usuario'}!</Text>
//             <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//               <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//             </TouchableOpacity>
//           </View> */}

//           {/* Progreso (ritmo cardíaco visual) */}
//           <View style={styles.progressContainer}>
//             <AnimatedCircularProgress
//               size={180}
//               width={16}
//               fill={Number(signos.ritmo_cardiaco) || 0}
//               tintColor="#D3406E"
//               backgroundColor="#E6E6E6"
//               rotation={-180}
//               arcSweepAngle={270}
//               lineCap="round"
//             >
//               {fill => <Text style={styles.progressText}>{Math.round(Numbre(fill) || 0)} bpm</Text>}
//             </AnimatedCircularProgress>
//           </View>
// <Text style={{ textAlign: 'center', marginTop: 10 }}>
//               Fecha: {new Date(signos.timestamp).toLocaleDateString('es-MX')}
//             </Text>

// {/* Datos vitales */}
// <BlurView intensity={50} tint="light" style={styles.dataBlock}>
//   <View style={styles.vitalRow}>
//     <Image
//       source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }}
//       style={styles.vitalIcon}
//     />
//     <Text style={styles.vitalText}>
//       Frecuencia Cardíaca: {signos.ritmo_cardiaco} bpm
//     </Text>
//   </View>

//   <View style={styles.vitalRow}>
//     <Image
//       source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }}
//       style={styles.vitalIcon}
//     />
//     <Text style={styles.vitalText}>
//       Oxigenación: {signos.spo2 ?? 'N/A'}%
//     </Text>
//   </View>

//   <View style={styles.vitalRow}>
//     <Image
//       source={{ uri: 'https://via.placeholder.com/40x30/fdcb6e/000000?text=T' }}
//       style={styles.vitalIcon}
//     />
//     <Text style={styles.vitalText}>
//       Temperatura: {signos.temp_Corporal ?? 'N/A'} °C
//     </Text>
//   </View>

//   {/* <Text style={styles.dateText}>
//     Fecha: {new Date(signos.timestamp).toLocaleDateString('es-MX')}
//   </Text> */}
// </BlurView>

//           {/* Recomendaciones */}
//           <View style={styles.recommendationsContainer}>
//             <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
//             <Text style={styles.recommendationText}>- Frecuencia cardíaca en reposo: 60-100 bpm.</Text>
//             <Text style={styles.recommendationText}>- Oxigenación ideal: 95%-100%.</Text>
//             <Text style={styles.recommendationText}>- Temperatura normal: 36.1°C a 37.2°C.</Text>
//             <Text style={styles.recommendationText}>- Haz ejercicio, evita el estrés y mantente hidratado.</Text>
//             <Image source={require('../assets/temp.jpg')} style={styles.infoImage} />
//             <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
//             <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
//           </View>
//         </View>
//       </ScrollView>

//      {/* NAV INFERIOR */}
//      <BlurView intensity={50} tint="light" style={styles.bottomNav}>
//        {/* Ícono Casa */}
//        <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//          <Image source={require('../assets/casa.png')} style={styles.navIcon} />
//        </TouchableOpacity>
     
//        {/* Ícono Monitoreo de Postura */}
//        <TouchableOpacity onPress={() => navigation.navigate('Monitoreo de Postura')}>
//          <Image source={require('../assets/postura.png')} style={styles.navIcon} />
//        </TouchableOpacity>
     
//        {/* Espacio para el botón de emergencia */}
//        <View style={{ width: 70 }} />
     
//        {/* Ícono Contactos Médicos */}
//        <TouchableOpacity onPress={() => navigation.navigate('Contactos Médicos')}>
//          <Image source={require('../assets/doctor.png')} style={styles.navIcon} />
//        </TouchableOpacity>
     
//        {/* Ícono Agendar Cita Médica */}
//        <TouchableOpacity onPress={() => navigation.navigate('Agendar Cita Médica')}>
//          <Image source={require('../assets/calendario.png')} style={styles.navIcon} />
//        </TouchableOpacity>
//      </BlurView>
     
//      {/* Botón de Emergencia flotante */}
//      <TouchableOpacity
//        style={styles.floatingEmergencyButton}
//        onPress={handleEmergency}
//      >
//        <Image source={require('../assets/emergencia.png')} style={styles.floatingImage} />
//      </TouchableOpacity>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   gradient: { flex: 1 },
//    header: {
//     position: 'absolute', top: 0, left: 0, right: 0,
//     flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
//     paddingTop: StatusBar.currentHeight, paddingHorizontal: 20, paddingBottom: 10,
//     borderBottomLeftRadius: 10, borderBottomRightRadius: 10,
//     borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)', zIndex: 10
//   },
//   logo: { width: 60, height: 60, resizeMode: 'contain' },
//   headerText: {
//     flex: 1,
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#000',
//     textAlign: 'center'
//   },
//   menuIcon: { width: 30, height: 30, tintColor: '#000' },

//   scrollContainer: {
//     paddingBottom: 90,
//     paddingTop: StatusBar.currentHeight + 80,
//     alignItems: 'center'
//   },
//   container: {
//   flex: 1,
//   // backgroundColor: '#f3f4f6',  <-- QUITAR esta línea
//   alignItems: 'center',
//   width: '100%',
//   paddingHorizontal: 20,
// },

//   saludoContainer: {
//     width: '90%',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 10,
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
//   iconImage: {
//     width: 28,
//     height: 28,
//   },

//   progressContainer: {
//     marginVertical: 20,
//     alignItems: 'center',
//   },
//   progressText: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#000',
//   },
// dataBlock: {
//   width: '90%',
//   padding: 15,
//   borderRadius: 15,
//   marginTop: 20,
//   backgroundColor: 'rgba(255, 255, 255, 0.3)', // Fondo translúcido
// },
// dateText: {
//   textAlign: 'center',
//   marginTop: 10,
//   fontSize: 14,
//   // color: '#000',
// },


//   vitalRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginVertical: 10,
//   },
//   vitalIcon: {
//     width: 40,
//     height: 30,
//     marginRight: 10,
//     borderRadius: 5,
//   },
//   vitalText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#000',
//   },

//   recommendationsContainer: {
//     backgroundColor: '#ffffff',
//     marginTop: 30,
//     padding: 20,
//     borderRadius: 15,
//     width: '90%',
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 5,
//   },
//   recommendationsTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#2d3436',
//   },
//   recommendationText: {
//     fontSize: 14,
//     marginBottom: 6,
//     color: '#636e72',
//   },
//   infoImage: {
//     width: '100%',
//     height: 250,
//     resizeMode: 'contain',
//     alignSelf: 'center',
//     marginTop: 15,
//   },

//   bottomNav: {
//   position: 'absolute',
//   bottom: 0,
//   left: 0,
//   right: 0,
//   flexDirection: 'row',
//   justifyContent: 'space-around',
//   alignItems: 'center',
//   paddingHorizontal: 15,
//   paddingVertical: 10,
//   borderTopLeftRadius: 15,
//   borderTopRightRadius: 15,
//   borderWidth: 1,
//   borderColor: 'rgba(255,255,255,0.4)',
//   backgroundColor: 'transparent',
//   zIndex: 20,
// },

// navIcon: {
//   width: 30,
//   height: 30,
//   resizeMode: 'contain',
// },

// floatingEmergencyButton: {
//   position: 'absolute',
//   bottom: 15, // solo un poco más alto que el nav
//   alignSelf: 'center',
//   width: 70,
//   height: 70,
//   zIndex: 30,
// },

// floatingImage: {
//   width: '100%',
//   height: '100%',
//   resizeMode: 'contain',
// },


//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   }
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
//   RefreshControl,
//   Dimensions,
//   StatusBar
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { AnimatedCircularProgress } from 'react-native-circular-progress';
// import { BlurView } from 'expo-blur';
// import { LinearGradient } from 'expo-linear-gradient';

// export default function SignosVitalesScreen() {
//   const navigation = useNavigation();
//   const [signos, setSignos] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [nombre, setNombre] = useState('');
//   const [refreshing, setRefreshing] = useState(false);

//   const sections = [
//     { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
//     { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
//     { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
//     { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
//     { title: 'Agendar Cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
//   ];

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
//       navigation.replace('LoginScreen');
//     } catch (error) {
//       alert('Error al cerrar sesión');
//     }
//   };
  
//   const fetchSignos = async () => {
//     try {
//       const userSessionRaw = await AsyncStorage.getItem('userSession');
//       if (!userSessionRaw) {
//         setError('Usuario no autenticado');
//         setLoading(false);
//         return;
//       }

//       const user = JSON.parse(userSessionRaw);
//       setNombre(user.nombre || '');
//       const usuario_id = user.id;

//       const url = `https://www.fancyplus.digital/api/signos/usuario/${usuario_id}`;
//       const response = await fetch(url);

//       if (!response.ok) {
//         const text = await response.text();
//         throw new Error(`Error API: ${text}`);
//       }

//       const data = await response.json();
//       setSignos(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     fetchSignos();
//   }, []);

//   const onRefresh = () => {
//     setRefreshing(true);
//     fetchSignos();
//   };

//   if (loading) return <ActivityIndicator style={styles.center} size="large" color="#3b82f6" />;
//   if (error) return (
//     <View style={styles.center}>
//       <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
//     </View>
//   );
//   if (!signos) return (
//     <View style={styles.center}>
//       <Text>No hay datos disponibles</Text>
//     </View>
//   );

//   const screenWidth = Dimensions.get('window').width;

//    const handleEmergency = () => {
//     navigation.navigate('Emergencia');
//   };
//   return (
//     <LinearGradient
//          colors={['#9333ea', '#6366f1', '#3b82f6']}
//          start={{ x: 0, y: 1 }}
//          end={{ x: 1, y: 0 }}
//          style={styles.gradient}
//        >
//          <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
   
//          {/* HEADER SUPERIOR */}
//          <BlurView intensity={50} tint="light" style={styles.header}>
//            <Image source={require('../assets/logonegro.png')} style={styles.logo} />
//            <Text style={styles.headerText}>Signos Vitales</Text>
//            {/* <TouchableOpacity onPress={handleLogout}>
//              <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
//            </TouchableOpacity> */}
//          </BlurView>

//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />
//         }
//         scrollEventThrottle={16}
//       >
//         <View style={styles.container}>
//           {/* Saludo y botón home */}
//           {/* <View style={styles.saludoContainer}>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>{nombre || 'Usuario'}!</Text>
//             <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//               <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//             </TouchableOpacity>
//           </View> */}

//           {/* Progreso (ritmo cardíaco visual) */}
//           <View style={styles.progressContainer}>
//             <AnimatedCircularProgress
//               size={180}
//               width={16}
//               fill={signos?.spo2 ?? 0}
//               tintColor="#D3406E"
//               backgroundColor="#E6E6E6"
//               rotation={-180}
//               arcSweepAngle={270}
//               lineCap="round"
//             >
//               {fill => <Text style={styles.progressText}>{Math.round(fill)} bpm</Text>}
//             </AnimatedCircularProgress>
//           </View>
// <Text style={{ textAlign: 'center', marginTop: 10 }}>
//               Fecha: {new Date(signos.timestamp).toLocaleDateString('es-MX')}
//             </Text>

// {/* Datos vitales */}
// <BlurView intensity={50} tint="light" style={styles.dataBlock}>
//   <View style={styles.vitalRow}>
//     <Image
//       source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }}
//       style={styles.vitalIcon}
//     />
//     <Text style={styles.vitalText}>
//       Frecuencia Cardíaca: {signos.ritmo_cardiaco} bpm
//     </Text>
//   </View>

//   <View style={styles.vitalRow}>
//     <Image
//       source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }}
//       style={styles.vitalIcon}
//     />
//     <Text style={styles.vitalText}>
//       Oxigenación: {signos?.spo2 ?? 'N/A'}%
//     </Text>
//   </View>

//   <View style={styles.vitalRow}>
//     <Image
//       source={{ uri: 'https://via.placeholder.com/40x30/fdcb6e/000000?text=T' }}
//       style={styles.vitalIcon}
//     />
//     <Text style={styles.vitalText}>
//       Temperatura: {signos?.temp_corporal ?? 'N/A'} °C
//     </Text>
//   </View>

//   {/* <Text style={styles.dateText}>
//     Fecha: {new Date(signos.timestamp).toLocaleDateString('es-MX')}
//   </Text> */}
// </BlurView>

//           {/* Recomendaciones */}
//           <View style={styles.recommendationsContainer}>
//             <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
//             <Text style={styles.recommendationText}>- Frecuencia cardíaca en reposo: 60-100 bpm.</Text>
//             <Text style={styles.recommendationText}>- Oxigenación ideal: 95%-100%.</Text>
//             <Text style={styles.recommendationText}>- Temperatura normal: 36.1°C a 37.2°C.</Text>
//             <Text style={styles.recommendationText}>- Haz ejercicio, evita el estrés y mantente hidratado.</Text>
//             <Image source={require('../assets/temp.jpg')} style={styles.infoImage} />
//             <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
//             <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
//           </View>
//         </View>
//       </ScrollView>

//      {/* NAV INFERIOR */}
//      <BlurView intensity={50} tint="light" style={styles.bottomNav}>
//        {/* Ícono Casa */}
//        <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//          <Image source={require('../assets/casa.png')} style={styles.navIcon} />
//        </TouchableOpacity>
     
//        {/* Ícono Monitoreo de Postura */}
//        <TouchableOpacity onPress={() => navigation.navigate('Monitoreo de Postura')}>
//          <Image source={require('../assets/postura.png')} style={styles.navIcon} />
//        </TouchableOpacity>
     
//        {/* Espacio para el botón de emergencia */}
//        <View style={{ width: 70 }} />
     
//        {/* Ícono Contactos Médicos */}
//        <TouchableOpacity onPress={() => navigation.navigate('Contactos Médicos')}>
//          <Image source={require('../assets/doctor.png')} style={styles.navIcon} />
//        </TouchableOpacity>
     
//        {/* Ícono Agendar Cita Médica */}
//        <TouchableOpacity onPress={() => navigation.navigate('Agendar Cita Médica')}>
//          <Image source={require('../assets/calendario.png')} style={styles.navIcon} />
//        </TouchableOpacity>
//      </BlurView>
     
//      {/* Botón de Emergencia flotante */}
//      <TouchableOpacity
//        style={styles.floatingEmergencyButton}
//        onPress={handleEmergency}
//      >
//        <Image source={require('../assets/emergencia.png')} style={styles.floatingImage} />
//      </TouchableOpacity>
//     </LinearGradient>
//   );
// }
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Dimensions,
  StatusBar
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Alert } from 'react-native';
import * as Location from 'expo-location';

export default function SignosVitalesScreen() {
  const navigation = useNavigation();
  const [signos, setSignos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nombre, setNombre] = useState('');
  const [refreshing, setRefreshing] = useState(false);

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
  
const fetchSignos = async () => {
  try {
    const userSessionRaw = await AsyncStorage.getItem('userSession');
    if (!userSessionRaw) {
      setError('Usuario no autenticado');
      setLoading(false);
      return;
    }

    const user = JSON.parse(userSessionRaw);
    setNombre(user.nombre || '');
    const usuario_id = user.id; // por ejemplo, 2

    const url = `https://www.fancyplus.digital/api/signos/${usuario_id}`;
    const response = await fetch(url);

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Error API: ${text}`);
    }

    const data = await response.json();
    setSignos(data); // porque aquí ya es un objeto, no un array

  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};


  // 🔄 Actualización en tiempo real
  useEffect(() => {
    fetchSignos();
    const interval = setInterval(() => {
      fetchSignos();
    }, 5000); // cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchSignos();
  };

  if (loading) return <ActivityIndicator style={styles.center} size="large" color="#3b82f6" />;
  if (error) return (
    <View style={styles.center}>
      <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
    </View>
  );
  if (!signos) return (
    <View style={styles.center}>
      <Text>No hay datos disponibles</Text>
    </View>
  );

//    const handleEmergency = async () => {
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
   
         {/* HEADER SUPERIOR */}
         <BlurView intensity={50} tint="light" style={styles.header}>
           <Image source={require('../assets/logonegro.png')} style={styles.logo} />
           <Text style={styles.headerText}>Signos Vitales</Text>
         </BlurView>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />
        }
        scrollEventThrottle={16}
      >
        <View style={styles.container}>
          {/* Progreso visual (usando SPO2 como ejemplo) */}
          <View style={styles.progressContainer}>
            <AnimatedCircularProgress
              size={180}
              width={16}
              fill={signos?.spo2 ?? 0}
              tintColor="#D3406E"
              backgroundColor="#E6E6E6"
              rotation={-180}
              arcSweepAngle={270}
              lineCap="round"
            >
              {fill => <Text style={styles.progressText}>{Math.round(fill)}%</Text>}
            </AnimatedCircularProgress>
          </View>

          <Text style={{ textAlign: 'center', marginTop: 10 }}>
            Fecha: {signos?.timestamp ? new Date(signos.timestamp).toLocaleDateString('es-MX') : 'N/A'}
          </Text>

          {/* Datos vitales */}
          <BlurView intensity={50} tint="light" style={styles.dataBlock}>
            <View style={styles.vitalRow}>
              <Image
                source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }}
                style={styles.vitalIcon}
              />
              <Text style={styles.vitalText}>
                Frecuencia Cardíaca: {signos?.ritmo_cardiaco ?? 'N/A'} bpm
              </Text>
            </View>

            <View style={styles.vitalRow}>
              <Image
                source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }}
                style={styles.vitalIcon}
              />
              <Text style={styles.vitalText}>
                Oxigenación: {signos?.spo2 ?? 'N/A'}%
              </Text>
            </View>

            <View style={styles.vitalRow}>
              <Image
                source={{ uri: 'https://via.placeholder.com/40x30/fdcb6e/000000?text=T' }}
                style={styles.vitalIcon}
              />
              <Text style={styles.vitalText}>
                Temperatura: {signos?.temp_corporal ?? 'N/A'} °C
              </Text>
            </View>
          </BlurView>

          {/* Recomendaciones */}
          <View style={styles.recommendationsContainer}>
            <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
            <Text style={styles.recommendationText}>- Frecuencia cardíaca en reposo: 60-100 bpm.</Text>
            <Text style={styles.recommendationText}>- Oxigenación ideal: 95%-100%.</Text>
            <Text style={styles.recommendationText}>- Temperatura normal: 36.1°C a 37.2°C.</Text>
            <Text style={styles.recommendationText}>- Haz ejercicio, evita el estrés y mantente hidratado.</Text>
            <Image source={require('../assets/temp.jpg')} style={styles.infoImage} />
            <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
            <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
          </View>
        </View>
      </ScrollView>

     {/* NAV INFERIOR */}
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
    position: 'absolute', top: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: StatusBar.currentHeight, paddingHorizontal: 20, paddingBottom: 10,
    borderBottomLeftRadius: 10, borderBottomRightRadius: 10,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)', zIndex: 10
  },
  logo: { width: 60, height: 60, resizeMode: 'contain' },
  headerText: {
    flex: 1,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center'
  },
  menuIcon: { width: 30, height: 30, tintColor: '#000' },

  scrollContainer: {
    paddingBottom: 90,
    paddingTop: StatusBar.currentHeight + 80,
    alignItems: 'center'
  },
  container: {
  flex: 1,
  // backgroundColor: '#f3f4f6',  <-- QUITAR esta línea
  alignItems: 'center',
  width: '100%',
  paddingHorizontal: 20,
},

  saludoContainer: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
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
  iconImage: {
    width: 28,
    height: 28,
  },

  progressContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
  progressText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
dataBlock: {
  width: '90%',
  padding: 15,
  borderRadius: 15,
  marginTop: 20,
  backgroundColor: 'rgba(255, 255, 255, 0.3)', // Fondo translúcido
},
dateText: {
  textAlign: 'center',
  marginTop: 10,
  fontSize: 14,
  // color: '#000',
},


  vitalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  vitalIcon: {
    width: 40,
    height: 30,
    marginRight: 10,
    borderRadius: 5,
  },
  vitalText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },

  recommendationsContainer: {
    backgroundColor: '#ffffff',
    marginTop: 30,
    padding: 20,
    borderRadius: 15,
    width: '90%',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  recommendationsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2d3436',
  },
  recommendationText: {
    fontSize: 14,
    marginBottom: 6,
    color: '#636e72',
  },
  infoImage: {
    width: '100%',
    height: 250,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: 15,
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


  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
