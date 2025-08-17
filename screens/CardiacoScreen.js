// //screens/CardiacoScreen.js    
// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// export default function CardiacoScreen() {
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
//           <Text style={styles.title}>Ritmos Cardiacos</Text>
//         </View>

//         {/* Círculo con BPM */}
//         {/* <View style={styles.circle}>
//           <Text style={styles.bpmNumber}>064</Text>
//           <Text style={styles.bpmLabel}>BPM</Text>
//           <Text style={styles.bpmSubLabel}>Measuring heart rate</Text>
//         </View> */}

//         {/* Datos vitales */}
//         <View style={styles.dataBlock}>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Heart Rate: 72 bpm</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>SpO₂: 98%</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/fdcb6e/000000?text=R' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Respiration: 18 bpm</Text>
//           </View>
//           <Image source={require('../assets/grafica.png')} style={styles.arrow} />
//         </View>

//         {/* Sección de recomendaciones */}
//         <View style={styles.recommendationsContainer}>
//           <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
//           <Text style={styles.recommendationText}>
//             - Un ritmo cardíaco en reposo normal para adultos oscila entre 60 y 100 BPM.
//           </Text>
//           <Text style={styles.recommendationText}>
//             - Los atletas pueden tener pulsos en reposo inferiores a 60 BPM.
//           </Text>
//           <Text style={styles.recommendationText}>
//             - Es importante mantener un estilo de vida saludable con ejercicio regular y alimentación balanceada.
//           </Text>
//           <Text style={styles.recommendationText}>
//             - Consultar a un médico si se experimentan arritmias, mareos o palpitaciones frecuentes.
//           </Text>
// <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
// <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
// <Image source={require('../assets/respira.jpg')} style={styles.infoImage} />
//         </View>
        
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scrollContainer: {
//     paddingBottom: 30,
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
//   infoImage: {
//   width: '100%',
//   height: 250,         // Puedes ajustar esto según el tamaño natural de la imagen
//   resizeMode: 'contain',
//   alignSelf: 'center',
//   marginTop: 15,
// },

//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   circle: {
//     width: 160,
//     height: 160,
//     borderRadius: 80,
//     borderWidth: 8,
//     borderColor: '#f06292',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginVertical: 20,
//   },
//   bpmNumber: {
//     fontSize: 32,
//     fontWeight: 'bold',
//   },
//   bpmLabel: {
//     fontSize: 14,
//     color: 'gray',
//   },
//   bpmSubLabel: {
//     fontSize: 12,
//     color: 'gray',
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
//   graphImage: {
//     width: '100%',
//     height: 150,
//     marginTop: 15,
//     borderRadius: 10,
//     resizeMode: 'contain',
//   },
//   graphCaption: {
//     fontSize: 12,
//     color: '#555',
//     textAlign: 'center',
//     marginTop: 5,
//   },
//   arrow: {
//   width: '100%',    // ancho completo del contenedor padre (el bloque de datos)
//   height: 400,      // ajusta la altura a tu gusto
//   resizeMode: 'contain',  // para que la imagen no se deforme
//   // marginTop: 1,
//   borderRadius: 10,
// },
// });













// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, ActivityIndicator
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { AnimatedCircularProgress } from 'react-native-circular-progress';

// export default function CardiacoScreen() {
//   const navigation = useNavigation();
//   const [ritmos, setRitmos] = useState([]);
//   const [ultimoRitmo, setUltimoRitmo] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [userName, setUserName] = useState('');

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const userSessionRaw = await AsyncStorage.getItem('userSession');
//         if (!userSessionRaw) {
//           setError('Usuario no autenticado');
//           setLoading(false);
//           return;
//         }

//         const user = JSON.parse(userSessionRaw);
//         setUserName(user.nombre || '');
//         const usuario_id = user.id;

//         // Fetch ritmos (array)
//         const resRitmos = await fetch(`https://www.fancyplus.digital/api/ritmos/${usuario_id}`);
//         if (!resRitmos.ok) {
//           const text = await resRitmos.text();
//           throw new Error(`Error API ritmos: ${text}`);
//         }
//         const dataRitmos = await resRitmos.json();
//         setRitmos(dataRitmos);

//         // Fetch último registro completo
//         const resUltimo = await fetch(`https://www.fancyplus.digital/api/signos/${usuario_id}`);
//         if (!resUltimo.ok) {
//           const text = await resUltimo.text();
//           throw new Error(`Error API signos: ${text}`);
//         }
//         const dataUltimo = await resUltimo.json();
//         setUltimoRitmo(dataUltimo);

//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) return <ActivityIndicator style={styles.center} size="large" color="#004c8c" />;
//   if (error) return (
//     <View style={styles.center}>
//       <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
//     </View>
//   );
//   if (!ultimoRitmo) return (
//     <View style={styles.center}>
//       <Text>No hay datos disponibles</Text>
//     </View>
//   );

//   // Para la gráfica puedes usar el último ritmo del array o el primero (depende de orden)
//   // Aquí uso el primero (más reciente) si existe:
//   const ritmoGrafica = ritmos.length > 0 ? ritmos[0].ritmo_cardiaco : 0;
//   const fechaGrafica = ritmos.length > 0 ? new Date(ritmos[0].fecha_hora).toLocaleString() : '';

//   return (
//     <ScrollView contentContainerStyle={styles.scrollContainer}>
//       <View style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <View>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>{userName || 'Usuario'}!</Text>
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
//           <Text style={styles.title}>Ritmos Cardiacos</Text>
//         </View>

//         {/* Progreso (ritmo cardíaco visual, de /ritmos) */}
//         <View style={styles.progressContainer}>
//           <AnimatedCircularProgress
//             size={180}
//             width={16}
//             fill={ritmoGrafica}
//             tintColor="#D3406E"
//             backgroundColor="#E6E6E6"
//             rotation={-180}
//             arcSweepAngle={270}
//             lineCap="round"
//           >
//             {fill => <Text style={styles.progressText}>{Math.round(fill)} bpm</Text>}
//           </AnimatedCircularProgress>
//           <Text style={{ marginTop: 8, fontSize: 14, color: '#555' }}>
//             {fechaGrafica}
//           </Text>
//         </View>

//         {/* Datos vitales (del último registro completo /signos) */}
//         <View style={styles.dataBlock}>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Heart Rate: {ultimoRitmo?.ritmo_cardiaco ?? 'N/A'} bpm</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>SpO₂: {ultimoRitmo?.oxigenacion ?? ultimoRitmo?.oxigeno ?? 'N/A'}%</Text>
//           </View>
//           {/* <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/fdcb6e/000000?text=R' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Respiración: {ultimoRitmo?.respiracion ?? 'N/A'} bpm</Text>
//           </View> */}
//         </View>

//         {/* Recomendaciones */}
//         <View style={styles.recommendationsContainer}>
//           <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
//           <Text style={styles.recommendationText}>
//             - Un ritmo cardíaco en reposo normal para adultos oscila entre 60 y 100 BPM.
//           </Text>
//           <Text style={styles.recommendationText}>
//             - Los atletas pueden tener pulsos en reposo inferiores a 60 BPM.
//           </Text>
//           <Text style={styles.recommendationText}>
//             - Es importante mantener un estilo de vida saludable con ejercicio regular y alimentación balanceada.
//           </Text>
//           <Text style={styles.recommendationText}>
//             - Consultar a un médico si se experimentan arritmias, mareos o palpitaciones frecuentes.
//           </Text>
//           <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
//           <Image source={require('../assets/respira.jpg')} style={styles.infoImage} />
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scrollContainer: { paddingBottom: 30 },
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
//   iconImage: {
//     width: 28,
//     height: 28,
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
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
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
//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });
















// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, ActivityIndicator, Dimensions
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { AnimatedCircularProgress } from 'react-native-circular-progress';
// import { LineChart } from 'react-native-chart-kit';

// export default function CardiacoScreen() {
//   const navigation = useNavigation();
//   const [ritmos, setRitmos] = useState([]);
//   const [ultimoRitmo, setUltimoRitmo] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [userName, setUserName] = useState('');
//   const [chartKey, setChartKey] = useState(0); // Para reiniciar animación

//   const fetchData = async () => {
//   setLoading(true); // asegúrate de mostrar el loader en cada refresh
//   try {
//     const userSessionRaw = await AsyncStorage.getItem('userSession');
//     if (!userSessionRaw) {
//       setError('Usuario no autenticado');
//       setLoading(false);
//       return;
//     }

//     const user = JSON.parse(userSessionRaw);
//     setUserName(user.nombre || '');
//     const usuario_id = user.id;

//     const resRitmos = await fetch(`https://www.fancyplus.digital/api/ritmos/${usuario_id}`);
//     if (!resRitmos.ok) throw new Error(`Error API ritmos: ${await resRitmos.text()}`);
//     const dataRitmos = await resRitmos.json();
//     setRitmos(dataRitmos);

//     const resUltimo = await fetch(`https://www.fancyplus.digital/api/signos/${usuario_id}`);
//     if (!resUltimo.ok) throw new Error(`Error API signos: ${await resUltimo.text()}`);
//     const dataUltimo = await resUltimo.json();
//     setUltimoRitmo(dataUltimo);

//     setChartKey(prev => prev + 1); // reiniciar animación
//   } catch (err) {
//     setError(err.message);
//   } finally {
//     setLoading(false);
//   }
// };

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const userSessionRaw = await AsyncStorage.getItem('userSession');
//         if (!userSessionRaw) {
//           setError('Usuario no autenticado');
//           setLoading(false);
//           return;
//         }

//         const user = JSON.parse(userSessionRaw);
//         setUserName(user.nombre || '');
//         const usuario_id = user.id;

//         // Fetch ritmos
//         const resRitmos = await fetch(`https://www.fancyplus.digital/api/ritmos/${usuario_id}`);
//         if (!resRitmos.ok) {
//           const text = await resRitmos.text();
//           throw new Error(`Error API ritmos: ${text}`);
//         }
//         const dataRitmos = await resRitmos.json();
//         setRitmos(dataRitmos);

//         // Fetch último registro
//         const resUltimo = await fetch(`https://www.fancyplus.digital/api/signos/${usuario_id}`);
//         if (!resUltimo.ok) {
//           const text = await resUltimo.text();
//           throw new Error(`Error API signos: ${text}`);
//         }
//         const dataUltimo = await resUltimo.json();
//         setUltimoRitmo(dataUltimo);

//         // Reiniciar animación con delay
//         setChartKey(prev => prev + 1);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) return <ActivityIndicator style={styles.center} size="large" color="#004c8c" />;
//   if (error) return (
//     <View style={styles.center}>
//       <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
//     </View>
//   );
//   if (!ultimoRitmo) return (
//     <View style={styles.center}>
//       <Text>No hay datos disponibles</Text>
//     </View>
//   );

//   const ritmosRecientes = ritmos.slice(0, 10).reverse();

//   const data = {
//     labels: ritmosRecientes.map((r, index) =>
//   index % 2 === 0 ? new Date(r.fecha_hora).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''
// ),
//     datasets: [{
//       data: ritmosRecientes.map(r => r.ritmo_cardiaco),
//       color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
//       strokeWidth: 3,
//     }],
//     legend: ["Ritmo cardíaco (bpm)"],
//   };

//   const screenWidth = Dimensions.get('window').width;

//   return (
//     <ScrollView contentContainerStyle={styles.scrollContainer}>
//       <View style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//         {/* <View style={{ marginBottom: 10 }}>
//   <TouchableOpacity
//     onPress={fetchData}
//     style={{
//       backgroundColor: '#D3406E',
//       paddingHorizontal: 20,
//       paddingVertical: 10,
//       borderRadius: 10,
//       alignSelf: 'center',
//     }}
//   >
//     <Text style={{ color: 'white', fontWeight: 'bold' }}>🔄 Refrescar</Text>
//   </TouchableOpacity>
// </View> */}

//           <View>
//             <Text style={styles.greeting}>Hola,</Text>
//             <Text style={styles.name}>{userName || 'Usuario'}!</Text>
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
//           <Text style={styles.title}>Ritmos Cardiacos</Text>
//         </View>

//         {/* Progreso (ritmo cardíaco visual) */}
//         <View style={styles.progressContainer}>
//           <AnimatedCircularProgress
//             size={180}
//             width={16}
//             fill={ritmos.length > 0 ? ritmos[0].ritmo_cardiaco : 0}
//             tintColor="#D3406E"
//             backgroundColor="#E6E6E6"
//             rotation={-180}
//             arcSweepAngle={270}
//             lineCap="round"
//           >
//             {fill => <Text style={styles.progressText}>{Math.round(fill)} bpm</Text>}
//           </AnimatedCircularProgress>
//           <Text style={{ marginTop: 8, fontSize: 14, color: '#555' }}>
//             {ritmos.length > 0 ? new Date(ritmos[0].timestamp).toLocaleString('es-MX', {
//               day: '2-digit',
//     month: '2-digit',
//     year: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit'
//             }) : ''}
//           </Text>
//         </View>
//         <View style={{ marginBottom: 10 }}>
//   <TouchableOpacity
//     onPress={fetchData}
//     style={{
//       backgroundColor: '#D3406E',
//       paddingHorizontal: 20,
//       paddingVertical: 10,
//       borderRadius: 10,
//       alignSelf: 'center',
//     }}
//   >
//     <Text style={{ color: 'white', fontWeight: 'bold' }}>🔄 Refrescar</Text>
//   </TouchableOpacity>
// </View>
//         {/* Datos vitales */}
//         <View style={styles.dataBlock}>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Heart Rate: {ultimoRitmo?.ritmo_cardiaco ?? 'N/A'} bpm</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>SpO₂: {ultimoRitmo?.spo2 ?? 'N/A'}%</Text>
//           </View>
//         </View>

//         {/* Gráfica animada */}
//       {/* Gráfica animada con scroll horizontal */}
// <View style={{ marginTop: 20, width: '100%' }}>
//   <Text style={{ textAlign: 'center', fontSize: 16, fontWeight: 'bold', marginBottom: 10 }}>
//     Ritmo Cardíaco Histórico
//   </Text>
//   <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//     <LineChart
//       key={chartKey} // Forzar animación
//       data={{
//         labels: ritmosRecientes.map((r, index) =>
//           index % 1 === 0
//             ? new Date(r.timestamp).toLocaleString('es-MX', { hour: '2-digit', minute: '2-digit' })
//             : ''
//         ),
//         datasets: [
//           {
//             data: ritmosRecientes.map(r => r.ritmo_cardiaco),
//             color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
//             strokeWidth: 3,
//           },
//         ],
//         // legend: ['Ritmo cardíaco (bpm)'],
//       }}
//       width={screenWidth * 0.99} // 👈 Doble para scroll horizontal
//       height={230}
//       chartConfig={{
//         backgroundColor: '#f3f4f6',
//         backgroundGradientFrom: '#f3f4f6',
//         backgroundGradientTo: '#f3f4f6',
//         decimalPlaces: 0,
//         color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
//         labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
//         style: { borderRadius: 16 },
//         propsForLabels: {
//           fontSize: 10,
//           rotation: 30,
//           yOffset: 10,
//         },
//         propsForDots: {
//           r: '6',
//           strokeWidth: '3',
//           stroke: '#D3406E',
//         },
//       }}
//       bezier
//       style={{
//         borderRadius: 16,
//         marginRight: 16,
//       }}
//       withShadow={false}
//       withInnerLines={false}
//       withOuterLines={false}
//     />
//   </ScrollView>
// </View>

//          {/* Recomendaciones */}
//          <View style={styles.recommendationsContainer}>
//            <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
//            <Text style={styles.recommendationText}>
//              - Un ritmo cardíaco en reposo normal para adultos oscila entre 60 y 100 BPM.
//            </Text>
//            <Text style={styles.recommendationText}>
//              - Los atletas pueden tener pulsos en reposo inferiores a 60 BPM.
//            </Text>
//            <Text style={styles.recommendationText}>
//              - Es importante mantener un estilo de vida saludable con ejercicio regular y alimentación balanceada.
//            </Text>
//            <Text style={styles.recommendationText}>
//              - Consultar a un médico si se experimentan arritmias, mareos o palpitaciones frecuentes.
//            </Text>
//            <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
//            <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
//            <Image source={require('../assets/respira.jpg')} style={styles.infoImage} />
//          </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scrollContainer: { paddingBottom: 30 },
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
//   iconImage: {
//     width: 28,
//     height: 28,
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
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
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
//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

















// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, ActivityIndicator, Dimensions, StatusBar
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { AnimatedCircularProgress } from 'react-native-circular-progress';
// import { LineChart } from 'react-native-chart-kit';
// import { BlurView } from 'expo-blur';
// import { LinearGradient } from 'expo-linear-gradient';
// import { RefreshControl } from 'react-native';

// export default function CardiacoScreen() {
//   const navigation = useNavigation();
//   const [ritmos, setRitmos] = useState([]);
//   const [ultimoRitmo, setUltimoRitmo] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [userName, setUserName] = useState('');
//   const [chartKey, setChartKey] = useState(0);
//   const [scrolled, setScrolled] = useState(false);
// const [refreshing, setRefreshing] = useState(false);

// const onRefresh = async () => {
//   setRefreshing(true);
//   await fetchData();  // reutiliza tu fetchData
//   setRefreshing(false);
// };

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

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const userSessionRaw = await AsyncStorage.getItem('userSession');
//       if (!userSessionRaw) {
//         setError('Usuario no autenticado');
//         setLoading(false);
//         return;
//       }

//       const user = JSON.parse(userSessionRaw);
//       setUserName(user.nombre || '');
//       const usuario_id = user.id;

//       const resRitmos = await fetch(`https://www.fancyplus.digital/api/ritmos/${usuario_id}`);
//       if (!resRitmos.ok) throw new Error(await resRitmos.text());
//       const dataRitmos = await resRitmos.json();
//       setRitmos(dataRitmos);

//       const resUltimo = await fetch(`https://www.fancyplus.digital/api/signos/${usuario_id}`);
//       if (!resUltimo.ok) throw new Error(await resUltimo.text());
//       const dataUltimo = await resUltimo.json();
//       setUltimoRitmo(dataUltimo);

//       setChartKey(prev => prev + 1);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   if (loading) return <ActivityIndicator style={styles.center} size="large" color="#3b82f6" />;
//   if (error) return <View style={styles.center}><Text style={{ color: 'red' }}>{error}</Text></View>;
//   if (!ultimoRitmo) return <View style={styles.center}><Text>No hay datos disponibles</Text></View>;

//   const ritmosRecientes = ritmos.slice(0, 10).reverse();
//   const screenWidth = Dimensions.get('window').width;
//   const handleEmergency = () => {
//     navigation.navigate('Emergencia');
//   };
//   return (
//     <LinearGradient
//       colors={['#9333ea', '#6366f1', '#3b82f6']}
//       start={{ x: 0, y: 1 }}
//       end={{ x: 1, y: 0 }}
//       style={styles.gradient}
//     >
//       <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

//       {/* HEADER SUPERIOR */}
//       <BlurView intensity={50} tint="light" style={styles.header}>
//         <Image source={require('../assets/logonegro.png')} style={styles.logo} />
//         <Text style={styles.headerText}>Ritmos Cardiacos</Text>
//         {/* <TouchableOpacity onPress={handleLogout}>
//           <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
//         </TouchableOpacity> */}
//       </BlurView>

//      <ScrollView
//   contentContainerStyle={styles.scrollContainer}
//   onScroll={(e) => setScrolled(e.nativeEvent.contentOffset.y > 50)}
//   scrollEventThrottle={16}
//   refreshControl={
//     <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />
//   }
// >
//         <View style={styles.container}>
//           {/* Progreso (ritmo cardíaco visual) */}
//         <View style={styles.progressContainer}>
//           <AnimatedCircularProgress
//             size={180}
//             width={16}
//             fill={ritmos.length > 0 ? ritmos[0].ritmo_cardiaco : 0}
//             tintColor="#D3406E"
//             backgroundColor="#E6E6E6"
//             rotation={-180}
//             arcSweepAngle={270}
//             lineCap="round"
//           >
//             {fill => <Text style={styles.progressText}>{Math.round(fill)} bpm</Text>}
//           </AnimatedCircularProgress>
//        <Text style={{ marginTop: 8, fontSize: 14, color: '#000' }}>
//   {ritmos.length > 0 ? new Date(ritmos[0].timestamp).toLocaleString('es-MX', {
//     day: '2-digit',
//     month: '2-digit',
//     year: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit'
//   }) : ''}
// </Text>
//         </View>
//         {/* <View style={{ marginBottom: 10 }}>
//   <TouchableOpacity
//     onPress={fetchData}
//     style={{
//       backgroundColor: '#D3406E',
//       paddingHorizontal: 20,
//       paddingVertical: 10,
//       borderRadius: 10,
//       alignSelf: 'center',
//     }}
//   >
//     <Text style={{ color: 'white', fontWeight: 'bold' }}>🔄 Refrescar</Text>
//   </TouchableOpacity>
// </View> */}
//         {/* Datos vitales */}
//         <View style={styles.dataBlock}>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>Heart Rate: {ultimoRitmo?.ritmo_cardiaco ?? 'N/A'} bpm</Text>
//           </View>
//           <View style={styles.vitalRow}>
//             <Image source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }} style={styles.vitalIcon} />
//             <Text style={styles.vitalText}>SpO₂: {ultimoRitmo?.spo2 ?? 'N/A'}%</Text>
//           </View>
//         </View>

//         {/* Gráfica animada */}
//       {/* Gráfica animada con scroll horizontal */}
// <View style={{ marginTop: 20, width: '100%' }}>
//   <Text style={{ textAlign: 'center', fontSize: 16, fontWeight: 'bold', marginBottom: 10 }}>
//     Ritmo Cardíaco Histórico
//   </Text>
//   <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//     <LineChart
//       key={chartKey} // Forzar animación
//       data={{
//         labels: ritmosRecientes.map((r, index) =>
//           index % 1 === 0
//             ? new Date(r.timestamp).toLocaleString('es-MX', { hour: '2-digit', minute: '2-digit' })
//             : ''
//         ),
//         datasets: [
//           {
//             data: ritmosRecientes.map(r => r.ritmo_cardiaco),
//             color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
//             strokeWidth: 3,
//           },
//         ],
//         // legend: ['Ritmo cardíaco (bpm)'],
//       }}
//       width={screenWidth * 0.99} // 👈 Doble para scroll horizontal
//       height={230}
//       chartConfig={{
//         backgroundColor: '#f3f4f6',
//         backgroundGradientFrom: '#f3f4f6',
//         backgroundGradientTo: '#f3f4f6',
//         decimalPlaces: 0,
//         color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
//         labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
//         style: { borderRadius: 16 },
//         propsForLabels: {
//           fontSize: 10,
//           rotation: 30,
//           yOffset: 10,
//         },
//         propsForDots: {
//           r: '6',
//           strokeWidth: '3',
//           stroke: '#D3406E',
//         },
//       }}
//       bezier
//       style={{
//         borderRadius: 16,
//         marginRight: 16,
//       }}
//       withShadow={false}
//       withInnerLines={false}
//       withOuterLines={false}
//     />
//   </ScrollView>
// </View>

//          {/* Recomendaciones */}
// <View style={styles.recommendationsContainer}>
//   <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
//   <Text style={styles.recommendationText}>- Ritmo normal en reposo: 60-100 BPM</Text>
//   <Text style={styles.recommendationText}>- Atletas: menos de 60 BPM</Text>
//   <Text style={styles.recommendationText}>- Mantén ejercicio y dieta saludable</Text>
//   <Text style={styles.recommendationText}>- Consulta al médico si hay mareos o arritmias</Text>

//   {/* Imágenes adicionales */}
//   <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
//   <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
//   <Image source={require('../assets/respira.jpg')} style={styles.infoImage} />
// </View>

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
//   header: {
//     position: 'absolute', top: 0, left: 0, right: 0,
//     flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
//     paddingTop: StatusBar.currentHeight, paddingHorizontal: 20, paddingBottom: 10,
//     borderBottomLeftRadius: 10, borderBottomRightRadius: 10,
//     borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)', zIndex: 10
//   },
//   logo: { width: 60, height: 60, resizeMode: 'contain' },
//   headerText: { flex: 1, fontSize: 22, fontWeight: 'bold', color: '#000', textAlign: 'center' },
//   menuIcon: { width: 30, height: 30, tintColor: '#000' },
//   scrollContainer: { paddingBottom: 90, paddingTop: StatusBar.currentHeight + 80 },
//   container: { flex: 1, alignItems: 'center' },
//   center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   progressContainer: { marginVertical: 20, alignItems: 'center' },
//   progressText: { fontSize: 32, fontWeight: 'bold', color: '#000' },
//   refreshButton: { backgroundColor: '#D3406E', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10, marginBottom: 20 },
//   dataBlock: { marginTop: 10, width: '90%' },
//   vitalText: { fontSize: 16, fontWeight: '600', marginBottom: 10, color: '#000' },
//   floatingNav: {
//     position: 'absolute', top: 0, left: 0, right: 0, paddingVertical: 12, paddingHorizontal: 20,
//     backgroundColor: 'rgba(255,255,255,0.3)', borderBottomWidth: 1, borderColor: 'rgba(255,255,255,0.4)',
//     zIndex: 20
//   },
//   floatingNavText: { fontSize: 16, fontWeight: 'bold', color: '#000' },
//   recommendationsContainer: {
//     backgroundColor: '#fff', marginTop: 30, padding: 20, borderRadius: 15, width: '90%',
//     shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 5
//   },
//   recommendationsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#2d3436' },
//   recommendationText: { fontSize: 14, marginBottom: 6, color: '#636e72' },
//  bottomNav: {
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

//   infoImage: {
//   width: '100%',
//   height: 250,
//   resizeMode: 'contain',
//   alignSelf: 'center',
//   marginTop: 15,
// },

//   navIcon: { width: 30, height: 30, resizeMode: 'contain' }
// });



import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, ActivityIndicator, Dimensions, StatusBar, RefreshControl
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { LineChart } from 'react-native-chart-kit';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';
import { Alert } from 'react-native';
import * as Location from 'expo-location';

export default function CardiacoScreen() {
  const navigation = useNavigation();
  const [ritmos, setRitmos] = useState([]);
  const [ultimoRitmo, setUltimoRitmo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userName, setUserName] = useState('');
  const [chartKey, setChartKey] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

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

  const fetchData = async () => {
    setLoading(true);
    try {
      const userSessionRaw = await AsyncStorage.getItem('userSession');
      if (!userSessionRaw) {
        setError('Usuario no autenticado');
        setLoading(false);
        return;
      }

      const user = JSON.parse(userSessionRaw);
      setUserName(user.nombre || '');
      const usuario_id = user.id;

      // === Ritmos ===
      const resRitmos = await fetch(`https://www.fancyplus.digital/api/ritmos/${usuario_id}`);
      if (!resRitmos.ok) throw new Error(await resRitmos.text());
      let dataRitmos = await resRitmos.json();

      // Limpieza de datos: quitar entradas inválidas
      dataRitmos = dataRitmos
        .filter(r => Number.isFinite(Number(r.ritmo_cardiaco)) && !!r.timestamp)
        .map(r => ({
          ...r,
          ritmo_cardiaco: Number(r.ritmo_cardiaco),
          timestamp: new Date(r.timestamp).toISOString(),
        }));

      setRitmos(dataRitmos);

      // === Último ritmo ===
      const resUltimo = await fetch(`https://www.fancyplus.digital/api/signos/${usuario_id}`);
      if (!resUltimo.ok) throw new Error(await resUltimo.text());
      let dataUltimo = await resUltimo.json();

      if (dataUltimo && Number.isFinite(Number(dataUltimo.ritmo_cardiaco))) {
        dataUltimo.ritmo_cardiaco = Number(dataUltimo.ritmo_cardiaco);
      } else {
        dataUltimo.ritmo_cardiaco = 0;
      }
      setUltimoRitmo(dataUltimo);

      setChartKey(prev => prev + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <ActivityIndicator style={styles.center} size="large" color="#3b82f6" />;
  if (error) return <View style={styles.center}><Text style={{ color: 'red' }}>{error}</Text></View>;
  if (!ultimoRitmo) return <View style={styles.center}><Text>No hay datos disponibles</Text></View>;

  // Asegurar datos válidos para el gráfico
  const ritmosRecientes = ritmos
    .slice(0, 10)
    .reverse()
    .map(r => ({
      ...r,
      ritmo_cardiaco: Number.isFinite(Number(r.ritmo_cardiaco)) ? Number(r.ritmo_cardiaco) : 0,
      timestamp: new Date(r.timestamp).toString() !== "Invalid Date"
        ? r.timestamp
        : new Date().toISOString(),
    }));

  const screenWidth = Dimensions.get('window').width;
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

  return (
    <LinearGradient
      colors={['#9333ea', '#6366f1', '#3b82f6']}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradient}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* HEADER */}
      <BlurView intensity={50} tint="light" style={styles.header}>
        <Image source={require('../assets/logonegro.png')} style={styles.logo} />
        <Text style={styles.headerText}>Ritmos Cardiacos</Text>
      </BlurView>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        onScroll={(e) => setScrolled(e.nativeEvent.contentOffset.y > 50)}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />
        }
      >
        <View style={styles.container}>
          {/* Indicador circular */}
          <View style={styles.progressContainer}>
            <AnimatedCircularProgress
              size={180}
              width={16}
              fill={ritmos.length > 0 ? ritmos[0].ritmo_cardiaco : 0}
              tintColor="#D3406E"
              backgroundColor="#E6E6E6"
              rotation={-180}
              arcSweepAngle={270}
              lineCap="round"
            >
              {fill => <Text style={styles.progressText}>{Math.round(fill)} bpm</Text>}
            </AnimatedCircularProgress>
            <Text style={{ marginTop: 8, fontSize: 14, color: '#000' }}>
              {ritmos.length > 0 ? new Date(ritmos[0].timestamp).toLocaleString('es-MX', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              }) : ''}
            </Text>
          </View>

          {/* Datos vitales */}
          <View style={styles.dataBlock}>
            <View style={styles.vitalRow}>
              <Image source={{ uri: 'https://via.placeholder.com/40x30/00b894/ffffff?text=HR' }} style={styles.vitalIcon} />
              <Text style={styles.vitalText}>Heart Rate: {ultimoRitmo?.ritmo_cardiaco ?? 'N/A'} bpm</Text>
            </View>
            <View style={styles.vitalRow}>
              <Image source={{ uri: 'https://via.placeholder.com/40x30/0984e3/ffffff?text=O2' }} style={styles.vitalIcon} />
              <Text style={styles.vitalText}>SpO₂: {ultimoRitmo?.spo2 ?? 'N/A'}%</Text>
            </View>
          </View>

          {/* Gráfica */}
          <View style={{ marginTop: 20, width: '100%' }}>
            <Text style={{ textAlign: 'center', fontSize: 16, fontWeight: 'bold', marginBottom: 10 }}>
              Ritmo Cardíaco Histórico
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <LineChart
                key={chartKey}
                data={{
                  labels: ritmosRecientes.map(r =>
                    new Date(r.timestamp).toLocaleString('es-MX', { hour: '2-digit', minute: '2-digit' })
                  ),
                  datasets: [
                    {
                      data: ritmosRecientes.map(r => r.ritmo_cardiaco),
                      color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
                      strokeWidth: 3,
                    },
                  ],
                }}
                width={screenWidth * 0.99}
                height={230}
                chartConfig={{
                  backgroundColor: '#f3f4f6',
                  backgroundGradientFrom: '#f3f4f6',
                  backgroundGradientTo: '#f3f4f6',
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                  style: { borderRadius: 16 },
                  propsForLabels: {
                    fontSize: 10,
                    rotation: 30,
                    yOffset: 10,
                  },
                  propsForDots: {
                    r: '6',
                    strokeWidth: '3',
                    stroke: '#D3406E',
                  },
                }}
                bezier
                style={{
                  borderRadius: 16,
                  marginRight: 16,
                }}
                withShadow={false}
                withInnerLines={false}
                withOuterLines={false}
              />
            </ScrollView>
          </View>
          {/* Recomendaciones */}
<View style={styles.recommendationsContainer}>
  <Text style={styles.recommendationsTitle}>💡 Recomendaciones</Text>
  <Text style={styles.recommendationText}>- Ritmo normal en reposo: 60-100 BPM</Text>
  <Text style={styles.recommendationText}>- Atletas: menos de 60 BPM</Text>
  <Text style={styles.recommendationText}>- Mantén ejercicio y dieta saludable</Text>
  <Text style={styles.recommendationText}>- Consulta al médico si hay mareos o arritmias</Text>

  {/* Imágenes adicionales */}
  <Image source={require('../assets/frec.jpg')} style={styles.infoImage} />
  <Image source={require('../assets/satu.jpg')} style={styles.infoImage} />
  <Image source={require('../assets/respira.jpg')} style={styles.infoImage} />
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
  headerText: { flex: 1, fontSize: 22, fontWeight: 'bold', color: '#000', textAlign: 'center' },
  menuIcon: { width: 30, height: 30, tintColor: '#000' },
  scrollContainer: { paddingBottom: 90, paddingTop: StatusBar.currentHeight + 80 },
  container: { flex: 1, alignItems: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  progressContainer: { marginVertical: 20, alignItems: 'center' },
  progressText: { fontSize: 32, fontWeight: 'bold', color: '#000' },
  refreshButton: { backgroundColor: '#D3406E', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10, marginBottom: 20 },
  dataBlock: { marginTop: 10, width: '90%' },
  vitalText: { fontSize: 16, fontWeight: '600', marginBottom: 10, color: '#000' },
  floatingNav: {
    position: 'absolute', top: 0, left: 0, right: 0, paddingVertical: 12, paddingHorizontal: 20,
    backgroundColor: 'rgba(255,255,255,0.3)', borderBottomWidth: 1, borderColor: 'rgba(255,255,255,0.4)',
    zIndex: 20
  },
  floatingNavText: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  recommendationsContainer: {
    backgroundColor: '#fff', marginTop: 30, padding: 20, borderRadius: 15, width: '90%',
    shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 5
  },
  recommendationsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#2d3436' },
  recommendationText: { fontSize: 14, marginBottom: 6, color: '#636e72' },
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

  infoImage: {
  width: '100%',
  height: 250,
  resizeMode: 'contain',
  alignSelf: 'center',
  marginTop: 15,
},

  navIcon: { width: 30, height: 30, resizeMode: 'contain' }
});