import React, { useEffect, useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, StatusBar } from "react-native";
import { socket } from "./src/services/socket";
import ChatScreen from "./src/screens/ChatScreen";

export default function App() {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    socket.connect();
    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.disconnect();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0b0f14" />
      <View style={styles.header}>
        <Text style={styles.title}>𝑪𝑹𝑰𝑺 𝑨𝑷𝑷</Text>
        <Text style={[styles.status, { color: connected ? "#22c55e" : "#ef4444" }]}>
          {connected ? "متصل بالسيرفر ●" : "غير متصل ○"}
        </Text>
      </View>
      <ChatScreen username="CRIS" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f14" },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#1f2937",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { color: "#f8fafc", fontSize: 20, fontWeight: "bold" },
  status: { fontSize: 13, fontWeight: "600" },
});
