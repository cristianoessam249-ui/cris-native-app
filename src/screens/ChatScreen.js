import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { socket } from "../services/socket";

export default function ChatScreen({ username = "CRIS" }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const handleIncoming = (msg) => {
      if (!msg) return;
      setMessages((prev) => [...prev, msg]);
    };

    socket.on("message_received", handleIncoming);
    socket.on("new_message", handleIncoming);
    socket.on("message", handleIncoming);

    return () => {
      socket.off("message_received", handleIncoming);
      socket.off("new_message", handleIncoming);
      socket.off("message", handleIncoming);
    };
  }, []);

  const sendMessage = () => {
    const clean = text.trim();
    if (!clean) return;

    const payload = {
      fromHandle: username,
      sender: username,
      text: clean,
      message: clean,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    socket.emit("send_message", payload);
    setMessages((prev) => [...prev, payload]);
    setText("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <FlatList
        data={messages}
        keyExtractor={(_, index) => String(index)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.bubble}>
            <Text style={styles.sender}>{item.sender || item.fromHandle || "مستخدم"}</Text>
            <Text style={styles.msgText}>{item.text || item.message || String(item)}</Text>
            {item.time ? <Text style={styles.time}>{item.time}</Text> : null}
          </View>
        )}
      />

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="اكتب رسالتك هنا..."
          placeholderTextColor="#64748b"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendText}>إرسال</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f14" },
  list: { padding: 14, gap: 10 },
  bubble: {
    backgroundColor: "#141c26",
    borderWidth: 1,
    borderColor: "#243040",
    padding: 12,
    borderRadius: 12,
    maxWidth: "82%",
  },
  sender: { color: "#94a3b8", fontSize: 11, marginBottom: 4, fontWeight: "600" },
  msgText: { color: "#f8fafc", fontSize: 15 },
  time: { color: "#64748b", fontSize: 10, marginTop: 4, alignSelf: "flex-end" },
  inputBar: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#1f2937",
    backgroundColor: "#0f151d",
    alignItems: "center",
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: "#161f2c",
    color: "#f8fafc",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#263345",
  },
  sendBtn: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  sendText: { color: "#ffffff", fontWeight: "bold", fontSize: 13 },
});
