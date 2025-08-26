import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "./globals.css";

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <SafeAreaView className="flex-1 bg-primary-dark">
                <Stack>
                    <Stack.Screen
                        name="index"
                        options={{ headerShown: false }}
                    />
                </Stack>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
