// //screens/PosturaScreen.js    
// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// export default function PosturaScreen() {
//   const navigation = useNavigation();

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Encabezado azul */}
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

//       {/* Estado de postura */}
//       <View style={styles.section}>
//         <View style={styles.titleContainer}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//           </TouchableOpacity>
//           <Text style={styles.title}>Estado de postura</Text>
//         </View>
//         <Image
//           source={require('../assets/grafi.png')}
//           style={styles.postureImage}
//           resizeMode="contain"
//         />
//         <View style={styles.textBox}>
//           <Image
//             source={require('../assets/noti.png')}
//             style={styles.postureImage}
//             resizeMode="contain"
//           />
//         </View>
//       </View>

      // {/* Corrección de postura */}
      // <View style={styles.section}>
      //   <View style={styles.titleContainer}>
      //     <Text style={styles.title}>Notas Importantes</Text>
      //   </View>
      //   <Image
      //     source={require('../assets/postur.png')}
      //     style={styles.postureImage}
      //     resizeMode="contain"
      //   />
      //   <View style={styles.textBox}>
      //     <Text style={[styles.text, { textAlign: 'justify' }]}>
      //       Flexionar la cabeza hacia delante al utilizar un teléfono móvil afecta a tu columna vertebral causando dolor cervical. Al llevar la cabeza hacia delante 15 grados respecto a la posición neutra el peso de tu cabeza asciende de 5 kilos a 12 kg (466 gramos por cada grado que la cabeza se mueve hacia delante!). Este sobrepeso de la cabeza afecta directamente al cuello causando distintos síntomas.
      //     </Text>
      //     <Text style={[styles.text, { textAlign: 'justify' }]}>
      //       Los principales síntomas incluyen:
      //     </Text>
      //     <Text style={[styles.text, { textAlign: 'justify' }]}>
      //       • <Text style={{ fontWeight: 'bold' }}>Cuello rígido:</Text> Dificultad para mover el cuello, pérdida de rango de movimiento y tensión cervical.
      //     </Text>
      //     <Text style={[styles.text, { textAlign: 'justify' }]}>
      //       • <Text style={{ fontWeight: 'bold' }}>Dolor localizado:</Text> Puede mantenerse en un área del cuello o irradiar hacia el brazo, el hombro o la cabeza.
      //     </Text>
      //     <Text style={[styles.text, { textAlign: 'justify' }]}>
      //       • <Text style={{ fontWeight: 'bold' }}>Debilidad muscular:</Text> En hombros, trapecio, romboides y rotadores externos.
      //     </Text>
      //     <Text style={[styles.text, { textAlign: 'justify' }]}>
      //       • <Text style={{ fontWeight: 'bold' }}>Dolor de cabeza tensional:</Text> La tensión de la musculatura suboccipital puede producirlo.
      //     </Text>
      //   </View>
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
//   section: {
//     width: '90%',
//     marginBottom: 30,
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 15,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,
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
//   postureImage: {
//     width: '100%',
//     height: 220,
//     borderRadius: 10,
//   },
//   textBox: {
//     marginTop: 15,
//     backgroundColor: '#f0f0f0',
//     borderRadius: 10,
//     padding: 12,
//   },
//   text: {
//     fontSize: 14,
//     marginBottom: 8,
//     lineHeight: 20,
//   },
// });













// import React, { useEffect, useState } from 'react';
//screens/PosturaScreen.js 
// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, Image, ScrollView, ActivityIndicator, Dimensions, TouchableOpacity,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';
// import { LineChart } from 'react-native-chart-kit';

// export default function PosturaScreen() {
//   const navigation = useNavigation();
//   const [posturas, setPosturas] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [userName, setUserName] = useState('');

  
//   useEffect(() => {
//     const fetchPosturas = async () => {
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

//         const res = await axios.get(`https://www.fancyplus.digital/api/postura/${usuario_id}`);
//         if (res.status !== 200) {
//           setError('No hay datos de postura');
//           setPosturas([]);
//         } else {
//           setPosturas([res.data]);
//         }
//       } catch (err) {
//         setError('Error al obtener datos de postura');
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPosturas();
//   }, []);

//   if (loading) {
//     return <ActivityIndicator size="large" color="#0984e3" style={styles.center} />;
//   }

//   if (error) {
//     return (
//       <View style={styles.center}>
//         <Text style={{ color: 'red', fontSize: 16, textAlign: 'center' }}>{error}</Text>
//       </View>
//     );
//   }

//   if (posturas.length === 0) {
//     return (
//       <View style={styles.center}>
//         <Text>No hay datos de postura disponibles.</Text>
//       </View>
//     );
//   }

//   const datosGrafica = posturas.map(p => (p.postura.toLowerCase() === 'buena' ? 1 : 0));

//   const etiquetas = posturas.map(p =>
//     new Date(p.timestamp).toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit' })
//   );

//   const screenWidth = Dimensions.get('window').width;

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.greeting}>Hola,</Text>
//           <Text style={styles.name}>{userName || 'Usuario'}!</Text>
//         </View>
//         <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//           <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//         </TouchableOpacity>
//       </View>

//       {/* Título y flecha atrás */}
//       <View style={styles.titleContainer}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//         </TouchableOpacity>
//         <Text style={styles.title}>Evolución de la Postura</Text>
//       </View>

//       {/* Gráfica */}
//       <LineChart
//         data={{
//           labels: etiquetas,
//           datasets: [
//             {
//               data: datosGrafica,
//               color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
//               strokeWidth: 3,
//             },
//           ],
//           legend: ['Postura (0=Mala, 1=Buena)'],
//         }}
//         width={screenWidth * 0.95}
//         height={220}
//         yAxisLabel=""
//         yAxisSuffix=""
//         yLabelsOffset={15}
//         yAxisInterval={1}
//         fromZero
//         segments={1}
//         chartConfig={{
//           backgroundColor: '#f3f4f6',
//           backgroundGradientFrom: '#f3f4f6',
//           backgroundGradientTo: '#f3f4f6',
//           decimalPlaces: 0,
//           color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
//           labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
//           style: { borderRadius: 16 },
//           propsForDots: {
//             r: '6',
//             strokeWidth: '3',
//             stroke: '#D3406E',
//           },
//         }}
//         bezier
//         style={{ marginVertical: 8, borderRadius: 16 }}
//         getDotColor={value => (value === 1 ? '#00b894' : '#d63031')}
//         formatYLabel={y => (y === '1' ? 'Buena' : y === '0' ? 'Mala' : y)}
//       />

//       {/* Último registro destacado */}
//       <View style={styles.infoBox}>
//         <Text style={styles.subtitle}>Notificación de la última postura registrada</Text>
//         <Text style={{
//           color: posturas[posturas.length - 1].postura.toLowerCase() === 'buena' ? '#00b894' : '#d63031',
//           fontWeight: 'bold',
//           fontSize: 18,
//         }}
//         >
//           {posturas[posturas.length - 1].postura.toUpperCase()}
//         </Text>

//         <Text>Detalles: {posturas[posturas.length - 1].alertas?.find(a => a.tipo === 'postura')?.descripcion || 'Sin descripcion'}</Text>

//         <Text>Duración: {posturas[posturas.length - 1].duracion_segundos ?? 'No especificada'} segundos</Text>

//         <Text>
//           Fecha: {new Date(posturas[posturas.length - 1].timestamp).toISOString().split('T')[0]}
//         </Text>
//       </View>

//       {/* Corrección de postura */}
//       <View style={styles.section}>
//         <View style={styles.titleContainer}>
//           <Text style={styles.title}>Notas Importantes</Text>
//         </View>
//         <Image
//           source={require('../assets/postur.png')}
//           style={styles.postureImage}
//           resizeMode="contain"
//         />
//         <View style={styles.textBox}>
//           <Text style={[styles.text, { textAlign: 'justify' }]}>
//             Flexionar la cabeza hacia delante al utilizar un teléfono móvil afecta a tu columna vertebral causando dolor cervical. Al llevar la cabeza hacia delante 15 grados respecto a la posición neutra el peso de tu cabeza asciende de 5 kilos a 12 kg (466 gramos por cada grado que la cabeza se mueve hacia delante!). Este sobrepeso de la cabeza afecta directamente al cuello causando distintos síntomas.
//           </Text>
//           <Text style={[styles.text, { textAlign: 'justify' }]}>
//             Los principales síntomas incluyen:
//           </Text>
//           <Text style={[styles.text, { textAlign: 'justify' }]}>
//             • <Text style={{ fontWeight: 'bold' }}>Cuello rígido:</Text> Dificultad para mover el cuello, pérdida de rango de movimiento y tensión cervical.
//           </Text>
//           <Text style={[styles.text, { textAlign: 'justify' }]}>
//             • <Text style={{ fontWeight: 'bold' }}>Dolor localizado:</Text> Puede mantenerse en un área del cuello o irradiar hacia el brazo, el hombro o la cabeza.
//           </Text>
//           <Text style={[styles.text, { textAlign: 'justify' }]}>
//             • <Text style={{ fontWeight: 'bold' }}>Debilidad muscular:</Text> En hombros, trapecio, romboides y rotadores externos.
//           </Text>
//           <Text style={[styles.text, { textAlign: 'justify' }]}>
//             • <Text style={{ fontWeight: 'bold' }}>Dolor de cabeza tensional:</Text> La tensión de la musculatura suboccipital puede producirlo.
//           </Text>
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     alignItems: 'center',
//     backgroundColor: '#f3f4f6',
//     flexGrow: 1,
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
//   infoBox: {
//     marginTop: 25,
//     backgroundColor: '#fff',
//     padding: 20,
//     borderRadius: 20,
//     width: '100%',
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 4,
//   },
//   subtitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 8,
//   },
//   section: {
//     marginTop: 30,
//     width: '100%',
//     alignItems: 'center',
//   },
//   postureImage: {
//     width: '80%',
//     height: 200,
//     marginVertical: 10,
//   },
//   textBox: {
//     paddingHorizontal: 10,
//   },
//   text: {
//     fontSize: 14,
//     marginBottom: 6,
//     color: '#333',
//   },
//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   section: {
//   width: '99%',
//   marginTop: 30,       // espacio arriba para separar de la sección anterior
//   marginBottom: 30,
//   backgroundColor: '#fff',
//   borderRadius: 20,
//   padding: 20,
//   shadowColor: '#000',
//   shadowOpacity: 0.1,
//   shadowRadius: 5,
//   elevation: 3,
//   alignItems: 'center', // Centra contenido horizontalmente si quieres
// },
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//     width: '100%',
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   postureImage: {
//     width: '100%',
//     height: 220,
//     borderRadius: 10,
//     marginVertical: 10,
//   },
//   textBox: {
//     marginTop: 15,
//     backgroundColor: '#f0f0f0',
//     borderRadius: 10,
//     padding: 12,
//     width: '100%',
//   },
//   text: {
//     fontSize: 14,
//     marginBottom: 8,
//     lineHeight: 20,
//     textAlign: 'justify',
//     color: '#333',
//   },
// });








// screens/PosturaScreen.js
import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, Image, ScrollView, ActivityIndicator,
  Dimensions, TouchableOpacity, StatusBar, RefreshControl
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { LineChart } from 'react-native-chart-kit';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Alert } from 'react-native';
import * as Location from 'expo-location';

export default function PosturaScreen() {
  const navigation = useNavigation();
  const [posturas, setPosturas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userName, setUserName] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const sections = [
    { title: 'Ritmos Cardiacos', screen: 'Ritmos Cardiacos', icon: require('../assets/cardiaco.png') },
    { title: 'Signos Vitales', screen: 'Signos Vitales', icon: require('../assets/vitales.png') },
    { title: 'Monitoreo de Postura', screen: 'Monitoreo de Postura', icon: require('../assets/postura.png') },
    { title: 'Contactos Médicos', screen: 'Contactos Médicos', icon: require('../assets/doctor.png') },
    { title: 'Agendar Cita Médica', screen: 'Agendar Cita Médica', icon: require('../assets/calendario.png') },
  ];

  const fetchPosturas = async () => {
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

      const res = await axios.get(`https://www.fancyplus.digital/api/postura/${usuario_id}`);
      if (res.status !== 200) {
        setError('No hay datos de postura');
        setPosturas([]);
      } else {
        setPosturas([res.data]);
      }
    } catch (err) {
      setError('Error al obtener datos de postura');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosturas();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchPosturas();
    setRefreshing(false);
  };

  if (loading) return <ActivityIndicator size="large" color="#3b82f6" style={styles.center} />;
  if (error) return <View style={styles.center}><Text style={{ color: 'red' }}>{error}</Text></View>;
  if (posturas.length === 0) return <View style={styles.center}><Text>No hay datos de postura disponibles.</Text></View>;

  const datosGrafica = posturas.map(p => (p.postura.toLowerCase() === 'buena' ? 1 : 0));
  const etiquetas = posturas.map(p => new Date(p.timestamp).toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit' }));
  const screenWidth = Dimensions.get('window').width;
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

      {/* HEADER SUPERIOR */}
      <BlurView intensity={50} tint="light" style={styles.header}>
        <Image source={require('../assets/logonegro.png')} style={styles.logo} />
        <Text style={styles.headerText}>Monitoreo de Postura</Text>
        {/* <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
          <Image source={require('../assets/casa.png')} style={styles.menuIcon} />
        </TouchableOpacity> */}
      </BlurView>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />}
      >
        <View style={styles.container}>
          {/* Gráfica */}
          <LineChart
            data={{
              labels: etiquetas,
              datasets: [{ data: datosGrafica, color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`, strokeWidth: 3 }],
              legend: ['Postura (0=Mala, 1=Buena)'],
            }}
            width={screenWidth * 0.95}
            height={220}
            fromZero
            segments={1}
            chartConfig={{
              backgroundColor: '#f3f4f6',
              backgroundGradientFrom: '#f3f4f6',
              backgroundGradientTo: '#f3f4f6',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(211, 64, 110, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: { r: '6', strokeWidth: '3', stroke: '#D3406E' },
            }}
            bezier
            style={{ marginVertical: 8, borderRadius: 16 }}
            getDotColor={value => (value === 1 ? '#30bb4aff' : '#d63031')}
            formatYLabel={y => (y === '1' ? 'Buena' : y === '0' ? 'Mala' : y)}
          />

          {/* Último registro */}
          <View style={styles.infoBox}>
            <Text style={styles.subtitle}>Última postura registrada</Text>
            <Text style={{
              color: posturas[posturas.length - 1].postura.toLowerCase() === 'buena' ? '#3bca61ff' : '#d63031',
              fontWeight: 'bold', fontSize: 18,
            }}>
              {posturas[posturas.length - 1].postura.toUpperCase()}
            </Text>
            <Text>Detalles: {posturas[posturas.length - 1].alertas?.find(a => a.tipo === 'postura')?.descripcion || 'Sin descripción'}</Text>
            <Text>Duración: {posturas[posturas.length - 1].duracion_segundos ?? 'No especificada'} segundos</Text>
            <Text>Fecha: {new Date(posturas[posturas.length - 1].timestamp).toISOString().split('T')[0]}</Text>
          </View>

          {/* Notas */}
          <View style={styles.recommendationsContainer}>
            <Text style={styles.recommendationsTitle}>💡 Notas Importantes</Text>
            <Image source={require('../assets/postur.png')} style={styles.infoImage} />
            <Text style={styles.recommendationText}>
               Flexionar la cabeza hacia delante al utilizar un teléfono móvil afecta a tu columna vertebral causando dolor cervical. Al llevar la cabeza hacia delante 15 grados respecto a la posición neutra el peso de tu cabeza asciende de 5 kilos a 12 kg (466 gramos por cada grado que la cabeza se mueve hacia delante!). Este sobrepeso de la cabeza afecta directamente al cuello causando distintos síntomas.
            </Text>
           <Text style={[styles.text, { textAlign: 'justify' }]}>
             Los principales síntomas incluyen:
           </Text>
           <Text style={[styles.text, { textAlign: 'justify' }]}>
             • <Text style={{ fontWeight: 'bold' }}>Cuello rígido:</Text> Dificultad para mover el cuello, pérdida de rango de movimiento y tensión cervical.
           </Text>
           <Text style={[styles.text, { textAlign: 'justify' }]}>
             • <Text style={{ fontWeight: 'bold' }}>Dolor localizado:</Text> Puede mantenerse en un área del cuello o irradiar hacia el brazo, el hombro o la cabeza.
           </Text>
           <Text style={[styles.text, { textAlign: 'justify' }]}>
             • <Text style={{ fontWeight: 'bold' }}>Debilidad muscular:</Text> En hombros, trapecio, romboides y rotadores externos.
           </Text>
           <Text style={[styles.text, { textAlign: 'justify' }]}>
             • <Text style={{ fontWeight: 'bold' }}>Dolor de cabeza tensional:</Text> La tensión de la musculatura suboccipital puede producirlo.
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
  scrollContainer: { paddingBottom: 90, paddingTop: StatusBar.currentHeight + 80 },
  container: { flex: 1, alignItems: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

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

  infoBox: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    padding: 20, borderRadius: 15, width: '90%',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)', marginTop: 20
  },
  subtitle: { fontSize: 18, fontWeight: '600', marginBottom: 8, color: '#000' },

  recommendationsContainer: {
    backgroundColor: '#fff', marginTop: 30, padding: 20, borderRadius: 15, width: '90%'
  },
  recommendationsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#2d3436' },
  recommendationText: { fontSize: 14, marginBottom: 6, color: '#636e72' },
  infoImage: { width: '100%', height: 220, borderRadius: 10, marginVertical: 10 },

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
