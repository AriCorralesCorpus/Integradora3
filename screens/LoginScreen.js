// // LoginScreen.js
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ImageBackground,
//   Image,
//   KeyboardAvoidingView,
//   TouchableWithoutFeedback,
//   Keyboard,
//   Alert
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function LoginScreen({ navigation }) {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   // ✅ 1. Cerrar sesión previa automáticamente al entrar
//   useEffect(() => {
//     const limpiarSesionPrevioYRedirigir = async () => {
//       try {
//         const stored = await AsyncStorage.getItem('userSession');
//         if (stored) {
//           const user = JSON.parse(stored);

//           // Limpiar sesión en el backend
//           await fetch('https://www.fancyplus.digital/api/users/logoutMovil', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ id: user.id }),
//           });

//           // Borrar del almacenamiento local
//           await AsyncStorage.removeItem('userSession');

//           console.log('✅ Sesión previa cerrada automáticamente.');
//         }
//       } catch (error) {
//         console.error('Error al cerrar sesión previa:', error);
//       }
//     };

//     limpiarSesionPrevioYRedirigir();
//   }, []);

//   // ✅ 2. Verificar si ya hay sesión activa (por si no se cerró correctamente)
//   useEffect(() => {
//     const verificarSesionActiva = async () => {
//       try {
//         const stored = await AsyncStorage.getItem('userSession');
//         if (stored) {
//           const user = JSON.parse(stored);
//           console.log('🔄 Usuario ya logueado, redirigiendo...');

//           if (user.rol === 'medico') {
//             navigation.replace('PrimeraPantallaMedico');
//           } else {
//             navigation.replace('Inicio');
//           }
//         }
//       } catch (err) {
//         console.error('Error al verificar sesión:', err);
//       }
//     };

//     verificarSesionActiva();
//   }, []);

//   // ✅ 3. Manejar login manual
//  const handleLogin = async () => {
//   try {
//     const response = await fetch('https://www.fancyplus.digital/api/users/loginMovil', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         email: username,
//         password: password
//       }),
//     });

//     const text = await response.text(); // 👈 lee como texto

//     console.log('🔍 Respuesta cruda:', text); // 👈 inspecciona qué llegó
//     let data;
//     try {
//       data = JSON.parse(text); // intenta parsear manualmente
//     } catch (parseError) {
//       Alert.alert('Error', 'Respuesta inválida del servidor');
//       return;
//     }

//     if (response.ok && data.user) {
//       await AsyncStorage.setItem('userSession', JSON.stringify(data.user));
//       await AsyncStorage.setItem('token', data.token);

//       console.log('✅ Usuario logueado:', data.user);

//       if (data.user.rol === 'medico') {
//         navigation.replace('PrimeraPantallaMedico');
//       } else {
//         navigation.replace('Inicio');
//       }
//     } else if (data.message) {
//       Alert.alert('Error', data.message);
//     } else {
//       Alert.alert('Error', 'Credenciales incorrectas');
//     }
//   } catch (error) {
//     console.log('❌ Error fetch:', error.message);
//     Alert.alert('Error', 'Error al conectar con el servidor');
//   }
// };


//   return (
//     <ImageBackground source={require('../assets/1.png')} style={styles.background}>
//       <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoidingView}>
//         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//           <View style={styles.container}>
//             <Image source={require('../assets/logo.png')} style={styles.logo} />
//             <View style={styles.overlay}>
//               <TextInput
//                 style={styles.input}
//                 placeholder="Nombre de Usuario"
//                 onChangeText={setUsername}
//                 value={username}
//                 placeholderTextColor="#000"
//               />
//               <TextInput
//                 style={styles.input}
//                 placeholder="Contraseña"
//                 secureTextEntry
//                 onChangeText={setPassword}
//                 value={password}
//                 placeholderTextColor="#000"
//               />
//               <TouchableOpacity style={styles.button} onPress={handleLogin}>
//                 <Text style={styles.buttonText}>INICIAR SESIÓN</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </TouchableWithoutFeedback>
//       </KeyboardAvoidingView>
//     </ImageBackground>
//   );
// }

// // ✅ Estilos sin cambios
// const styles = StyleSheet.create({
//   background: {
//     flex: 1,
//     resizeMode: 'cover',
//     justifyContent: 'center',
//   },
//   keyboardAvoidingView: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   logo: {
//     width: 230,
//     height: 200,
//     resizeMode: 'contain',
//     position: 'absolute',
//     top: 60,
//   },
//   overlay: {
//     width: '80%',
//     backgroundColor: 'rgba(255, 255, 255, 0.28)',
//     padding: 40,
//     borderRadius: 10,
//     alignItems: 'center',
//     top: 130,
//   },
//   input: {
//     width: '100%',
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     padding: 12,
//     marginBottom: 20,
//     borderRadius: 10,
//     textAlign: 'center',
//     borderWidth: 1,
//     borderColor: '#000',
//     top: 10,
//   },
//   button: {
//     backgroundColor: '#FFF',
//     paddingVertical: 12,
//     paddingHorizontal: 12,
//     borderRadius: 10,
//     marginTop: 20,
//   },
//   buttonText: {
//     fontSize: 18,
//     color: '#004c8c',
//     fontWeight: 'bold',
//   },
// });  

























//screens/LoginScreen.js
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ImageBackground,
//   Image,
//   KeyboardAvoidingView,
//   TouchableWithoutFeedback,
//   Keyboard,
//   Alert,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// // OAuth
// import * as WebBrowser from 'expo-web-browser';
// import * as Google from 'expo-auth-session/providers/google';
// import * as Facebook from 'expo-auth-session/providers/facebook';
// import {
//   useAuthRequest as useAuthRequestGithub,
//   makeRedirectUri,
//   ResponseType,
// } from 'expo-auth-session';

// WebBrowser.maybeCompleteAuthSession();

// export default function LoginScreen({ navigation }) {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   const BACKEND_SOCIAL_URL = 'https://www.fancyplus.digital/api/users/google-login';

//   // Google
// const [requestGoogle, responseGoogle, promptGoogle] = Google.useAuthRequest({
//   clientId: '629267363836-tbee2l9ekp3va6jjcuklped818c971kk.apps.googleusercontent.com',
//   webClientId: '629267363836-tbee2l9ekp3va6jjcuklped818c971kk.apps.googleusercontent.com',
//   scopes: ['openid', 'profile', 'email'],
//   selectAccount: true,
//   redirectUri: 'https://auth.expo.io/@estefany.cor/fancy-plus', // ← URI fija
// });

//  // Facebook
// console.log('🔗 Redirect URI Facebook:', makeRedirectUri({ useProxy: true }));

// const [requestFacebook, responseFacebook, promptFacebook] = Facebook.useAuthRequest({
//   clientId: '770906528603381',
//   scopes: ['public_profile', 'email'],
//   responseType: 'token',
//   redirectUri: 'https://auth.expo.io/@estefany.cor/fancy-plus',
// });


//   // GitHub (manual)
//   const discoveryGithub = {
//     authorizationEndpoint: 'https://github.com/login/oauth/authorize',
//     tokenEndpoint: 'https://github.com/login/oauth/access_token',
//   };

//   const [requestGithub, responseGithub, promptGithub] = useAuthRequestGithub(
//     {
//       clientId: '<TU_CLIENT_ID_GITHUB>',
//       scopes: ['user:email'],
//       redirectUri: makeRedirectUri({ useProxy: true }),
//     },
//     discoveryGithub
//   );

//   // Logout automático
//   useEffect(() => {
//     const cerrarSesion = async () => {
//       const stored = await AsyncStorage.getItem('userSession');
//       if (stored) {
//         const user = JSON.parse(stored);
//         await fetch('https://www.fancyplus.digital/api/users/logoutMovil', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ id: user.id }),
//         });
//         await AsyncStorage.removeItem('userSession');
//       }
//     };
//     cerrarSesion();
//   }, []);

//   // Si ya está logueado
//   useEffect(() => {
//     const verificarSesion = async () => {
//       const stored = await AsyncStorage.getItem('userSession');
//       if (stored) {
//         const user = JSON.parse(stored);
//         navigation.replace(user.rol === 'medico' ? 'PrimeraPantallaMedico' : 'Inicio');
//       }
//     };
//     verificarSesion();
//   }, []);

//   // Google response
//   useEffect(() => {
//     if (responseGoogle?.type === 'success') {
//       loginGoogleBackend(responseGoogle.authentication.idToken);
//     }
//   }, [responseGoogle]);

//   // Facebook response
//   useEffect(() => {
//     if (responseFacebook?.type === 'success') {
//       loginSocialBackend('facebook', responseFacebook.authentication.accessToken);
//     }
//   }, [responseFacebook]);

//   // GitHub response
//   useEffect(() => {
//     if (responseGithub?.type === 'success') {
//       const code = responseGithub.params.code;
//       loginSocialBackend('github', code); // En tu backend debes intercambiar el code por access_token
//     }
//   }, [responseGithub]);

//   const handleLogin = async () => {
//     try {
//       const response = await fetch('https://www.fancyplus.digital/api/users/loginMovil', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           email: username,
//           password: password,
//         }),
//       });

//       const text = await response.text();
//       let data;
//       try {
//         data = JSON.parse(text);
//       } catch (e) {
//         Alert.alert('Error', 'Respuesta inválida del servidor');
//         return;
//       }

//       if (response.ok && data.user) {
//         await AsyncStorage.setItem('userSession', JSON.stringify(data.user));
//         await AsyncStorage.setItem('token', data.token);
//         navigation.replace(data.user.rol === 'medico' ? 'PrimeraPantallaMedico' : 'Inicio');
//       } else {
//         Alert.alert('Error', data.message || 'Credenciales incorrectas');
//       }
//     } catch (err) {
//       Alert.alert('Error', 'No se pudo conectar con el servidor');
//     }
//   };

//   const loginGoogleBackend = async (idToken) => {
//   try {
//     const response = await fetch(BACKEND_GOOGLE_URL, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ token: idToken }),
//     });

//     const data = await response.json();

//     if (response.ok && data.user) {
//       await AsyncStorage.setItem('userSession', JSON.stringify(data.user));
//       await AsyncStorage.setItem('token', data.token);
//       navigation.replace(data.user.rol === 'medico' ? 'PrimeraPantallaMedico' : 'Inicio');
//     } else {
//       Alert.alert('Error', data.message || 'No autorizado');
//     }
//   } catch (e) {
//     console.log('❌ Error login con Google:', e);
//     Alert.alert('Error', 'No se pudo verificar la cuenta de Google');
//   }
// };

//   const loginSocialBackend = async (provider, token) => {
//     try {
//       const response = await fetch(BACKEND_SOCIAL_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ provider, token }),
//       });

//       const data = await response.json();

//       if (response.ok && data.user) {
//         await AsyncStorage.setItem('userSession', JSON.stringify(data.user));
//         await AsyncStorage.setItem('token', data.token);
//         navigation.replace(data.user.rol === 'medico' ? 'PrimeraPantallaMedico' : 'Inicio');
//       } else {
//         Alert.alert('Error', data.message || 'No autorizado');
//       }
//     } catch (e) {
//       console.log('❌ Error login social:', e);
//       Alert.alert('Error', 'No se pudo verificar la cuenta');
//     }
//   };

//   return (
//     <ImageBackground source={require('../assets/1.png')} style={styles.background}>
//       <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoidingView}>
//         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//           <View style={styles.container}>
//             <Image source={require('../assets/logo.png')} style={styles.logo} />
//             <View style={styles.overlay}>
//               <TextInput
//                 style={styles.input}
//                 placeholder="Nombre de Usuario"
//                 onChangeText={setUsername}
//                 value={username}
//                 placeholderTextColor="#000"
//               />
//               <TextInput
//                 style={styles.input}
//                 placeholder="Contraseña"
//                 secureTextEntry
//                 onChangeText={setPassword}
//                 value={password}
//                 placeholderTextColor="#000"
//               />
//               <TouchableOpacity style={styles.button} onPress={handleLogin}>
//                 <Text style={styles.buttonText}>INICIAR SESIÓN</Text>
//               </TouchableOpacity>

//              <TouchableOpacity
//   style={[styles.button, { backgroundColor: '#db4437' }]}
//   disabled={!requestGoogle}
//   onPress={() => promptGoogle()}>
//   <Text style={[styles.buttonText, { color: '#fff' }]}>
//     Continuar con Google
//   </Text>
// </TouchableOpacity>


//               <TouchableOpacity style={[styles.button, { backgroundColor: '#1877f2' }]} onPress={() => promptFacebook()}>
//                 <Text style={[styles.buttonText, { color: '#fff' }]}>Continuar con Facebook</Text>
//               </TouchableOpacity>

//               <TouchableOpacity style={[styles.button, { backgroundColor: '#000' }]} onPress={() => promptGithub()}>
//                 <Text style={[styles.buttonText, { color: '#fff' }]}>Continuar con GitHub</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </TouchableWithoutFeedback>
//       </KeyboardAvoidingView>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   background: { flex: 1, resizeMode: 'cover', justifyContent: 'center' },
//   keyboardAvoidingView: { flex: 1, justifyContent: 'center' },
//   container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   logo: { width: 230, height: 200, resizeMode: 'contain', position: 'absolute', top: 60 },
//   overlay: {
//     width: '80%',
//     backgroundColor: 'rgba(255, 255, 255, 0.28)',
//     padding: 40,
//     borderRadius: 10,
//     alignItems: 'center',
//     top: 130,
//   },
//   input: {
//     width: '100%',
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     padding: 12,
//     marginBottom: 20,
//     borderRadius: 10,
//     textAlign: 'center',
//     borderWidth: 1,
//     borderColor: '#000',
//     top: 10,
//   },
//   button: {
//     backgroundColor: '#FFF',
//     paddingVertical: 12,
//     paddingHorizontal: 12,
//     borderRadius: 10,
//     marginTop: 20,
//   },
//   buttonText: {
//     fontSize: 18,
//     color: '#004c8c',
//     fontWeight: 'bold',
//   },
// });


































import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BlurView } from 'expo-blur';
import { AntDesign, FontAwesome } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import * as Facebook from 'expo-auth-session/providers/facebook';
import {
  useAuthRequest as useAuthRequestGithub,
  makeRedirectUri,
  ResponseType,
} from 'expo-auth-session';


WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Estado para mostrar/ocultar contraseña
const [showPassword, setShowPassword] = useState(false);


  const BACKEND_LOGIN_URL = 'https://www.fancyplus.digital/api/users/loginMovil';

  const handleLogin = async () => {
  setIsSubmitting(true);
  try {
    const response = await fetch(BACKEND_LOGIN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: username,
        password: password,
      }),
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      Alert.alert('Error', 'Respuesta inválida del servidor');
      setIsSubmitting(false);
      return;
    }

    if (response.ok && data.user) {
      await AsyncStorage.setItem('userSession', JSON.stringify(data.user));
      await AsyncStorage.setItem('token', data.token);
      navigation.replace(
        data.user.rol === 'medico' ? 'PrimeraPantallaMedico' : 'Inicio'
      );
    } else {
      Alert.alert('Error', data.message || 'Credenciales incorrectas');
    }
  } catch (err) {
    Alert.alert('Error', 'No se pudo conectar con el servidor');
  }
  setIsSubmitting(false);
};


  // Facebook Auth
  const [requestFacebook, responseFacebook, promptFacebook] = Facebook.useAuthRequest({
    clientId: '770906528603381',
    scopes: ['public_profile', 'email'],
    responseType: 'token',
    redirectUri: 'https://auth.expo.io/@estefany.cor/fancy-plus',
  });

  // GitHub Auth
  const discoveryGithub = {
    authorizationEndpoint: 'https://github.com/login/oauth/authorize',
    tokenEndpoint: 'https://github.com/login/oauth/access_token',
  };
  const [requestGithub, responseGithub, promptGithub] = useAuthRequestGithub(
    {
      clientId: '<TU_CLIENT_ID_GITHUB>',
      scopes: ['user:email'],
      redirectUri: makeRedirectUri({ useProxy: true }),
      responseType: ResponseType.Code,
    },
    discoveryGithub
  );

  // Cierre automático de sesión
  useEffect(() => {
    const cerrarSesion = async () => {
      const stored = await AsyncStorage.getItem('userSession');
      if (stored) {
        const user = JSON.parse(stored);
        await fetch('https://www.fancyplus.digital/api/users/logoutMovil', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: user.id }),
        });
        await AsyncStorage.removeItem('userSession');
      }
    };
    cerrarSesion();
  }, []);

  // Verificar si ya está logueado
  useEffect(() => {
    const verificarSesion = async () => {
      const stored = await AsyncStorage.getItem('userSession');
      if (stored) {
        const user = JSON.parse(stored);
        navigation.replace(user.rol === 'medico' ? 'PrimeraPantallaMedico' : 'Inicio');
      }
    };
    verificarSesion();
  }, []);



return (
  <ImageBackground source={require('../assets/1.png')} style={styles.background}>
    <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoidingView}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Image source={require('../assets/logo.png')} style={styles.logo} />

          <BlurView intensity={50} tint="light" style={styles.overlay}>
            <TextInput
              style={styles.input}
              placeholder="Nombre de Usuario"
              onChangeText={setUsername}
              value={username}
              placeholderTextColor="#000"
            />
         <View style={styles.passwordContainer}>
  <TextInput
    style={styles.passwordInput}
    placeholder="Contraseña"
    secureTextEntry={!showPassword}
    onChangeText={setPassword}
    value={password}
    placeholderTextColor="#000"
  />
  <TouchableOpacity
    onPress={() => setShowPassword(!showPassword)}
    style={styles.eyeIcon}
  >
    <FontAwesome
      name={showPassword ? "eye-slash" : "eye"}
      size={20}
      color="#000"
    />
  </TouchableOpacity>
</View>

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>INICIAR SESIÓN</Text>
            </TouchableOpacity>
          </BlurView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  </ImageBackground>
);
}

const styles = StyleSheet.create({
  background: { flex: 1, resizeMode: 'cover', justifyContent: 'center' },
  keyboardAvoidingView: { flex: 1, justifyContent: 'center' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 230, height: 200, resizeMode: 'contain', position: 'absolute', top: 60 },
  overlay: {
    width: '80%',
    padding: 40,
    borderRadius: 10,
    alignItems: 'center',
    top: 130,
    overflow: 'hidden',
  },
  input: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 12,
    marginBottom: 20,
    borderRadius: 10,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#000',
    top: 10,
  },
  button: {
    backgroundColor: '#FFF',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    fontSize: 18,
    color: '#004c8c',
    fontWeight: 'bold',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    gap: 15,
  },
  passwordContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  width: '100%',
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  borderRadius: 10,
  borderWidth: 1,
  borderColor: '#000',
  marginBottom: 20,
  paddingHorizontal: 10,
  top: 10,
},
passwordInput: {
  flex: 1,
  paddingVertical: 12,
  paddingLeft: 10,
  textAlign: 'left',
},
eyeIcon: {
  padding: 12,
},
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
























// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ImageBackground,
//   Image,
//   KeyboardAvoidingView,
//   TouchableWithoutFeedback,
//   Keyboard,
//   Alert,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { BlurView } from 'expo-blur';
// import { AntDesign, FontAwesome } from '@expo/vector-icons';
// import * as WebBrowser from 'expo-web-browser';
// import * as Google from 'expo-auth-session/providers/google';
// import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
// import { auth } from "../config/firebaseConfig";

// WebBrowser.maybeCompleteAuthSession();

// export default function LoginScreen({ navigation }) {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const BACKEND_LOGIN_URL = 'https://www.fancyplus.digital/api/users/loginMovil';

//   const handleLogin = async () => {
//     setIsSubmitting(true);
//     try {
//       const response = await fetch(BACKEND_LOGIN_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           email: username,
//           password: password,
//         }),
//       });

//       const text = await response.text();
//       let data;
//       try {
//         data = JSON.parse(text);
//       } catch (e) {
//         Alert.alert('Error', 'Respuesta inválida del servidor');
//         setIsSubmitting(false);
//         return;
//       }

//       if (response.ok && data.user) {
//         await AsyncStorage.setItem('userSession', JSON.stringify(data.user));
//         await AsyncStorage.setItem('token', data.token);
//         navigation.replace(
//           data.user.rol === 'medico' ? 'PrimeraPantallaMedico' : 'Inicio'
//         );
//       } else {
//         Alert.alert('Error', data.message || 'Credenciales incorrectas');
//       }
//     } catch (err) {
//       Alert.alert('Error', 'No se pudo conectar con el servidor');
//     }
//     setIsSubmitting(false);
//   };

// // =========================
// // GOOGLE SIGN-IN (Expo Go)
// // =========================
// const GOOGLE_WEB_CLIENT_ID = '142104466970-nl39h4ipp7u7c770026nigu4tngij8d0.apps.googleusercontent.com';

// const [requestGoogle, responseGoogle, promptGoogle] = Google.useIdTokenAuthRequest({
//   clientId: GOOGLE_WEB_CLIENT_ID,
// });

//   useEffect(() => {
//     const signInToFirebase = async () => {
//       if (responseGoogle?.type === 'success') {
//         try {
//           const idToken = responseGoogle.params?.id_token;
//           if (!idToken) {
//             Alert.alert('Google', 'No se recibió id_token');
//             return;
//           }
//           const credential = GoogleAuthProvider.credential(idToken);
//           const result = await signInWithCredential(auth, credential);
//           const firebaseIdToken = await result.user.getIdToken();

//           const session = {
//             id: result.user.uid,
//             email: result.user.email,
//             nombre: result.user.displayName,
//             foto: result.user.photoURL,
//             rol: 'paciente',
//             provider: 'google',
//           };

//           await AsyncStorage.setItem('userSession', JSON.stringify(session));
//           await AsyncStorage.setItem('token', firebaseIdToken);

//           navigation.replace('Inicio');
//         } catch (e) {
//           console.log(e);
//           Alert.alert('Google', 'No se pudo iniciar sesión con Google');
//         }
//       }
//     };
//     signInToFirebase();
//   }, [responseGoogle, navigation]);

//   return (
//     <ImageBackground source={require('../assets/1.png')} style={styles.background}>
//       <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoidingView}>
//         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//           <View style={styles.container}>
//             <Image source={require('../assets/logo.png')} style={styles.logo} />

//             <BlurView intensity={50} tint="light" style={styles.overlay}>
//               <TextInput
//                 style={styles.input}
//                 placeholder="Nombre de Usuario"
//                 onChangeText={setUsername}
//                 value={username}
//                 placeholderTextColor="#000"
//               />

//               <View style={styles.passwordContainer}>
//                 <TextInput
//                   style={styles.passwordInput}
//                   placeholder="Contraseña"
//                   secureTextEntry={!showPassword}
//                   onChangeText={setPassword}
//                   value={password}
//                   placeholderTextColor="#000"
//                 />
//                 <TouchableOpacity
//                   onPress={() => setShowPassword(!showPassword)}
//                   style={styles.eyeIcon}
//                 >
//                   <FontAwesome
//                     name={showPassword ? 'eye-slash' : 'eye'}
//                     size={20}
//                     color="#000"
//                   />
//                 </TouchableOpacity>
//               </View>

//               <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={isSubmitting}>
//                 <Text style={styles.buttonText}>
//                   {isSubmitting ? 'ENTRANDO...' : 'INICIAR SESIÓN'}
//                 </Text>
//               </TouchableOpacity>

//               {/* Botón solo de Google */}
//               <View style={{ marginTop: 12 }}>
//                 <TouchableOpacity
//                   style={styles.googleButton}
//                   onPress={() => promptGoogle()}
//                   disabled={!requestGoogle}
//                 >
//                   <AntDesign name="google" size={24} color="#DB4437" />
//                 </TouchableOpacity>
//               </View>
//             </BlurView>
//           </View>
//         </TouchableWithoutFeedback>
//       </KeyboardAvoidingView>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   background: { flex: 1, resizeMode: 'cover', justifyContent: 'center' },
//   keyboardAvoidingView: { flex: 1, justifyContent: 'center' },
//   container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   logo: { width: 230, height: 200, resizeMode: 'contain', position: 'absolute', top: 60 },
//   overlay: {
//     width: '80%',
//     padding: 40,
//     borderRadius: 10,
//     alignItems: 'center',
//     top: 130,
//     overflow: 'hidden',
//   },
//   input: {
//     width: '100%',
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     padding: 12,
//     marginBottom: 20,
//     borderRadius: 10,
//     textAlign: 'center',
//     borderWidth: 1,
//     borderColor: '#000',
//     top: 10,
//   },
//   button: {
//     backgroundColor: '#FFF',
//     paddingVertical: 12,
//     paddingHorizontal: 12,
//     borderRadius: 10,
//     marginTop: 20,
//   },
//   buttonText: {
//     fontSize: 18,
//     color: '#004c8c',
//     fontWeight: 'bold',
//   },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     width: '100%',
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#000',
//     marginBottom: 20,
//     paddingHorizontal: 10,
//     top: 10,
//   },
//   passwordInput: {
//     flex: 1,
//     paddingVertical: 12,
//     paddingLeft: 10,
//     textAlign: 'left',
//   },
//   eyeIcon: {
//     padding: 12,
//   },
//   googleButton: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     borderWidth: 1,
//     borderColor: '#000',
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });
