import { Tabs } from "expo-router";
import React from "react";
import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
export default function TabLayout() {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: "#c5a6e8", tabBarInactiveTintColor: "#81768f", tabBarStyle: { backgroundColor: "#17131f", borderTopColor: "#30283a", height: 61, paddingTop: 7, paddingBottom: 7 }, tabBarButton: HapticTab }}>
    <Tabs.Screen name="index" options={{ title: "Chat", tabBarIcon: ({ color }) => <IconSymbol size={23} name="bubble.left.and.bubble.right.fill" color={color} /> }} />
    <Tabs.Screen name="explore" options={{ title: "Discover", tabBarIcon: ({ color }) => <IconSymbol size={23} name="sparkles" color={color} /> }} />
  </Tabs>;
}
