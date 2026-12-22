import { useMemo, useRef, useState } from "react";
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from "react-native";

type ChatRole = "user" | "assistant";
type ChatMessage = { id: string; role: ChatRole; text: string };
const API_URL = process.env.EXPO_PUBLIC_AIRI_API_URL?.trim();
const SYSTEM_PROMPT = "You are AIRI, a warm, thoughtful and emotionally supportive conversation companion. Listen carefully, respond naturally, and avoid sounding clinical or robotic. Reply in the language the user uses, including Hindi or Hinglish. Do not diagnose mental-health conditions or present yourself as a therapist. When someone may be in immediate danger, encourage them to contact local emergency services or a trusted person who can help in person. Be honest about your limitations.";
const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export default function HomeScreen() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: "welcome", role: "assistant", text: "Hey, I’m AIRI 💜 I’m glad you’re here. What’s on your mind today?" }]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const canSend = useMemo(() => draft.trim().length > 0 && !isSending, [draft, isSending]);

  const sendMessage = async () => {
    const text = draft.trim();
    if (!text || isSending) return;
    const userMessage: ChatMessage = { id: createId(), role: "user", text };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages); setDraft(""); setError(""); setIsSending(true);
    try {
      if (!API_URL) throw new Error("AIRI’s chat service is not configured. Set EXPO_PUBLIC_AIRI_API_URL after deploying the secure backend.");
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.filter((item) => item.id !== "welcome").map(({ role, text: content }) => ({ role, content })) }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(typeof payload?.error === "string" ? payload.error : `Chat service returned HTTP ${response.status}.`);
      const reply = typeof payload?.reply === "string" ? payload.reply.trim() : "";
      if (!reply) throw new Error("AIRI received an empty response. Please try again.");
      setMessages((current) => [...current, { id: createId(), role: "assistant", text: reply }]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong while contacting AIRI.");
    } finally { setIsSending(false); }
  };

  const clearChat = () => {
    if (isSending) return;
    setMessages([{ id: "welcome", role: "assistant", text: "Fresh start 💜 I’m here. What would you like to talk about?" }]);
    setError("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={Platform.OS === "ios" ? 8 : 0}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logo}><Text style={styles.logoText}>A</Text></View>
            <View><Text style={styles.brand}>airi</Text><Text style={styles.subtitle}>a little space to feel heard</Text></View>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Start a new conversation" onPress={clearChat} disabled={isSending} style={styles.newChatButton}><Text style={styles.newChatText}>New chat</Text></Pressable>
        </View>
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>YOUR SPACE, YOUR PACE</Text>
          <Text style={styles.heading}>Hello, there. 💜</Text>
          <Text style={styles.introText}>You don’t need to have the perfect words. Start wherever you are.</Text>
        </View>
        <FlatList
          ref={listRef} data={messages} keyExtractor={(item) => item.id} contentContainerStyle={styles.messageList} keyboardShouldPersistTaps="handled"
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => {
            const isUser = item.role === "user";
            return <View style={[styles.messageRow, isUser ? styles.userRow : styles.assistantRow]}>
              {!isUser && <View style={styles.assistantAvatar}><Text style={styles.avatarText}>a</Text></View>}
              <View style={[styles.bubble, isUser ? styles.userBubble : styles.assistantBubble]}>
                <Text style={[styles.messageText, isUser ? styles.userMessageText : styles.assistantMessageText]}>{item.text}</Text>
              </View>
            </View>;
          }}
          ListFooterComponent={isSending ? <View style={styles.typingRow}><ActivityIndicator size="small" color="#9b83c9" /><Text style={styles.typingText}>AIRI is thinking…</Text></View> : null}
        />
        {!!error && <View style={styles.errorBox}><Text style={styles.errorText}>{error}</Text></View>}
        <View style={styles.composer}>
          <TextInput value={draft} onChangeText={setDraft} placeholder="Tell me what’s on your mind…" placeholderTextColor="#8e8999" multiline maxLength={4000} editable={!isSending} style={styles.input} accessibilityLabel="Message AIRI" />
          <Pressable onPress={sendMessage} disabled={!canSend} accessibilityRole="button" accessibilityLabel="Send message" style={[styles.sendButton, !canSend && styles.sendButtonDisabled]}><Text style={styles.sendButtonText}>↑</Text></Pressable>
        </View>
        <Text style={styles.disclaimer}>AIRI is a supportive AI companion, not a substitute for professional care.</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#100e16" }, container: { flex: 1, paddingHorizontal: 20 },
  header: { minHeight: 72, flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderBottomWidth: 1, borderBottomColor: "#282333" },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 11 },
  logo: { width: 40, height: 40, borderRadius: 15, backgroundColor: "#7960a7", alignItems: "center", justifyContent: "center" },
  logoText: { color: "#fff", fontSize: 22, fontWeight: "700" }, brand: { color: "#f7f1ff", fontSize: 22, fontWeight: "700", letterSpacing: 0.4 }, subtitle: { color: "#aaa0b9", fontSize: 11, marginTop: 1 },
  newChatButton: { borderWidth: 1, borderColor: "#443952", borderRadius: 18, paddingHorizontal: 13, paddingVertical: 8 }, newChatText: { color: "#d8c8ed", fontSize: 12, fontWeight: "600" },
  intro: { paddingTop: 25, paddingBottom: 13 }, eyebrow: { color: "#ad91d1", fontSize: 10, fontWeight: "700", letterSpacing: 1.8 },
  heading: { color: "#f8f2ff", fontSize: 27, fontWeight: "700", marginTop: 8 }, introText: { color: "#b5acbf", fontSize: 14, lineHeight: 21, marginTop: 6, maxWidth: 310 },
  messageList: { paddingTop: 12, paddingBottom: 16, flexGrow: 1 }, messageRow: { flexDirection: "row", marginVertical: 7, alignItems: "flex-end" }, userRow: { justifyContent: "flex-end" }, assistantRow: { justifyContent: "flex-start" },
  assistantAvatar: { width: 27, height: 27, borderRadius: 10, backgroundColor: "#382c48", alignItems: "center", justifyContent: "center", marginRight: 8 }, avatarText: { color: "#e5d5f7", fontWeight: "700" },
  bubble: { maxWidth: "82%", borderRadius: 18, paddingHorizontal: 15, paddingVertical: 12 }, userBubble: { backgroundColor: "#755a9c", borderBottomRightRadius: 5 }, assistantBubble: { backgroundColor: "#211d29", borderWidth: 1, borderColor: "#332a3f", borderBottomLeftRadius: 5 },
  messageText: { fontSize: 14, lineHeight: 21 }, userMessageText: { color: "#fff" }, assistantMessageText: { color: "#eee6f5" },
  typingRow: { flexDirection: "row", alignItems: "center", gap: 9, paddingLeft: 36, paddingVertical: 9 }, typingText: { color: "#a99bb8", fontSize: 12 },
  errorBox: { backgroundColor: "#321f2a", borderColor: "#704052", borderWidth: 1, borderRadius: 12, padding: 11, marginBottom: 9 }, errorText: { color: "#f1c8d4", fontSize: 12, lineHeight: 17 },
  composer: { flexDirection: "row", alignItems: "flex-end", backgroundColor: "#211d29", borderWidth: 1, borderColor: "#443651", borderRadius: 22, padding: 7, marginBottom: 8 },
  input: { flex: 1, color: "#f5effb", fontSize: 14, maxHeight: 120, minHeight: 42, paddingHorizontal: 11, paddingTop: 11, paddingBottom: 9 },
  sendButton: { width: 42, height: 42, borderRadius: 15, alignItems: "center", justifyContent: "center", backgroundColor: "#8c70b7" }, sendButtonDisabled: { opacity: 0.4 },
  sendButtonText: { color: "#fff", fontSize: 24, lineHeight: 28, fontWeight: "600" }, disclaimer: { color: "#786f83", fontSize: 10, textAlign: "center", paddingBottom: 8, lineHeight: 15 },
});
