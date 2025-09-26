import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons"

export default function TabsLayout() {
  return (
  <Tabs
    screenOptions={{
        tabBarActiveTintColor: "#FAB400",
        headerStyle: {
            backgroundColor: "#25292e",
        },
        headerShadowVisible: false,
        headerTintColor: "#fff",
        headerTitleAlign: "center"
    }}
  >
    <Tabs.Screen name="index" options={{
      headerTitle: "Home",
      tabBarIcon: ({ focused, color }) => (
        <Ionicons
        name={focused ? "home-sharp" : "home-outline"}
        color={color}
        size={30}
        />
      ),
    }}/>
    <Tabs.Screen name="about" options={{
      headerTitle: "About",
            tabBarIcon: ({ focused, color }) => (
        <Ionicons
        name={focused ? "information-circle" : "information-circle-outline"}
        color={color}
        size={30}
        />
      ),
    }}/>
  </Tabs>
  );
}
