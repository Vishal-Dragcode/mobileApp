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
import { Ionicons } from "@expo/vector-icons";

export default function ResetPassword() {
  const router = useRouter();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ✅ RESET PASSWORD → SIGN IN
  const handleResetPassword = () => {
    if (!newPassword || !confirmPassword) {
      console.log("Fill all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      console.log("Passwords do not match");
      return;
    }

    console.log("Password Reset Successful");

    // 🔥 REDIRECT TO SIGN IN
    router.replace("/reset-success");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 justify-center px-6">

          <Text className="text-white text-2xl font-bold text-center mb-2">
            Reset Password
          </Text>

          <Text className="text-gray-300 text-center mb-6">
            Enter your new password
          </Text>

          <View className="mb-4 relative">
            <Text className="text-white mb-2 font-semibold">
              New Password
            </Text>
            <TextInput
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder="Enter new password"
              placeholderTextColor="#9ca3af"
              secureTextEntry={!showPassword}
              className="border border-gray-500 rounded-lg px-4 py-3 text-white"
            />
            <TouchableOpacity
              className="absolute right-3 top-10"
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye" : "eye-off"}
                size={20}
                color="#9ca3af"
              />
            </TouchableOpacity>
          </View>

          <View className="mb-6 relative">
            <Text className="text-white mb-2 font-semibold">
              Confirm Password
            </Text>
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm password"
              placeholderTextColor="#9ca3af"
              secureTextEntry={!showConfirmPassword}
              className="border border-gray-500 rounded-lg px-4 py-3 text-white"
            />
            <TouchableOpacity
              className="absolute right-3 top-10"
              onPress={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              <Ionicons
                name={showConfirmPassword ? "eye" : "eye-off"}
                size={20}
                color="#9ca3af"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            className="bg-[#f49b33] py-3 rounded-lg"
            onPress={handleResetPassword}
          >
            <Text className="text-black text-lg font-semibold text-center">
              Reset Password
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
