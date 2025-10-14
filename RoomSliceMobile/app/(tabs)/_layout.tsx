import { Tabs } from "expo-router";
import {
  HomeIcon,
  Cog6ToothIcon,
  CheckIcon,
} from "react-native-heroicons/outline";
import { SafeAreaProvider } from "react-native-safe-area-context";

interface TabBarIconProps {
  color: string;
  size: number;
}

export default function TabsLayout() {
  return (
    <SafeAreaProvider>
      <Tabs
        screenOptions={{
          tabBarStyle: {
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 60,
            paddingBottom: 10,
          },
          headerShown: false,
          tabBarActiveTintColor: "#0ea5e9",
          tabBarInactiveTintColor: "gray",
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }: TabBarIconProps) => (
              <HomeIcon color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="tasks"
          options={{
            title: "My Tasks",
            tabBarIcon: ({ color, size }: TabBarIconProps) => (
              <CheckIcon color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: "Settings",
            tabBarIcon: ({ color, size }: TabBarIconProps) => (
              <Cog6ToothIcon color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen name="index" options={{ href: null }} />
      </Tabs>
    </SafeAreaProvider>
  );
}
