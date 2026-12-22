import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
export const unstable_settings = { anchor: "(tabs)" };
const AiriTheme = { ...DarkTheme, colors: { ...DarkTheme.colors, background: "#100e16", card: "#17131f", text: "#f8f2ff", border: "#30283a", primary: "#c5a6e8" } };
export default function RootLayout() {
  return <ThemeProvider value={AiriTheme}>
    <Stack screenOptions={{ contentStyle: { backgroundColor: "#100e16" } }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: "modal", title: "AIRI" }} />
    </Stack>
    <StatusBar style="light" />
  </ThemeProvider>;
}
