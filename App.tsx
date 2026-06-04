import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { CaptureScreen } from "./src/screens/CaptureScreen";
import { ViewerScreen } from "./src/screens/ViewerScreen";
import type { RootStackParamList } from "./src/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer theme={DarkTheme}>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: "#0b0b12" },
            headerTintColor: "white",
            contentStyle: { backgroundColor: "#0b0b12" },
          }}
        >
          <Stack.Screen
            name="Capture"
            component={CaptureScreen}
            options={{ title: "VERBATIM" }}
          />
          <Stack.Screen
            name="Viewer"
            component={ViewerScreen}
            options={{ title: "Your 3D twin" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
