import React from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function ResetSuccess() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      <View className="flex-1 justify-center items-center px-8">

        {/* Icon with background */}
        <View className="bg-[#1f3d2b] p-8 rounded-full mb-8">
          <Ionicons
            name="checkmark-circle"
            size={80}
            color="#22c55e"
          />
        </View>

        {/* Title */}
        <Text className="text-white text-4xl font-bold text-center mb-4">
          Success!
        </Text>

        {/* Subtitle */}
        <Text className="text-white text-center text-base leading-6 mb-12 px-4">
          Your password has been reset successfully.{"\n"}
          You can now log in using your new password.
        </Text>

         <TouchableOpacity
            className="flex-row items-center"
            onPress={() => router.push("/signin")}
          >
            <Text className="text-white font-semibold">
                Go to
            </Text>
            <Text className="text-[#f49b33] font-semibold underline ml-2">
              Sign in ?
            </Text>
          </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}