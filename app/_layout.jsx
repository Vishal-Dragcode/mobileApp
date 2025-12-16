import { Stack } from "expo-router";
import "../global.css";
import { StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#2b2b2b",
          },
          headerTintColor: "#ffffff",
          headerTitleAlign: "center",
          headerShadowVisible: false,
        }}
      >
        {/* Login / Home */}
        <Stack.Screen
          name="index"
          options={{ headerShown: false }}
        />

        {/* Signup */}
        <Stack.Screen
          name="signup"
          options={{ title: "Create Account" }}
        />

        {/* OTP Verification */}
        <Stack.Screen
          name="otp-verification"
          options={{ headerShown: false }}
        />

        {/* Reset Password */}
        <Stack.Screen
          name="reset-password"
          options={{ headerShown: false }}
        />

        {/* Reset Success */}
        <Stack.Screen
          name="reset-success"
          options={{ headerShown: false }}
        />

        {/* Sign In Page (if separate file) */}
        <Stack.Screen
          name="signin"
          options={{ headerShown: false }}
        />
      </Stack>
    </>
  );
}
