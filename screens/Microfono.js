import React, { useState } from "react";
import { View, Text, Alert, TouchableOpacity, StyleSheet } from "react-native";
import { Audio } from "expo-av";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur"; // 👈 Importamos BlurView

export default function Microfono({ onSend }) {
  const [recording, setRecording] = useState(null);
  const [uri, setUri] = useState(null);

  const startRecording = async () => {
    try {
      console.log("🎤 Pidiendo permisos...");
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permiso denegado", "No se puede usar el micrófono.");
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(recording);
      console.log("🎙 Grabando...");
    } catch (err) {
      console.error("Error al iniciar grabación:", err);
    }
  };

  const stopRecording = async () => {
    try {
      console.log("⏹ Deteniendo grabación...");
      await recording.stopAndUnloadAsync();
      const uriAudio = recording.getURI();
      setUri(uriAudio);
      setRecording(null);
      console.log("✅ Audio guardado en:", uriAudio);
    } catch (err) {
      console.error("Error al detener grabación:", err);
    }
  };

  const playRecording = async () => {
    if (!uri) return;
    const { sound } = await Audio.Sound.createAsync({ uri });
    await sound.playAsync();
  };

  const sendRecording = () => {
    if (!uri) return;
    if (onSend) {
      onSend(uri);
    }
  };

  return (
    <BlurView intensity={40} tint="light" style={styles.container}>
      <Text style={styles.title}>🎤 Mensaje express</Text>

      {/* Botón Grabar / Detener */}
      {!recording ? (
        <TouchableOpacity style={styles.recordButton} onPress={startRecording}>
          <Ionicons name="mic" size={28} color="#fff" />
          <Text style={styles.btnText}>Grabar</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={[styles.recordButton, styles.stopButton]}
          onPress={stopRecording}
        >
          <Ionicons name="stop" size={28} color="#fff" />
          <Text style={styles.btnText}>Detener</Text>
        </TouchableOpacity>
      )}

      {/* Botones de acción después de grabar */}
      {uri && (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={playRecording}>
            <Ionicons name="play-circle" size={26} color="#2563eb" />
            <Text style={styles.actionText}>Reproducir</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.sendButton]}
            onPress={sendRecording}
          >
            <MaterialCommunityIcons name="telegram" size={26} color="#fff" />
            <Text style={[styles.actionText, { color: "#fff" }]}>Enviar</Text>
          </TouchableOpacity>
        </View>
      )}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    alignItems: "center",
    padding: 15,
    borderRadius: 16,
    overflow: "hidden", // 👈 necesario para que el blur respete bordes redondeados
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
    color: "#1f2937",
  },
  recordButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 50,
    elevation: 4,
  },
  stopButton: {
    backgroundColor: "#f97316",
  },
  btnText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "600",
    fontSize: 16,
  },
  actions: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
    width: "80%",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e5e7eb",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
  },
  sendButton: {
    backgroundColor: "#2563eb",
  },
  actionText: {
    marginLeft: 6,
    fontSize: 15,
    fontWeight: "500",
    color: "#1f2937",
  },
});
