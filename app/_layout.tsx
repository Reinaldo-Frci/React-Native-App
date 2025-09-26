import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StackScreen } from "react-native-screens";

export default function RootLayout() {
  return (
  <>
    <StatusBar style="light" />
    <Stack>
      <Stack.Screen name="(tabs)" options={{
        headerShown: false,
      }}/>
      <Stack.Screen options={{ 
        title: "Oops! Not Found"
      }}/>
    </Stack>
  </>
  );
}
