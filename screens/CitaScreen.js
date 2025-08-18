// import React, { useState } from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, ScrollView, Modal, FlatList, Pressable, Platform } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import axios from 'axios';

// export default function CitaScreen() {
//   const navigation = useNavigation();

//   const [date, setDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [showConfirmationModal, setShowConfirmationModal] = useState(false);
//   const [showEspecialidadModal, setShowEspecialidadModal] = useState(false);
//   const [showMedicoModal, setShowMedicoModal] = useState(false);
//   const [showTipoCitaModal, setShowTipoCitaModal] = useState(false);
//   const [selectedDate, setSelectedDate] = useState('');
//   const [citaInfo, setCitaInfo] = useState({
//     especialidad: '',
//     medico: '',
//     hora: '',
//     tipo: '',
//     correo: '',
//     telefono: '',
//     sintomas: '',
//   });

//   const horariosDisponibles = [
//     '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:30 PM', '04:00 PM'
//   ];

//   const especialidades = ['General', 'Cardiólogo', 'Dermatólogo'];
//   const medicos = [
//   { id: 12, nombre: 'Dr. Emma Green' },
//   { id: 17, nombre: 'Dr. Juan Pérez' },
//   { id: 23, nombre: 'Dr. Sofía Martínez' },
// ];
//   const tiposCita = ['Consulta', 'Seguimiento', 'Urgencia'];

//   const onChangeDate = (event, selectedDate) => {
//     const currentDate = selectedDate || date;
//     setShowDatePicker(Platform.OS === 'ios');
//     setDate(currentDate);
//     const dateStr = currentDate.toDateString();
//     setSelectedDate(dateStr);
//     setShowModal(true);
//   };

//   const handleConfirmCita = () => {
//     setShowConfirmationModal(true);
//   };

//   const confirmAndNavigate = async () => {
//     try {
//       const response = await axios.post('https://www.fancyplus.digital/api/users/guardar-cita', {
//         especialidad: citaInfo.especialidad,
//         medico: citaInfo.medico,
//         fecha: date.toISOString().split('T')[0],
//         hora: citaInfo.hora,
//         tipo: citaInfo.tipo,
//         correo: citaInfo.correo,
//         telefono: citaInfo.telefono,
//         sintomas: citaInfo.sintomas,
//       });

//       if (response.status === 200) {
//         alert('✅ Cita guardada correctamente');
//         navigation.navigate('Inicio');
//       } else {
//         alert('⚠️ Error al guardar la cita');
//       }
//     } catch (error) {
//       console.error('Error al enviar cita:', error);
//       alert('❌ No se pudo guardar la cita en el servidor');
//     }
//   };

//   return (
//     <View style={styles.container}>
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

//       <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
//         <View style={styles.titleContainer}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//           </TouchableOpacity>
//           <Text style={styles.title}>Agendar cita</Text>
//         </View>

//         <Text style={styles.label}>Especialidad del médico:</Text>
//         <TouchableOpacity style={styles.input} onPress={() => setShowEspecialidadModal(true)}>
//           <Text>{citaInfo.especialidad ? citaInfo.especialidad : 'Selecciona una especialidad'}</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Fecha:</Text>
//         <TouchableOpacity style={styles.datePicker} onPress={() => setShowDatePicker(true)}>
//           <Text>{selectedDate ? selectedDate : 'Selecciona una fecha'}</Text>
//         </TouchableOpacity>

//         {showDatePicker && (
//           <DateTimePicker
//             value={date}
//             mode="date"
//             display="default"
//             onChange={onChangeDate}
//           />
//         )}

//         <Text style={styles.label}>Nombre del médico:</Text>
//         <TouchableOpacity style={styles.input} onPress={() => setShowMedicoModal(true)}>
//           <Text>{citaInfo.medico ? citaInfo.medico : 'Selecciona un médico'}</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Tipo de cita:</Text>
//         <TouchableOpacity style={styles.input} onPress={() => setShowTipoCitaModal(true)}>
//           <Text>{citaInfo.tipo ? citaInfo.tipo : 'Selecciona un tipo de cita'}</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Correo:</Text>
//         <TextInput
//           style={styles.input}
//           placeholder=""
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, correo: text })}
//         />

//         <Text style={styles.label}>Teléfono:</Text>
//         <TextInput
//           style={styles.input}
//           placeholder=""
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, telefono: text })}
//         />

//         <Text style={styles.label}>Descripción de síntomas:</Text>
//         <TextInput
//           style={styles.input}
//           placeholder=""
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, sintomas: text })}
//         />

//         <TouchableOpacity style={styles.button} onPress={handleConfirmCita}>
//           <Text style={styles.buttonText}>CONFIRMAR CITA</Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Modal de horarios */}
//       <Modal
//         visible={showModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Horarios disponibles para {selectedDate}:</Text>
//             <FlatList
//               data={horariosDisponibles}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, hora: item });
//                     setShowModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => setShowModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Modal de especialidades */}
//       <Modal
//         visible={showEspecialidadModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowEspecialidadModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona una especialidad:</Text>
//             <FlatList
//               data={especialidades}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, especialidad: item });
//                     setShowEspecialidadModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => setShowEspecialidadModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Modal de médicos */}
//       <Modal
//         visible={showMedicoModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowMedicoModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona un médico:</Text>
//             <FlatList
//               data={medicos}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, medico: item });
//                     setShowMedicoModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => setShowMedicoModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Modal de tipos de cita */}
//       <Modal
//         visible={showTipoCitaModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowTipoCitaModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona un tipo de cita:</Text>
//             <FlatList
//               data={tiposCita}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, tipo: item });
//                     setShowTipoCitaModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => setShowTipoCitaModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Modal de confirmación de cita */}
//       <Modal
//         visible={showConfirmationModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowConfirmationModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Información de la cita:</Text>
//             <Text>Especialidad: {citaInfo.especialidad}</Text>
//             <Text>Médico: {citaInfo.medico}</Text>
//             <Text>Fecha: {selectedDate}</Text>
//             <Text>Hora: {citaInfo.hora}</Text>
//             <Text>Tipo de cita: {citaInfo.tipo}</Text>
//             <Text>Correo: {citaInfo.correo}</Text>
//             <Text>Teléfono: {citaInfo.telefono}</Text>
//             <Text>Síntomas: {citaInfo.sintomas}</Text>

//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => {
//                 setShowConfirmationModal(false);
//                 confirmAndNavigate();
//               }}
//             >
//               <Text style={styles.buttonText}>Confirmar Cita</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 10 }]}
//               onPress={() => setShowConfirmationModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f3f4f6',
//     paddingTop: 60,
//     alignItems: 'center',
//   },
//   header: {
//     backgroundColor: '#a2c3db',
//     width: '90%',
//     padding: 20,
//     borderRadius: 20,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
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
//     marginLeft: 10,
//   },
//   content: {
//     width: '90%',
//     marginTop: 20,
//   },
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 15,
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
//   label: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     marginTop: 10,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#a2c3db',
//     borderRadius: 5,
//     padding: 10,
//     marginTop: 5,
//   },
//   datePicker: {
//     borderWidth: 1,
//     borderColor: '#a2c3db',
//     borderRadius: 5,
//     padding: 10,
//     marginTop: 5,
//   },
//   button: {
//     backgroundColor: '#a2c3db',
//     padding: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 20,
//     marginBottom: 30,
//   },
//   buttonText: {
//     color: '#333',
//     fontWeight: 'bold',
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: '#00000099',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: '#fff',
//     width: '80%',
//     borderRadius: 10,
//     padding: 20,
//     alignItems: 'center',
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 15,
//   },
//   horarioItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderColor: '#ccc',
//     width: '100%',
//     alignItems: 'center',
//   },
//   horarioText: {
//     fontSize: 16,
//   },
// });













// CitaScreen.js
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Modal,
//   FlatList,
//   Pressable,
//   Platform,
//   Alert,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';

// export default function CitaScreen() {
//   const navigation = useNavigation();

//   const [date, setDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [showConfirmationModal, setShowConfirmationModal] = useState(false);
//   const [showEspecialidadModal, setShowEspecialidadModal] = useState(false);
//   const [showMedicoModal, setShowMedicoModal] = useState(false);
//   const [showTipoCitaModal, setShowTipoCitaModal] = useState(false);
//   const [selectedDate, setSelectedDate] = useState('');
//   const [citaInfo, setCitaInfo] = useState({
//     especialidad: '',
//     medico: '',
//     id_medico: null,
//     hora: '',
//     tipo: '',
//     correo: '',
//     telefono: '',
//     sintomas: '',
//   });

//   const horariosDisponibles = [
//     '09:00 AM',
//     '10:00 AM',
//     '11:00 AM',
//     '01:00 PM',
//     '02:30 PM',
//     '04:00 PM',
//   ];

//   const especialidades = ['General', 'Cardiólogo', 'Dermatólogo'];

//   const medicos = [
//     { id: 12, nombre: 'Dr. Emma Green' },
//     { id: 17, nombre: 'Dr. Juan Pérez' },
//     { id: 23, nombre: 'Dr. Sofía Martínez' },
//   ];

//   const tiposCita = ['Consulta', 'Seguimiento', 'Urgencia'];

//   const onChangeDate = (event, selectedDate) => {
//     const currentDate = selectedDate || date;
//     setShowDatePicker(Platform.OS === 'ios');
//     setDate(currentDate);
//     const dateStr = currentDate.toDateString();
//     setSelectedDate(dateStr);
//     setShowModal(true);
//   };

//   const handleConfirmCita = () => {
//     if (
//       !citaInfo.id_medico ||
//       !citaInfo.especialidad ||
//       !selectedDate ||
//       !citaInfo.hora ||
//       !citaInfo.tipo
//     ) {
//       Alert.alert('Faltan datos', 'Completa toda la información de la cita.');
//       return;
//     }
//     setShowConfirmationModal(true);
//   };

//   const confirmAndNavigate = async () => {
//     try {
//       const token = await AsyncStorage.getItem('token');
// console.log('Token obtenido:', token);

//       const response = await axios.post(
//         'https://www.fancyplus.digital/api/users/guardar-cita',
//         {
//           id_medico: citaInfo.id_medico,
//           especialidad: citaInfo.especialidad,
//           medico: citaInfo.medico,
//           fecha: date.toISOString().split('T')[0],
//           hora: citaInfo.hora,
//           tipo: citaInfo.tipo,
//           correo: citaInfo.correo,
//           telefono: citaInfo.telefono,
//           sintomas: citaInfo.sintomas,
//         },
//         {
//          headers: {
//   Authorization: `Bearer ${token}`,
//   'Content-Type': 'application/json',
// },

//         },
//       );

//       if (response.status >= 200 && response.status < 300) {
//   Alert.alert('Éxito', '✅ Cita guardada correctamente');
//   navigation.navigate('Inicio');
// } else {
//   Alert.alert('Error', '⚠️ Error al guardar la cita');
// }

//     } catch (error) {
//       console.error('Error al enviar cita:', error);
//       Alert.alert('Error', '❌ No se pudo guardar la cita en el servidor');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.greeting}>Hola,</Text>
//           <Text style={styles.name}>Victor!</Text>
//         </View>
//         <View style={styles.icons}>
//           <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//             <Image
//               source={require('../assets/casa.png')}
//               style={styles.iconImage}
//             />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
//         <View style={styles.titleContainer}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Image
//               source={require('../assets/flechaiz.png')}
//               style={styles.backArrow}
//             />
//           </TouchableOpacity>
//           <Text style={styles.title}>Agendar cita</Text>
//         </View>

//         <Text style={styles.label}>Especialidad del médico:</Text>
//         <TouchableOpacity
//           style={styles.input}
//           onPress={() => setShowEspecialidadModal(true)}
//         >
//           <Text>
//             {citaInfo.especialidad
//               ? citaInfo.especialidad
//               : 'Selecciona una especialidad'}
//           </Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Fecha:</Text>
//         <TouchableOpacity
//           style={styles.datePicker}
//           onPress={() => setShowDatePicker(true)}
//         >
//           <Text>{selectedDate ? selectedDate : 'Selecciona una fecha'}</Text>
//         </TouchableOpacity>

//         {showDatePicker && (
//           <DateTimePicker
//             value={date}
//             mode="date"
//             display="default"
//             onChange={onChangeDate}
//           />
//         )}

//         <Text style={styles.label}>Nombre del médico:</Text>
//         <TouchableOpacity
//           style={styles.input}
//           onPress={() => setShowMedicoModal(true)}
//         >
//           <Text>
//             {citaInfo.medico ? citaInfo.medico : 'Selecciona un médico'}
//           </Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Tipo de cita:</Text>
//         <TouchableOpacity
//           style={styles.input}
//           onPress={() => setShowTipoCitaModal(true)}
//         >
//           <Text>{citaInfo.tipo ? citaInfo.tipo : 'Selecciona un tipo de cita'}</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Correo:</Text>
//         <TextInput
//           style={styles.input}
//           placeholder=""
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, correo: text })}
//         />

//         <Text style={styles.label}>Teléfono:</Text>
//         <TextInput
//           style={styles.input}
//           placeholder=""
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, telefono: text })}
//         />

//         <Text style={styles.label}>Descripción de síntomas:</Text>
//         <TextInput
//           style={styles.input}
//           placeholder=""
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, sintomas: text })}
//         />

//         <TouchableOpacity style={styles.button} onPress={handleConfirmCita}>
//           <Text style={styles.buttonText}>CONFIRMAR CITA</Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Modal de horarios */}
//       <Modal
//         visible={showModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>
//               Horarios disponibles para {selectedDate}:
//             </Text>
//             <FlatList
//               data={horariosDisponibles}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, hora: item });
//                     setShowModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => setShowModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Modal de especialidades */}
//       <Modal
//         visible={showEspecialidadModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowEspecialidadModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona una especialidad:</Text>
//             <FlatList
//               data={especialidades}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, especialidad: item });
//                     setShowEspecialidadModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => setShowEspecialidadModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Modal de médicos */}
//       <Modal
//         visible={showMedicoModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowMedicoModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona un médico:</Text>
//             <FlatList
//               data={medicos}
//               keyExtractor={(item) => item.id.toString()}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({
//                       ...citaInfo,
//                       medico: item.nombre,
//                       id_medico: item.id,
//                     });
//                     setShowMedicoModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item.nombre}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => setShowMedicoModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Modal de tipos de cita */}
//       <Modal
//         visible={showTipoCitaModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowTipoCitaModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona un tipo de cita:</Text>
//             <FlatList
//               data={tiposCita}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, tipo: item });
//                     setShowTipoCitaModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => setShowTipoCitaModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Modal de confirmación de cita */}
//       <Modal
//         visible={showConfirmationModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowConfirmationModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Información de la cita:</Text>
//             <Text>Especialidad: {citaInfo.especialidad}</Text>
//             <Text>Médico: {citaInfo.medico}</Text>
//             <Text>Fecha: {selectedDate}</Text>
//             <Text>Hora: {citaInfo.hora}</Text>
//             <Text>Tipo de cita: {citaInfo.tipo}</Text>
//             <Text>Correo: {citaInfo.correo}</Text>
//             <Text>Teléfono: {citaInfo.telefono}</Text>
//             <Text>Síntomas: {citaInfo.sintomas}</Text>

//             <TouchableOpacity
//               style={[styles.button, { marginTop: 20 }]}
//               onPress={() => {
//                 setShowConfirmationModal(false);
//                 confirmAndNavigate();
//               }}
//             >
//               <Text style={styles.buttonText}>Confirmar Cita</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={[styles.button, { marginTop: 10 }]}
//               onPress={() => setShowConfirmationModal(false)}
//             >
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f3f4f6',
//     paddingTop: 60,
//     alignItems: 'center',
//   },
//   header: {
//     backgroundColor: '#a2c3db',
//     width: '90%',
//     padding: 20,
//     borderRadius: 20,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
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
//     marginLeft: 10,
//   },
//   content: {
//     width: '90%',
//     marginTop: 20,
//   },
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 15,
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
//   label: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     marginTop: 10,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#a2c3db',
//     borderRadius: 5,
//     padding: 10,
//     marginTop: 5,
//   },
//   datePicker: {
//     borderWidth: 1,
//     borderColor: '#a2c3db',
//     borderRadius: 5,
//     padding: 10,
//     marginTop: 5,
//   },
//   button: {
//     backgroundColor: '#a2c3db',
//     padding: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 20,
//     marginBottom: 30,
//   },
//   buttonText: {
//     color: '#333',
//     fontWeight: 'bold',
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: '#00000099',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: '#fff',
//     width: '80%',
//     borderRadius: 10,
//     padding: 20,
//     alignItems: 'center',
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 15,
//   },
//   horarioItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderColor: '#ccc',
//     width: '100%',
//     alignItems: 'center',
//   },
//   horarioText: {
//     fontSize: 16,
//   },
// });














// import React, { useState, useEffect } from 'react';
// import {
//   View, Text, StyleSheet, Image, TouchableOpacity,
//   TextInput, ScrollView, Modal, FlatList, Pressable, Platform
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function CitaScreen() {
//   const navigation = useNavigation();

//   const [date, setDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [showConfirmationModal, setShowConfirmationModal] = useState(false);
//   const [showEspecialidadModal, setShowEspecialidadModal] = useState(false);
//   const [showMedicoModal, setShowMedicoModal] = useState(false);
//   const [showTipoCitaModal, setShowTipoCitaModal] = useState(false);
//   const [selectedDate, setSelectedDate] = useState('');
//   const [medicosAPI, setMedicosAPI] = useState([]);
//   const [selectedMedicoId, setSelectedMedicoId] = useState(null);

//   const [citaInfo, setCitaInfo] = useState({
//     especialidad: '',
//     medico: '',
//     hora: '',
//     tipo: '',
//     correo: '',
//     telefono: '',
//     sintomas: '',
//   });

//  const horariosDisponibles = [
//   '09:00:00', '10:00:00', '11:00:00', '13:00:00', '14:30:00', '16:00:00'
// ];


//   const especialidades = ['General', 'Cardiólogo', 'Dermatólogo'];
//   const tiposCita = ['Consulta', 'Seguimiento', 'Urgencia'];

//   useEffect(() => {
//     const fetchMedicos = async () => {
//       try {
//         const response = await axios.get('https://www.fancyplus.digital/api/medicos');
//         setMedicosAPI(response.data);
//       } catch (error) {
//         console.error('Error al obtener médicos:', error);
//         alert('No se pudo obtener la lista de médicos');
//       }
//     };
//     fetchMedicos();
//   }, []);

//   const onChangeDate = (event, selectedDate) => {
//   if (event.type === 'set') {
//     const currentDate = selectedDate || date;
//     setShowDatePicker(Platform.OS === 'ios');
//     setDate(currentDate);
//     setSelectedDate(currentDate.toDateString());
//     setShowModal(true); // Mostrar horarios después de elegir fecha
//   } else {
//     setShowDatePicker(false);
//   }
// };

//   const handleConfirmCita = () => {
//     if (
//       !citaInfo.especialidad || !citaInfo.medico || !selectedDate || !citaInfo.hora ||
//       !citaInfo.tipo || !citaInfo.correo || !citaInfo.telefono || !citaInfo.sintomas
//     ) {
//       alert('⚠️ Todos los campos son obligatorios');
//       return;
//     }
//     setShowConfirmationModal(true);
//   };

//   const convertirHora24 = (hora12) => {
//   if (hora12.includes(':') && hora12.length === 8) {
//     // Ya está en formato 24h con segundos
//     return hora12;
//   }

//   const [time, modifier] = hora12.split(' ');
//   let [hours, minutes] = time.split(':');

//   if (hours === '12') {
//     hours = '00';
//   }

//   if (modifier === 'PM') {
//     hours = parseInt(hours, 10) + 12;
//   }

//   return `${hours.toString().padStart(2, '0')}:${minutes}:00`;
// };


//   const confirmAndNavigate = async () => {
//   try {
//     const token = await AsyncStorage.getItem('token');
//     if (!token) {
//       alert('❌ Token no encontrado. Inicia sesión nuevamente.');
//       return;
//     }

//     console.log('🟢 TOKEN A ENVIAR:', token);
//     console.log('📦 DATOS DE LA CITA A ENVIAR:', {
//       especialidad: citaInfo.especialidad,
//       medico: citaInfo.medico,
//       fecha: date.toISOString().split('T')[0],
//       hora: convertirHora24(citaInfo.hora),
//       tipo: citaInfo.tipo,
//       correo: citaInfo.correo,
//       telefono: citaInfo.telefono,
//       sintomas: citaInfo.sintomas,
//       id_medico: selectedMedicoId
//     });

//     const response = await axios.post(
//   'https://www.fancyplus.digital/api/users/guardar-cita',
//   {
//     especialidad: citaInfo.especialidad,
//     medico: citaInfo.medico,
//     fecha: date.toISOString().split('T')[0],
//     hora: citaInfo.hora,
//     tipo: citaInfo.tipo,
//     correo: citaInfo.correo,
//     telefono: citaInfo.telefono,
//     sintomas: citaInfo.sintomas,
//     id_medico: selectedMedicoId
//   },
//   {
//     headers: {
//       Authorization: `Bearer ${token}`
//     }
//   }
// );


//     console.log('✅ RESPUESTA DEL SERVIDOR:', response.data);

//     if (response.status === 201) {
//       alert('✅ Cita guardada correctamente');
//       navigation.navigate('Inicio');
//     } else {
//       alert('⚠️ Error al guardar la cita');
//     }
//   } catch (error) {
//     console.error('❌ ERROR AL GUARDAR CITA:', error.response?.data || error.message);
//     alert(`❌ Error al guardar cita: ${error.response?.data?.message || error.message}`);
//   }
// };


//   return (
//     <View style={styles.container}>
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.greeting}>Hola,</Text>
//           <Text style={styles.name}>Victor!</Text>
//         </View>
//         <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//           <Image source={require('../assets/casa.png')} style={styles.iconImage} />
//         </TouchableOpacity>
//       </View>

//       <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
//         <View style={styles.titleContainer}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//           </TouchableOpacity>
//           <Text style={styles.title}>Agendar cita</Text>
//         </View>

//         <Text style={styles.label}>Especialidad del médico:</Text>
//         <TouchableOpacity style={styles.input} onPress={() => setShowEspecialidadModal(true)}>
//           <Text>{citaInfo.especialidad || 'Selecciona una especialidad'}</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Fecha:</Text>
//         <TouchableOpacity style={styles.datePicker} onPress={() => setShowDatePicker(true)}>
//           <Text>{selectedDate || 'Selecciona una fecha'}</Text>
//         </TouchableOpacity>

//         {showDatePicker && (
//           <DateTimePicker
//             value={date}
//             mode="date"
//             display="default"
//             onChange={onChangeDate}
//           />
//         )}

//         <Text style={styles.label}>Nombre del médico:</Text>
//         <TouchableOpacity style={styles.input} onPress={() => setShowMedicoModal(true)}>
//           <Text>{citaInfo.medico || 'Selecciona un médico'}</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Tipo de cita:</Text>
//         <TouchableOpacity style={styles.input} onPress={() => setShowTipoCitaModal(true)}>
//           <Text>{citaInfo.tipo || 'Selecciona un tipo de cita'}</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Correo:</Text>
//         <TextInput
//           style={styles.input}
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, correo: text })}
//         />

//         <Text style={styles.label}>Teléfono:</Text>
//         <TextInput
//           style={styles.input}
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, telefono: text })}
//         />

//         <Text style={styles.label}>Descripción de síntomas:</Text>
//         <TextInput
//           style={styles.input}
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, sintomas: text })}
//         />

//         <TouchableOpacity style={styles.button} onPress={handleConfirmCita}>
//           <Text style={styles.buttonText}>CONFIRMAR CITA</Text>
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Modales */}
//       <Modal visible={showModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Horarios disponibles para {selectedDate}:</Text>
//             <FlatList
//               data={horariosDisponibles}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, hora: item });
//                     setShowModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity style={styles.button} onPress={() => setShowModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       <Modal visible={showEspecialidadModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona una especialidad:</Text>
//             <FlatList
//               data={especialidades}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, especialidad: item });
//                     setShowEspecialidadModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity style={styles.button} onPress={() => setShowEspecialidadModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       <Modal visible={showMedicoModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona un médico:</Text>
//             <FlatList
//               data={medicosAPI}
//               keyExtractor={(item) => item.id_medico.toString()}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, medico: item.nombre });
//                     setSelectedMedicoId(item.id_medico);
//                     setShowMedicoModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item.nombre}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity style={styles.button} onPress={() => setShowMedicoModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       <Modal visible={showTipoCitaModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona un tipo de cita:</Text>
//             <FlatList
//               data={tiposCita}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, tipo: item });
//                     setShowTipoCitaModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity style={styles.button} onPress={() => setShowTipoCitaModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       <Modal visible={showConfirmationModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Información de la cita:</Text>
//             <Text>Especialidad: {citaInfo.especialidad}</Text>
//             <Text>Médico: {citaInfo.medico}</Text>
//             <Text>Fecha: {selectedDate}</Text>
//             <Text>Hora: {citaInfo.hora}</Text>
//             <Text>Tipo de cita: {citaInfo.tipo}</Text>
//             <Text>Correo: {citaInfo.correo}</Text>
//             <Text>Teléfono: {citaInfo.telefono}</Text>
//             <Text>Síntomas: {citaInfo.sintomas}</Text>

//             <TouchableOpacity style={styles.button} onPress={confirmAndNavigate}>
//               <Text style={styles.buttonText}>Confirmar Cita</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.button} onPress={() => setShowConfirmationModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f3f4f6', paddingTop: 60, alignItems: 'center' },
//   header: {
//     backgroundColor: '#a2c3db', width: '90%', padding: 20, borderRadius: 20,
//     flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
//   },
//   greeting: { fontSize: 18, fontWeight: 'bold' },
//   name: { fontSize: 22, fontWeight: 'bold' },
//   iconImage: { width: 28, height: 28 },
//   content: { width: '90%', marginTop: 20 },
//   titleContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
//   backArrow: { width: 24, height: 24, marginRight: 8, resizeMode: 'contain' },
//   title: { fontSize: 20, fontWeight: 'bold' },
//   label: { fontSize: 14, fontWeight: 'bold', marginTop: 10 },
//   input: {
//     borderWidth: 1, borderColor: '#a2c3db', borderRadius: 5,
//     padding: 10, marginTop: 5,
//   },
//   datePicker: {
//     borderWidth: 1, borderColor: '#a2c3db', borderRadius: 5,
//     padding: 10, marginTop: 5,
//   },
//   button: {
//     backgroundColor: '#a2c3db', padding: 15, borderRadius: 8,
//     alignItems: 'center', marginTop: 20, marginBottom: 30,
//   },
//   buttonText: { color: '#333', fontWeight: 'bold' },
//   modalOverlay: {
//     flex: 1, backgroundColor: '#00000099',
//     justifyContent: 'center', alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: '#fff', width: '80%', borderRadius: 10,
//     padding: 20, alignItems: 'center',
//   },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
//   horarioItem: {
//     padding: 10, borderBottomWidth: 1, borderColor: '#ccc',
//     width: '100%', alignItems: 'center',
//   },
//   horarioText: { fontSize: 16 },
// });





































//screens/CitaScreen.js
// import React, { useState, useEffect } from 'react';
// import {
//   View, Text, StyleSheet, Image, TouchableOpacity, StatusBar,
//   TextInput, ScrollView, Modal, FlatList, Pressable, Platform, Alert
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { LinearGradient } from 'expo-linear-gradient';
// import { BlurView } from 'expo-blur';
// import { RefreshControl } from 'react-native-gesture-handler';

// export default function CitaScreen() {
//   const [userName, setUserName] = useState('');
//   const navigation = useNavigation();
// const [refreshing, setRefreshing] = useState(false);
//   /* ----------------------- Estados básicos ----------------------- */
//   const [date, setDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [showConfirmationModal, setShowConfirmationModal] = useState(false);
//   const [showEspecialidadModal, setShowEspecialidadModal] = useState(false);
//   const [showMedicoModal, setShowMedicoModal] = useState(false);
//   const [showTipoCitaModal, setShowTipoCitaModal] = useState(false);
//   const [selectedDate, setSelectedDate] = useState('');
//   const [medicosAPI, setMedicosAPI] = useState([]);
//   const [selectedMedicoId, setSelectedMedicoId] = useState(null);

//   /* ------------------ NUEVOS estados para citas ------------------ */
//   const [showCitasModal, setShowCitasModal] = useState(false);
//   const [citasUsuario, setCitasUsuario] = useState([]);

//    const onRefresh = async () => {
//     setRefreshing(true);
//     await fetchData();
//     setRefreshing(false);
//   };
//   const [citaInfo, setCitaInfo] = useState({
//     especialidad: '',
//     medico: '',
//     hora: '',
//     tipo: '',
//     correo: '',
//     telefono: '',
//     sintomas: '',
//   });

//   /* ------------------- Datos estáticos de demo ------------------- */
//   const horariosDisponibles = [
//     '09:00:00', '10:00:00', '11:00:00', '13:00:00', '14:30:00', '16:00:00'
//   ];
//   const especialidades = ['General', 'Cardiólogo', 'Dermatólogo'];
//   const tiposCita = ['Consulta', 'Seguimiento', 'Urgencia'];

//   /* ---------------- Obtenemos médicos desde la API --------------- */
//   useEffect(() => {
//      const fetchUserName = async () => {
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

//     const fetchMedicos = async () => {
//       try {
//         const response = await axios.get('https://www.fancyplus.digital/api/medicos/medicos');
//         setMedicosAPI(response.data);
//       } catch (error) {
//         console.error('Error al obtener médicos:', error);
//         alert('No se pudo obtener la lista de médicos');
//       }
//     };
//     fetchMedicos();
//   }, []);

//   /* ------------------ Date picker y selección hora --------------- */
//   const onChangeDate = (event, selectedDate) => {
//     if (event.type === 'set') {
//       const currentDate = selectedDate || date;
//       setShowDatePicker(Platform.OS === 'ios');
//       setDate(currentDate);
//       setSelectedDate(currentDate.toDateString());
//       setShowModal(true); // Mostrar horarios después de elegir fecha
//     } else {
//       setShowDatePicker(false);
//     }
//   };

//   /* -------------------- Validación y confirmación ---------------- */
//   const handleConfirmCita = () => {
//     if (
//       !citaInfo.especialidad || !citaInfo.medico || !selectedDate || !citaInfo.hora ||
//       !citaInfo.tipo || !citaInfo.telefono || !citaInfo.sintomas
//     ) {
//       alert('⚠️ Todos los campos son obligatorios');
//       return;
//     }
//     setShowConfirmationModal(true);
//   };

//   /* ------------------- Conversión hora a 24h --------------------- */
//   const convertirHora24 = (hora12) => {
//     if (hora12.includes(':') && hora12.length === 8) {
//       return hora12; // Ya en formato 24h con segundos
//     }
//     const [time, modifier] = hora12.split(' ');
//     let [hours, minutes] = time.split(':');
//     if (hours === '12') hours = '00';
//     if (modifier === 'PM') hours = parseInt(hours, 10) + 12;
//     return `${hours.toString().padStart(2, '0')}:${minutes}:00`;
//   };

//   /* ------------------ Enviar cita al servidor -------------------- */
//   const confirmAndNavigate = async () => {
//     try {
//       const token = await AsyncStorage.getItem('token');
//       if (!token) {
//         alert('❌ Token no encontrado. Inicia sesión nuevamente.');
//         return;
//       }

//       console.log('🟢 TOKEN A ENVIAR:', token);
//       console.log('📦 DATOS DE LA CITA A ENVIAR:', {
//         especialidad: citaInfo.especialidad,
//         medico: citaInfo.medico,
//         fecha: date.toISOString().split('T')[0],
//         hora: convertirHora24(citaInfo.hora),
//         tipo: citaInfo.tipo,
//         correo: citaInfo.correo,
//         telefono: citaInfo.telefono,
//         sintomas: citaInfo.sintomas,
//         id: selectedMedicoId
//       });

//       const response = await axios.post(
//         'https://www.fancyplus.digital/api/users/guardar-cita',
//         {
//           especialidad: citaInfo.especialidad,
//           medico: citaInfo.medico,
//           fecha: date.toISOString().split('T')[0],
//           hora: citaInfo.hora,
//           tipo: citaInfo.tipo,
//           correo: citaInfo.correo,
//           telefono: citaInfo.telefono,
//           sintomas: citaInfo.sintomas,
//           idmedico: selectedMedicoId
//         },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       console.log('✅ RESPUESTA DEL SERVIDOR:', response.data);

//       if (response.status === 201) {
//         alert('✅ Cita guardada correctamente');
//         navigation.navigate('Inicio');
//       } else {
//         alert('⚠️ Error al guardar la cita');
//       }
//    } catch (error) {
//   console.error('❌ ERROR AL GUARDAR CITA:', error.response?.data || error.message);

//   // Si el backend envió un mensaje específico, mostrarlo tal cual
//   if (error.response?.data?.message) {
//     alert(`⚠️ ${error.response.data.message}`);
//   } else {
//     alert('❌ Error al guardar cita. Inténtalo de nuevo.');
//   }
// }
//   };

//   /* --------------- Obtener citas del usuario (modal) ------------- */
//   const fetchCitasUsuario = async () => {
//     try {
//       const token = await AsyncStorage.getItem('token');
//       if (!token) {
//         alert('❌ Token no encontrado');
//         return;
//       }

//       const response = await axios.get('https://www.fancyplus.digital/api/users/citas', {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       setCitasUsuario(response.data);
//       setShowCitasModal(true);
//     } catch (error) {
//       console.error('Error al obtener citas:', error.response?.data || error.message);
//       alert('Error al obtener tus citas');
//     }
//   };

//   /* ---------------- Cancela cita  ---------------- */
//   const cancelarCita = async (idCita) => {
//     try {
//       const token = await AsyncStorage.getItem('token');
//       if (!token) {
//         alert('Token no encontrado');
//         return;
//       }

//       await axios.delete(`https://www.fancyplus.digital/api/users/citas/${idCita}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       fetchCitasUsuario(); // Refresca la lista
//     } catch (error) {
//       console.error('Error al cancelar cita:', error.response?.data || error.message);
//       alert('Error al cancelar la cita');
//     }
//   };

//   /* ---------- Confirmación antes de cancelar cita --------------- */
//   const confirmarCancelacion = (idCita) => {
//     Alert.alert(
//       'Cancelar cita',
//       '¿Estás seguro que deseas cancelar esta cita?',
//       [
//         { text: 'No', style: 'cancel' },
//         {
//           text: 'Sí, cancelar',
//           style: 'destructive',
//           onPress: () => {
//             cancelarCita(idCita);
//             alert('❌ Cita cancelada');
//           }
//         }
//       ]
//     );
//   };
//  const handleEmergency = () => {
//     navigation.navigate('Emergencia');
//   };
//   /* ------------------------------ UI ----------------------------- */
//   return (
//      <LinearGradient 
//           colors={['#9333ea', '#6366f1', '#3b82f6']}
//           start={{ x: 0, y: 1 }}
//           end={{ x: 1, y: 0 }}
//           style={styles.gradient}
//         >
//           <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
//     <View style={styles.container}>
//         {/* NAV SUPERIOR */}
//             <BlurView intensity={50} tint="light" style={styles.header}>
//               <Image source={require('../assets/logonegro.png')} style={styles.logo} />
//               <Text style={styles.headerText}>Agendar Cita Medica</Text>
//               {/* <TouchableOpacity onPress={handleLogout}>
//                 <Image source={require('../assets/puerta.png')} style={styles.menuIcon} />
//               </TouchableOpacity> */}
//             </BlurView>

//       {/* ---------- Contenido principal ---------- */}
//      <ScrollView
//      style={{ flex: 1 }}
//             contentContainerStyle={styles.scrollContainer} 
//             refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />}
//           >
//         <View style={styles.content}>
//           {/* <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Image source={require('../assets/flechaiz.png')} style={styles.backArrow} />
//           </TouchableOpacity>
//           <Text style={styles.title}>Agendar cita</Text> */}

//         {/* ----- Selección de especialidad ----- */}
//         <Text style={styles.label}>Especialidad del médico:</Text>
//         <TouchableOpacity style={styles.input} onPress={() => setShowEspecialidadModal(true)}>
//           <Text>{citaInfo.especialidad || 'Selecciona una especialidad'}</Text>
//         </TouchableOpacity>

//         {/* ----- Selección de fecha y hora ----- */}
//         <Text style={styles.label}>Fecha:</Text>
//         <TouchableOpacity style={styles.datePicker} onPress={() => setShowDatePicker(true)}>
//           <Text>{selectedDate || 'Selecciona una fecha'}</Text>
//         </TouchableOpacity>

//         {showDatePicker && (
//           <DateTimePicker
//             value={date}
//             mode="date"
//             display="default"
//             onChange={onChangeDate}
//           />
//         )}

//         {/* ----- Selección de médico y tipo ----- */}
//         <Text style={styles.label}>Nombre del médico:</Text>
//         <TouchableOpacity style={styles.input} onPress={() => setShowMedicoModal(true)}>
//           <Text>{citaInfo.medico || 'Selecciona un médico'}</Text>
//         </TouchableOpacity>

//         <Text style={styles.label}>Tipo de cita:</Text>
//         <TouchableOpacity style={styles.input} onPress={() => setShowTipoCitaModal(true)}>
//           <Text>{citaInfo.tipo || 'Selecciona un tipo de cita'}</Text>
//         </TouchableOpacity>

//         {/* ----- Datos de contacto y síntomas ----- */}
//         {/* <Text style={styles.label}>Correo:</Text>
//         <TextInput
//           style={styles.input}
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, correo: text })}
//         /> */}

//         <Text style={styles.label}>Teléfono:</Text>
//         <TextInput
//           style={styles.input}
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, telefono: text })}
//         />

//         <Text style={styles.label}>Descripción de síntomas:</Text>
//         <TextInput
//           style={styles.input}
//           onChangeText={(text) => setCitaInfo({ ...citaInfo, sintomas: text })}
//         />

//         {/* ----- Botón confirmar cita ----- */}
//         <TouchableOpacity style={styles.button} onPress={handleConfirmCita}>
//           <Text style={styles.buttonText}>CONFIRMAR CITA</Text>
//         </TouchableOpacity>

//         {/* ----- NUEVO botón: Ver mis citas ----- */}
//         <TouchableOpacity style={styles.button} onPress={fetchCitasUsuario}>
//           <Text style={styles.buttonText}>Ver mis citas</Text>
//         </TouchableOpacity>
//          </View>
//       </ScrollView>

//       {/* ======================= M O D A L E S ======================= */}

//       {/* ----- Modal: Horarios disponibles ----- */}
//       <Modal visible={showModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Horarios disponibles para {selectedDate}:</Text>
//             <FlatList
//               data={horariosDisponibles}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, hora: item });
//                     setShowModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity style={styles.button} onPress={() => setShowModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* ----- Modal: Especialidades ----- */}
//       <Modal visible={showEspecialidadModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona una especialidad:</Text>
//             <FlatList
//               data={especialidades}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 // <Pressable
//                 //   style={styles.horarioItem}
//                 //   onPress={() => {
//                 //     setCitaInfo({ ...citaInfo, especialidad: item });
//                 //     setShowEspecialidadModal(false);
//                 //   }}
//                 // >
//                 //   <Text style={styles.horarioText}>{item}</Text>
//                 // </Pressable>
//         <Pressable
//   style={styles.horarioItem}
//   onPress={async () => {
//     setCitaInfo({ ...citaInfo, especialidad: item });
//     setShowEspecialidadModal(false);

//     // 🔹 Filtrar médicos por especialidad (URL actualizada)
//     try {
//       const response = await axios.get(
//         `https://www.fancyplus.digital/api/medicos/medicos/especialidad/${encodeURIComponent(item)}`
//       );
//       setMedicosAPI(response.data);
//     } catch (error) {
//       console.error('Error al filtrar médicos:', error);
//       setMedicosAPI([]);
//     }
//   }}
// >
//   <Text style={styles.horarioText}>{item}</Text>
// </Pressable>



//               )}
//             />
//             <TouchableOpacity style={styles.button} onPress={() => setShowEspecialidadModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* ----- Modal: Médicos ----- */}
//       <Modal visible={showMedicoModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona un médico:</Text>
//             <FlatList
//               data={medicosAPI}
//               keyExtractor={(item) => item.id.toString()}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, medico: `${item.name} ${item.apellidos}`  });
//                     setSelectedMedicoId(item.id);
//                     setShowMedicoModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{`${item.name} ${item.apellidos} - ${item.especialidad}`} </Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity style={styles.button} onPress={() => setShowMedicoModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* ----- Modal: Tipos de cita ----- */}
//       <Modal visible={showTipoCitaModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Selecciona un tipo de cita:</Text>
//             <FlatList
//               data={tiposCita}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <Pressable
//                   style={styles.horarioItem}
//                   onPress={() => {
//                     setCitaInfo({ ...citaInfo, tipo: item });
//                     setShowTipoCitaModal(false);
//                   }}
//                 >
//                   <Text style={styles.horarioText}>{item}</Text>
//                 </Pressable>
//               )}
//             />
//             <TouchableOpacity style={styles.button} onPress={() => setShowTipoCitaModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* ----- Modal: Confirmación de cita ----- */}
//       <Modal visible={showConfirmationModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Información de la cita:</Text>
//             <Text>Especialidad: {citaInfo.especialidad}</Text>
//             <Text>Médico: {citaInfo.medico}</Text>
//             <Text>Fecha: {selectedDate}</Text>
//             <Text>Hora: {citaInfo.hora}</Text>
//             <Text>Tipo de cita: {citaInfo.tipo}</Text>
//             {/* <Text>Correo: {citaInfo.correo}</Text> */}
//             <Text>Teléfono: {citaInfo.telefono}</Text>
//             <Text>Síntomas: {citaInfo.sintomas}</Text>

//             <TouchableOpacity style={styles.button} onPress={confirmAndNavigate}>
//               <Text style={styles.buttonText}>Confirmar Cita</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.button} onPress={() => setShowConfirmationModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* ----- NUEVO Modal: Citas del usuario ----- */}
//       <Modal visible={showCitasModal} transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Mis citas programadas</Text>
//             {citasUsuario.length === 0 ? (
//               <Text>No tienes citas agendadas</Text>
//             ) : (
//               <FlatList
//                 data={citasUsuario}
//                 keyExtractor={(item) => item.id_cita.toString()}
//                 renderItem={({ item }) => (
//                   <View style={styles.citaCard}>
//                     <Text style={styles.citaText}>📅 Fecha: {item.fecha}</Text>
//                     <Text style={styles.citaText}>🕒 Hora: {item.hora}</Text>
//                     <Text style={styles.citaText}>👨‍⚕️ Médico: {item.medico}</Text>
//                     <Text style={styles.citaText}>🩺 Especialidad: {item.especialidad}</Text>
//                     <Text style={styles.citaText}>📨 Correo: {item.correo}</Text>

//                     <TouchableOpacity
//                       style={styles.cancelButton}
//                       onPress={() => confirmarCancelacion(item.id_cita)}
//                     >
//                       <Text style={styles.cancelButtonText}>Cancelar cita</Text>
//                     </TouchableOpacity>
//                   </View>
//                 )}
//               />
//             )}
//             <TouchableOpacity style={styles.button} onPress={() => setShowCitasModal(false)}>
//               <Text style={styles.buttonText}>Cerrar</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//       {/* NAV INFERIOR */}
//       <BlurView intensity={50} tint="light" style={styles.bottomNav}>
//         {/* Ícono Casa */}
//         <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
//           <Image source={require('../assets/casa.png')} style={styles.navIcon} />
//         </TouchableOpacity>
      
//         {/* Ícono Monitoreo de Postura */}
//         <TouchableOpacity onPress={() => navigation.navigate('Monitoreo de Postura')}>
//           <Image source={require('../assets/postura.png')} style={styles.navIcon} />
//         </TouchableOpacity>
      
//         {/* Espacio para el botón de emergencia */}
//         <View style={{ width: 70 }} />
      
//         {/* Ícono Contactos Médicos */}
//         <TouchableOpacity onPress={() => navigation.navigate('Contactos Médicos')}>
//           <Image source={require('../assets/doctor.png')} style={styles.navIcon} />
//         </TouchableOpacity>
      
//         {/* Ícono Agendar Cita Médica */}
//         <TouchableOpacity onPress={() => navigation.navigate('Agendar Cita Médica')}>
//           <Image source={require('../assets/calendario.png')} style={styles.navIcon} />
//         </TouchableOpacity>
//       </BlurView>
      
//       {/* Botón de Emergencia flotante */}
//       <TouchableOpacity
//         style={styles.floatingEmergencyButton}
//         onPress={handleEmergency}
//       >
//         <Image source={require('../assets/emergencia.png')} style={styles.floatingImage} />
//       </TouchableOpacity>
//     </View>
//     </LinearGradient>
//   );
// }




// screens/CitaScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity, StatusBar,
  TextInput, ScrollView, Modal, FlatList, Pressable, Platform, Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { RefreshControl } from 'react-native-gesture-handler';
import * as Linking from 'expo-linking';
import { Calendar } from "react-native-calendars";
import * as Location from 'expo-location';

export default function CitaScreen() {
  const [user, setUser] = useState(null); // { iduser, nombre, ... }
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
const [showPremiumAlert, setShowPremiumAlert] = useState(false);
  /* ----------------------- Estados básicos ----------------------- */
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showModal, setShowModal] = useState(false); // Horarios modal
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [showTipoCitaModal, setShowTipoCitaModal] = useState(false);
  const [showMedicoModal, setShowMedicoModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [medicosAPI, setMedicosAPI] = useState([]);
  const [selectedMedicoId, setSelectedMedicoId] = useState(null);
const [horariosFiltrados, setHorariosFiltrados] = useState(horariosDisponibles);
const [markedDates, setMarkedDates] = useState({});

  /* ------------------ NUEVOS estados para citas ------------------ */
  const [showCitasModal, setShowCitasModal] = useState(false);
  const [citasUsuario, setCitasUsuario] = useState([]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const [citaInfo, setCitaInfo] = useState({
    tipo: '',
    medico: '',
    especialidad: '',
    hora: '',
    correo: '',
    telefono: '',
    sintomas: '',
  });

  /* ------------------- Datos estáticos de demo ------------------- */
  const horariosDisponibles = [
    '09:00:00', '10:00:00', '11:00:00', '13:00:00', '14:30:00', '16:00:00'
  ];
  const tiposCita = ['Consulta', 'Seguimiento', 'Urgencia'];

  /* ------------------ Cargar sesión y datos iniciales ------------ */
useEffect(() => {
  const fetchUserSession = async () => {
    try {
      const session = await AsyncStorage.getItem('userSession');
      if (session) {
        const parsed = JSON.parse(session);
        setUser(parsed);

        // Verificar tipo de cuenta desde la sesión
        const type = String(parsed.account_type || parsed.accountType || '')
          .trim()
          .toLowerCase();

        // Si es free, mostrar alerta y bloquear
        if (type === 'free') {
          setShowPremiumAlert(true);
        }
      }
    } catch (err) {
      console.log('Error cargando session:', err);
    }
  };

  fetchUserSession();
}, []);
  
useEffect(() => {
  if (showDatePicker && selectedMedicoId) {
    fetchDisponibilidadesMes(selectedMedicoId);
  }
}, [showDatePicker, selectedMedicoId]);


  /* -------------- Helper: obtener médicos según tipo ------------ */
  const fetchMedicosForTipo = async (tipoSeleccionado) => {
    try {
      // Si no hay usuario logueado, no hacemos llamadas dependientes de iduser
      const uid = user?.iduser || user?.id;
      if (tipoSeleccionado === 'Seguimiento') {
        if (!uid) {
          setMedicosAPI([]);
          return;
        }
        const resp = await axios.get(
          `https://www.fancyplus.digital/api/medicos/medicos/seguimiento/${uid}`
        );
        // Aseguramos que la respuesta sea array
        setMedicosAPI(Array.isArray(resp.data) ? resp.data : []);
      } else {
        // Consulta o Urgencia -> todos + seguimiento (si existe)
        const [allResp, seguimientoResp] = await Promise.allSettled([
          axios.get('https://www.fancyplus.digital/api/medicos/medicos'),
          uid ? axios.get(`https://www.fancyplus.digital/api/medicos/medicos/seguimiento/${uid}`) : Promise.resolve({ data: [] })
        ]);

        const all = allResp.status === 'fulfilled' && Array.isArray(allResp.value.data) ? allResp.value.data : [];
        const seg = seguimientoResp.status === 'fulfilled' && Array.isArray(seguimientoResp.value.data) ? seguimientoResp.value.data : [];

        // Combinar sin duplicados (por id) y poner seguimiento al inicio si existe
        const map = new Map();
        seg.forEach(m => map.set(m.id, m));
        all.forEach(m => {
          if (!map.has(m.id)) map.set(m.id, m);
        });

        // Convertimos a array y ordenamos para poner seguimiento primero (si había)
        const combined = Array.from(map.values());
        // Si seguimiento existe, moverlo al principio
        if (seg.length > 0) {
          const segIds = new Set(seg.map(s => s.id));
          combined.sort((a, b) => (segIds.has(a.id) ? -1 : 1));
        }

        setMedicosAPI(combined);
      }
    } catch (err) {
      console.error('Error al obtener médicos por tipo:', err.response?.data || err.message);
      setMedicosAPI([]);
    }
  };

  /* ------------------ Date picker y selección hora --------------- */
  // const onChangeDate = (event, selected) => {
  //   if (event.type === 'set') {
  //     const currentDate = selected || date;
  //     setShowDatePicker(Platform.OS === 'ios');
  //     setDate(currentDate);
  //     setSelectedDate(currentDate.toDateString());
  //     setShowModal(true); // Mostrar lista de horas
  //   } else {
  //     setShowDatePicker(false);
  //   }
  // };
const onChangeDate = async (event, selected) => {
  if (event.type === 'set') {
    const currentDate = selected || date;
    setShowDatePicker(Platform.OS === 'ios');
    setDate(currentDate);
    const fechaStr = currentDate.toISOString().split('T')[0];
    setSelectedDate(fechaStr);
    if (!selectedMedicoId) {
      alert("Debes seleccionar un médico primero");
      return;
    }
    // 🔹 Verificar disponibilidad antes de mostrar horarios
    const disponibilidad = await fetchDisponibilidad(fechaStr, selectedMedicoId, false);
    if (disponibilidad.length === 0) {
      alert("No hay horarios disponibles para este día.");
      return;
    }
    setHorariosFiltrados(disponibilidad);
    setShowModal(true); // Mostrar modal con horas
  } else {
    setShowDatePicker(false);
  }
};

  /* -------------------- Validación y confirmación ---------------- */
  const handleConfirmCita = () => {
    if (
      !citaInfo.tipo || !citaInfo.medico || !selectedDate || !citaInfo.hora ||
      !citaInfo.telefono || !citaInfo.sintomas || !selectedMedicoId
    ) {
      alert('⚠️ Todos los campos son obligatorios');
      return;
    }
    setShowConfirmationModal(true);
  };

  /* ------------------- Conversión hora a 24h --------------------- */
  const convertirHora24 = (horaStr) => {
    // si ya viene formato HH:MM:SS lo dejamos
    if (horaStr.includes(':') && horaStr.length >= 5) return horaStr;
    // si viene '09:00' -> '09:00:00'
    if (horaStr.includes(':')) return `${horaStr}:00`;
    return horaStr;
  };

  /* ------------------ Enviar cita al servidor -------------------- */
  const confirmAndNavigate = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        alert('❌ Token no encontrado. Inicia sesión nuevamente.');
        return;
      }

      const payload = {
        especialidad: citaInfo.especialidad,
        medico: citaInfo.medico,
        fecha: date.toISOString().split('T')[0],
        hora: convertirHora24(citaInfo.hora),
        tipo: citaInfo.tipo,
        correo: citaInfo.correo,
        telefono: citaInfo.telefono,
        sintomas: citaInfo.sintomas,
        idmedico: selectedMedicoId
      };

      const response = await axios.post(
        'https://www.fancyplus.digital/api/users/guardar-cita',
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.status === 201 || response.status === 200) {
        alert('✅ Cita guardada correctamente');
        navigation.navigate('Inicio');
      } else {
        alert('⚠️ Error al guardar la cita');
      }
    } catch (error) {
      console.error('❌ ERROR AL GUARDAR CITA:', error.response?.data || error.message);
      if (error.response?.data?.message) {
        alert(`⚠️ ${error.response.data.message}`);
      } else {
        alert('❌ Error al guardar cita. Inténtalo de nuevo.');
      }
    }
  };

  /* --------------- Obtener citas del usuario (modal) ------------- */
  const fetchCitasUsuario = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        alert('❌ Token no encontrado');
        return;
      }

      const response = await axios.get('https://www.fancyplus.digital/api/users/citas', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setCitasUsuario(response.data);
      setShowCitasModal(true);
    } catch (error) {
      console.error('Error al obtener citas:', error.response?.data || error.message);
      alert('Error al obtener tus citas');
    }
  };

  /* ---------------- Cancela cita  ---------------- */
  const cancelarCita = async (idCita) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        alert('Token no encontrado');
        return;
      }

      await axios.delete(`https://www.fancyplus.digital/api/users/citas/${idCita}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      fetchCitasUsuario(); // Refresca la lista
    } catch (error) {
      console.error('Error al cancelar cita:', error.response?.data || error.message);
      alert('Error al cancelar la cita');
    }
  };

  /* ---------- Confirmación antes de cancelar cita --------------- */
  const confirmarCancelacion = (idCita) => {
    Alert.alert(
      'Cancelar cita',
      '¿Estás seguro que deseas cancelar esta cita?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Sí, cancelar',
          style: 'destructive',
          onPress: () => {
            cancelarCita(idCita);
            alert('❌ Cita cancelada');
          }
        }
      ]
    );
  };
const fetchDisponibilidad = async (fecha, idMedico, marcarEnCalendario = false) => {
  try {
    const token = await AsyncStorage.getItem("token");
    if (!token) return [];
    // 🔹 Consulta disponibilidad general (true/false)
    const respDisponibilidad = await fetch(
      `https://www.fancyplus.digital/api/users/citas/check/${idMedico}/${fecha}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const dataDisponibilidad = await respDisponibilidad.json();
    console.log("Disponibilidad recibida:", dataDisponibilidad);
    // 🔹 Si no hay disponibilidad, retornamos [] y no buscamos horarios
    if (!dataDisponibilidad.disponible) {
      return [];
    }
    // 🔹 Consulta horas ocupadas
    const respCitas = await fetch(
      `https://www.fancyplus.digital/api/users/citas/${idMedico}/${fecha}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const citasOcupadas = await respCitas.json();
    // 🔹 Arreglo con todas tus horas base (6 horarios disponibles)
    const horariosBase = [
      "09:00", "10:00", "11:00", "13:00", "14:30", "16:00"
    ];
    // 🔹 Filtramos horarios disponibles
    const libres = horariosBase.filter(
      (hora) => !citasOcupadas.some((c) => c.hora === hora)
    );
    return libres;
  } catch (err) {
    console.error("Error al consultar disponibilidad:", err);
    return [];
  }
};


// const fetchDisponibilidad = async (fecha, idMedico, marcarEnCalendario = false) => {
//   try {
//     const token = await AsyncStorage.getItem("token");
//     if (!token) return [];

//     // 🔹 Consulta disponibilidad general (true/false)
//     const respDisponibilidad = await fetch(
//       `https://www.fancyplus.digital/api/users/citas/check/${idMedico}/${fecha}`,
//       { headers: { Authorization: `Bearer ${token}` } }
//     );
//     const dataDisponibilidad = await respDisponibilidad.json();

//     console.log("Disponibilidad recibida:", dataDisponibilidad);

    // 🔹 Marcar fecha en calendario
    // if (marcarEnCalendario) {
    //   setMarkedDates((prev) => ({
    //     ...prev,
    //     [fecha]: {
    //       selected: true,
    //       selectedColor: dataDisponibilidad.disponible ? "green" : "red",
    //       disableTouchEvent: !dataDisponibilidad.disponible,
    //     },
    //   }));
    // }

//     // 🔹 Si no hay disponibilidad, retornamos [] y no buscamos horarios
//     if (!dataDisponibilidad.disponible) {
//       return [];
//     }

//     // 🔹 Consulta horas ocupadas
//     const respCitas = await fetch(
//       `https://www.fancyplus.digital/api/users/citas/${idMedico}/${fecha}`,
//       { headers: { Authorization: `Bearer ${token}` } }
//     );
//     const citasOcupadas = await respCitas.json();

//     // 🔹 Arreglo con todas tus horas base
//     const horariosBase = [
//       "09:00", "09:30", "10:00", "10:30",
//       "11:00", "11:30", "12:00", "12:30",
//       "13:00", "13:30", "14:00", "14:30",
//     ];

//     // 🔹 Filtramos horarios disponibles
//     const libres = horariosBase.filter(
//       (hora) => !citasOcupadas.some((c) => c.hora === hora)
//     );

//     return libres;
//   } catch (err) {
//     console.error("Error al consultar disponibilidad:", err);
//     return [];
//   }
// };
const fetchDisponibilidadesMes = async (idMedico) => {
  try {
    const token = await AsyncStorage.getItem("token");
    if (!token) return;
    const response = await fetch(
      `https://www.fancyplus.digital/api/users/citas/disponibilidad/mes/${idMedico}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const data = await response.json();
    console.log("📅 Disponibilidades del mes:", data);
    const marks = {};
    data.forEach((d) => {
      const fechaISO = d.fecha.split("T")[0]; // yyyy-mm-dd
      marks[fechaISO] = {
        selected: true,
        selectedColor: d.disponible ? "green" : "red",
        disableTouchEvent: !d.disponible,
      };
    });
    console.log("✅ Marks construidos:", marks);
    setMarkedDates(marks);
  } catch (err) {
    console.error("❌ Error al obtener disponibilidades:", err);
  }
};


// const fetchDisponibilidadesMes = async (idMedico) => {
//   try {
//     const token = await AsyncStorage.getItem("token");
//     if (!token) return;

//     const response = await fetch(
//       `https://www.fancyplus.digital/api/users/citas/disponibilidad/mes/${idMedico}`,
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     const data = await response.json();
//     console.log("📅 Disponibilidades del mes:", data);

//     const horariosBase = [
//       "09:00","09:30","10:00","10:30",
//       "11:00","11:30","12:00","12:30",
//       "13:00","13:30","14:00","14:30",
//     ];

//     const marks = {};
// data.forEach((d) => {
//   const fechaISO = d.fecha.split("T")[0]; // yyyy-mm-dd

//   marks[fechaISO] = {
//     selected: true,
//     selectedColor: d.disponible ? "green" : "red",
//     disableTouchEvent: !d.disponible,
//   };
// });



//     console.log("✅ Marks construidos:", marks);
//     setMarkedDates(marks);

//   } catch (err) {
//     console.error("❌ Error al obtener disponibilidades:", err);
//   }
// };


// const fetchHorariosDisponibles = async (fecha, idmedico) => {
//   try {
//     const token = await AsyncStorage.getItem("token");
//     if (!token) return horariosDisponibles;

//     const response = await axios.get(
//       `https://www.fancyplus.digital/api/users/citas/disponibilidad/${idmedico}/${fecha}`,
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     const citasOcupadas = response.data.map((c) => c.hora);
//     return horariosDisponibles.filter((hora) => !citasOcupadas.includes(hora));
//   } catch (err) {
//     console.error("Error al obtener disponibilidad:", err);
//     return horariosDisponibles;
//   }
// };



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


  /* ------------------------------ UI ----------------------------- */
  return (
    <LinearGradient
      colors={['#9333ea', '#6366f1', '#3b82f6']}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradient}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <View style={styles.container}>
        <BlurView intensity={50} tint="light" style={styles.header}>
          <Image source={require('../assets/logonegro.png')} style={styles.logo} />
          <Text style={styles.headerText}>Agendar Cita Medica</Text>
        </BlurView>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContainer}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D3406E" />}
        >
          <View style={styles.content}>

            {/* ----- Tipo de cita ----- */}
            <Text style={styles.label}>Tipo de cita:</Text>
            <TouchableOpacity style={styles.input} onPress={() => setShowTipoCitaModal(true)}>
              <Text>{citaInfo.tipo || 'Selecciona un tipo de cita'}</Text>
            </TouchableOpacity>

            {/* ----- Nombre del médico ----- */}
            <Text style={styles.label}>Nombre del médico:</Text>
            <TouchableOpacity
              style={styles.input}
              onPress={() => {
                if (!citaInfo.tipo) {
                  alert('Primero selecciona el tipo de cita');
                  return;
                }
                setShowMedicoModal(true);
              }}
            >
              <Text>{citaInfo.medico || 'Selecciona un médico'}</Text>
            </TouchableOpacity>

            {/* ----- Fecha ----- */}
            {/* <Text style={styles.label}>Fecha:</Text>
            <TouchableOpacity
              style={[styles.datePicker, !selectedMedicoId && { opacity: 0.6 }]}
              onPress={() => {
                if (!selectedMedicoId) {
                  alert('Selecciona un médico antes de elegir fecha');
                  return;
                }
                setShowDatePicker(true);
              }}
            >
              <Text>{selectedDate || 'Selecciona una fecha'}</Text>
            </TouchableOpacity> */}
            <Text style={styles.label}>Fecha:</Text>
<TouchableOpacity
  style={[styles.datePicker, !selectedMedicoId && { opacity: 0.6 }]}
  onPress={() => {
    if (!selectedMedicoId) {
      alert("Selecciona un médico antes de elegir fecha");
      return;
    }
    setShowDatePicker(true); // en este caso abreremos el modal del calendario
  }}
>
  <Text>{selectedDate || "Selecciona una fecha"}</Text>
</TouchableOpacity>

            {/* ----- Especialidad (solo lectura) ----- */}
            <Text style={styles.label}>Especialidad:</Text>
            <View style={[styles.input]}>
              <Text>{citaInfo.especialidad || 'Se autocompletará al elegir médico'}</Text>
            </View>

            {/* ----- Teléfono y Síntomas ----- */}
            <Text style={styles.label}>Teléfono:</Text>
            <TextInput
              style={styles.input}
              onChangeText={(text) => setCitaInfo({ ...citaInfo, telefono: text })}
              value={citaInfo.telefono}
              keyboardType="phone-pad"
            />

            <Text style={styles.label}>Descripción de síntomas:</Text>
            <TextInput
              style={[styles.input, { height: 50 }]}
              onChangeText={(text) => setCitaInfo({ ...citaInfo, sintomas: text })}
              value={citaInfo.sintomas}
              multiline
            />

            {/* ----- Botones ----- */}
            <TouchableOpacity style={styles.button} onPress={handleConfirmCita}>
              <Text style={styles.buttonText}>CONFIRMAR CITA</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={fetchCitasUsuario}>
              <Text style={styles.buttonText}>Ver mis citas</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        
        {/* ----- Alerta Premium (modal que solo difumina el centro) ----- */}
{/* Blur y alerta solo si showPremiumAlert está activo */}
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
        Para desactivar la función de agendar una cita necesitas convertirte en cliente premium en la página oficial.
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


        {/* ======================= M O D A L E S ======================= */}


{/* ----- Modal: Calendario ----- */}
{/* ----- Modal: Selección de fecha (Calendario) ----- */}
<Modal visible={showDatePicker} transparent>
  <View style={styles.modalOverlay}>
    <View style={styles.modalContent}>
      <Text style={styles.modalTitle}>Selecciona una fecha:</Text>

<Calendar
  minDate={new Date().toISOString().split("T")[0]}
  onDayPress={async (day) => {
    const fecha = day.dateString;
    setSelectedDate(fecha);

    // 🔹 Traer horarios de ese día
    const libres = await fetchDisponibilidad(fecha, selectedMedicoId, false);
    setHorariosFiltrados(libres);

    // 🔹 Solo marcarlo como seleccionado, sin cambiar su color original
    setMarkedDates((prev) => ({
      ...prev,
      [fecha]: {
        ...(prev[fecha] || {}),
        selected: true,
      },
    }));

    setShowDatePicker(false);
    setShowModal(true);
  }}
  markedDates={markedDates}
/>


<TouchableOpacity
  style={styles.button}
  onPress={() => {
    setShowDatePicker(false); // cerrar calendario manualmente
    setShowModal(true);       // abrir horarios
  }}
>
  <Text style={styles.buttonText}>Cerrar</Text>
</TouchableOpacity>

    </View>
  </View>
</Modal>


        {/* ----- Modal: Horarios disponibles ----- */}
        <Modal visible={showModal} transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Horarios disponibles para {selectedDate}:</Text>
              {/* <FlatList
                data={horariosDisponibles}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.horarioItem}
                    onPress={() => {
                      setCitaInfo({ ...citaInfo, hora: item });
                      setShowModal(false);
                    }}
                  >
                    <Text style={styles.horarioText}>{item}</Text>
                  </Pressable>
                )}
              /> */}
              <FlatList
  data={horariosFiltrados}
  keyExtractor={(item) => item}
  renderItem={({ item }) => (
    <Pressable
      style={styles.horarioItem}
      onPress={() => {
        setCitaInfo({ ...citaInfo, hora: item });
        setShowModal(false);
      }}
    >
      <Text style={styles.horarioText}>{item}</Text>
    </Pressable>
  )}
/>

              <TouchableOpacity style={styles.button} onPress={() => setShowModal(false)}>
                <Text style={styles.buttonText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* ----- Modal: Tipo de cita ----- */}
        <Modal visible={showTipoCitaModal} transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Selecciona un tipo de cita:</Text>
              <FlatList
                data={tiposCita}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.horarioItem}
                    onPress={async () => {
                      setCitaInfo({ ...citaInfo, tipo: item, medico: '', especialidad: '', hora: '' });
                      setSelectedMedicoId(null);
                      setShowTipoCitaModal(false);
                      await fetchMedicosForTipo(item);
                    }}
                  >
                    <Text style={styles.horarioText}>{item}</Text>
                  </Pressable>
                )}
              />
              <TouchableOpacity style={styles.button} onPress={() => setShowTipoCitaModal(false)}>
                <Text style={styles.buttonText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* ----- Modal: Médicos ----- */}
        <Modal visible={showMedicoModal} transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Selecciona un médico:</Text>

              {medicosAPI.length === 0 ? (
                <View style={{ padding: 20 }}>
                  <Text>No hay médicos disponibles para esta opción.</Text>
                </View>
              ) : (
                <FlatList
                  data={medicosAPI}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item }) => (
                    <Pressable
                      style={styles.horarioItem}
                      onPress={() => {
                        setCitaInfo({
                          ...citaInfo,
                          medico: `${item.name} ${item.apellidos}`,
                          especialidad: item.especialidad || ''
                        });
                        setSelectedMedicoId(item.id);
                        setShowMedicoModal(false);
                      }}
                    >
                      <Text style={styles.horarioText}>{`${item.name} ${item.apellidos} - ${item.especialidad || '—'}`}</Text>
                    </Pressable>
                  )}
                />
              )}

              <TouchableOpacity style={styles.button} onPress={() => setShowMedicoModal(false)}>
                <Text style={styles.buttonText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* ----- Modal: Confirmación de cita ----- */}
        <Modal visible={showConfirmationModal} transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Información de la cita:</Text>
              <Text>Tipo: {citaInfo.tipo}</Text>
              <Text>Médico: {citaInfo.medico}</Text>
              <Text>Especialidad: {citaInfo.especialidad}</Text>
              <Text>Fecha: {selectedDate}</Text>
              <Text>Hora: {citaInfo.hora}</Text>
              <Text>Teléfono: {citaInfo.telefono}</Text>
              <Text>Síntomas: {citaInfo.sintomas}</Text>

              <TouchableOpacity style={styles.button} onPress={confirmAndNavigate}>
                <Text style={styles.buttonText}>Confirmar Cita</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => setShowConfirmationModal(false)}>
                <Text style={styles.buttonText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* ----- Modal: Citas del usuario ----- */}
        <Modal visible={showCitasModal} transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Mis citas programadas</Text>
              {citasUsuario.length === 0 ? (
                <Text>No tienes citas agendadas</Text>
              ) : (
                <FlatList
                  data={citasUsuario}
                  keyExtractor={(item) => item.id_cita.toString()}
                  renderItem={({ item }) => (
                    <View style={styles.citaCard}>
                      <Text style={styles.citaText}>📅 Fecha: {item.fecha}</Text>
                      <Text style={styles.citaText}>🕒 Hora: {item.hora}</Text>
                      <Text style={styles.citaText}>👨‍⚕️ Médico: {item.medico}</Text>
                      <Text style={styles.citaText}>🩺 Especialidad: {item.especialidad}</Text>
                      <Text style={styles.citaText}>📨 Correo: {item.correo}</Text>

                      <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={() => confirmarCancelacion(item.id_cita)}
                      >
                        <Text style={styles.cancelButtonText}>Cancelar cita</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                />
              )}
              <TouchableOpacity style={styles.button} onPress={() => setShowCitasModal(false)}>
                <Text style={styles.buttonText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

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
        {/* Date Picker */}
        {/* {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            minimumDate={new Date()}
            onChange={onChangeDate}
          />
        )} */}
      </View>
    </LinearGradient>
  );
}

/* ------------------------------- Estilos ------------------------------- */
const styles = StyleSheet.create({
  gradient: { flex: 1 },
 container: { flex: 1, width: '100%', height: '100%', alignItems: 'stretch' },
  scrollContainer: { flexGrow: 1, paddingBottom: 90, paddingTop: StatusBar.currentHeight + 80 },
  backContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  backArrow: { width: 40, height: 30, marginRight: 6, resizeMode: 'contain'},
  header: {
    position: 'absolute', top: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: StatusBar.currentHeight, paddingHorizontal: 20, paddingBottom: 10,
    borderBottomLeftRadius: 10, borderBottomRightRadius: 10,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)', zIndex: 10
  },
  logo: { width: 60, height: 60, resizeMode: 'contain' },
  greeting: { fontSize: 18, fontWeight: 'bold' },
  name: { fontSize: 22, fontWeight: 'bold' },
  iconImage: { width: 28, height: 28 },
  content: { width: '100%',  flexDirection: 'column', paddingHorizontal: 20, marginTop: 10 },
  titleContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  title: { fontSize: 20, fontWeight: 'bold' },
  label: { fontSize: 14, fontWeight: 'bold', marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#000000ff',
    borderRadius: 10,
    padding: 10,
    marginTop: 5,
    width: '100%',
  },
  datePicker: {
    borderWidth: 1,
    borderColor: '#000000ff',
    borderRadius: 10,
    padding: 10,
    marginTop: 5,
    width: '100%',
  },
  button: {
    backgroundColor: '#e8dbf5ff',
    padding: 10,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
    width: '50%',
    alignSelf: 'center', 
  },
  buttonText: { color: '#333', fontWeight: 'bold' },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000099',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContent: {
    backgroundColor: '#fff',
    width: '85%',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    maxHeight: '85%'
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  horarioItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    width: '100%',
    alignItems: 'center'
  },
  horarioText: { fontSize: 16 },
  /* -------- Estilos para lista de citas -------- */
  citaCard: {
    backgroundColor: '#ffffffff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    width: '100%',
  },
  citaText: { fontSize: 14 },
  cancelButton: {
    backgroundColor: '#f87171',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10
  },
  cancelButtonText: { color: '#fff', fontWeight: 'bold' },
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
  headerText: { flex: 1, fontSize: 20, fontWeight: 'bold', color: '#000', textAlign: 'center' },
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