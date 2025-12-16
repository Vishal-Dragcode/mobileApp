import React, { useState } from "react";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPassword() {
  const router = useRouter();

  const [email, setEmail] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 justify-center px-6">

          {/* Title */}
          <Text className="text-white text-2xl font-bold text-center mb-2">
            Forgot Password
          </Text>

          <Text className="text-gray-300 text-center mb-6">
            Enter your email to reset your password
          </Text>

          {/* Email */}
          <View className="mb-6">
            <Text className="text-white mb-2 font-semibold">
              Email
            </Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              className="border border-gray-500 rounded-lg px-4 py-3 text-white"
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            className="bg-[#f49b33] py-3 rounded-lg"
            activeOpacity={0.8}
           onPress={() => router.push("/otp-verification")}
          >
            <Text className="text-black text-lg font-semibold text-center">
              Send Otp
            </Text>
          </TouchableOpacity>

          {/* Back to Sign In */}
          <TouchableOpacity
            className="flex-row justify-center mt-6"
            onPress={() => router.push("/otp-verification")}
            activeOpacity={0.7}
          >
            <Text className="text-white font-semibold">
              Remembered your password?
            </Text>
            <Text className="text-[#f49b33] font-semibold underline ml-2">
              Sign In
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
