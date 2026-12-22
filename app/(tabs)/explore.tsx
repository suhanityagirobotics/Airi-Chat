import { StyleSheet, Text, View } from "react-native";
const items = [
  { title: "A place to talk", description: "Share what is on your mind in a calm, non-judgemental space.", symbol: "♡" },
  { title: "Gentle breathing", description: "A future guided breathing space for moments when you need to slow down.", symbol: "◌" },
  { title: "Daily reflections", description: "A future journaling feature to help you notice how you are feeling.", symbol: "✎" },
];
export default function ExploreScreen() {
  return <View style={styles.screen}>
    <Text style={styles.eyebrow}>AIRI COMPANION</Text>
    <Text style={styles.title}>A little more space</Text>
    <Text style={styles.subtitle}>Small tools to support reflection and emotional wellbeing.</Text>
    {items.map((item) => <View key={item.title} style={styles.card}>
      <View style={styles.symbolWrap}><Text style={styles.symbol}>{item.symbol}</Text></View>
      <View style={styles.copy}><Text style={styles.cardTitle}>{item.title}</Text><Text style={styles.cardDescription}>{item.description}</Text></View>
    </View>)}
    <Text style={styles.note}>These are product directions, not active tools yet. AIRI does not provide medical advice or replace professional support.</Text>
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#100e16", padding: 22, paddingTop: 62 }, eyebrow: { color: "#ad91d1", letterSpacing: 1.8, fontWeight: "700", fontSize: 10 },
  title: { color: "#f8f2ff", fontSize: 28, fontWeight: "700", marginTop: 9 }, subtitle: { color: "#b5acbf", fontSize: 14, lineHeight: 21, marginTop: 7, marginBottom: 22 },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: "#211d29", borderColor: "#332a3f", borderWidth: 1, borderRadius: 18, padding: 16, marginBottom: 12 },
  symbolWrap: { width: 42, height: 42, borderRadius: 14, backgroundColor: "#382c48", alignItems: "center", justifyContent: "center", marginRight: 13 }, symbol: { color: "#e5d5f7", fontSize: 22 },
  copy: { flex: 1 }, cardTitle: { color: "#f5effb", fontSize: 15, fontWeight: "700" }, cardDescription: { color: "#aaa0b9", fontSize: 12, lineHeight: 18, marginTop: 4 },
  note: { color: "#786f83", fontSize: 11, lineHeight: 17, marginTop: 12 },
});
