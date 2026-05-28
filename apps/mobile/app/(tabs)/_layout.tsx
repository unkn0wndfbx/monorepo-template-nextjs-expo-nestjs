import { Tabs } from "expo-router";

import { useCSSVariable } from "@/tw";

export default function TabLayout() {
  const activeTintColor = useCSSVariable("--link") ?? "#3c87f7";
  const inactiveTintColor = useCSSVariable("--text-secondary") ?? "#60646c";

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeTintColor,
        tabBarInactiveTintColor: inactiveTintColor,
        headerShown: false,
        tabBarStyle: { backgroundColor: "var(--background)" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />
    </Tabs>
  );
}
