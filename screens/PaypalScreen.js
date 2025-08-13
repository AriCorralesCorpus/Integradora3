import React, { useEffect } from 'react';
import { View, ActivityIndicator, Alert, Linking } from 'react-native';
import * as LinkingModule from 'expo-linking'; // para deep linking en Expo
import AsyncStorage from '@react-native-async-storage/async-storage';


// 📌 Usa tu Client ID y Secret desde PayPal Developer (no el email)
const clientId = "ASsU8SSHdqP-rzQV6Iq8ODWDamtUlQxsGB2MZcFalh8hm9BCpu5lNVTyRi8oAYeF_Utimj53wkVfZeeS";
const secret = "EPN8p0cGi3_dTfptyMPHYU8XNVvMRgE65Z2pSyvhUEmk4w1uoMGZIa0fSt_JrQFv4z98y2WqCxMBNdwC";

export default function PaypalScreen({ route, navigation }) {
  const { iduser } = route.params;

  useEffect(() => {
    // Escuchar el retorno desde PayPal
    const handleDeepLink = async (event) => {
      const url = event.url;
      if (url.includes('paypal-success')) {
        await capturePayment();
      } else if (url.includes('paypal-cancel')) {
        Alert.alert("Pago cancelado");
        navigation.goBack();
      }
    };

    const subscription = Linking.addEventListener('url', handleDeepLink);
    createOrder();

    return () => {
      subscription.remove();
    };
  }, []);

  const createOrder = async () => {
    try {
      // Paso 1: Obtener token OAuth2
      const auth = btoa(`${clientId}:${secret}`);
      const tokenRes = await fetch('https://api-m.sandbox.paypal.com/v1/oauth2/token', {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: 'grant_type=client_credentials'
      });

      const tokenData = await tokenRes.json();
      if (!tokenData.access_token) {
        throw new Error('No se pudo obtener el token de PayPal');
      }

      // Paso 2: Crear orden
      const orderRes = await fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenData.access_token}`,
        },
        body: JSON.stringify({
          intent: "CAPTURE",
          purchase_units: [
            {
              amount: {
                currency_code: "MXN",
                value: "80.00"
              }
            }
          ],
          application_context: {
            return_url: "fancyplus://paypal-success",
            cancel_url: "fancyplus://paypal-cancel",
            user_action: "PAY_NOW"
          }
        })
      });

      const orderData = await orderRes.json();

      // Paso 3: Redirigir a PayPal
      const approveLink = orderData.links?.find(link => link.rel === "approve");
      if (approveLink) {
        Linking.openURL(approveLink.href);
      } else {
        Alert.alert('Error', 'No se encontró enlace de pago.');
        navigation.goBack();
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo iniciar el pago con PayPal.');
      navigation.goBack();
    }
  };

  const capturePayment = async () => {
    try {
      // 🔹 Aquí deberías mandar una petición a tu backend para actualizar a Premium
      const token = await AsyncStorage.getItem('token');
      await fetch(`https://www.fancyplus.digital/api/users/updatePremiumMovil`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ iduser })
      });

      Alert.alert("Pago completado", "Ahora eres cliente Premium");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "El pago fue procesado pero no se pudo actualizar tu cuenta");
      console.error(error);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color="#3b82f6" />
    </View>
  );
}