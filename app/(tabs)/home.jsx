import React from "react";
import { View, Text, ScrollView, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-white text-3xl font-bold mb-2">
            Welcome Back!
          </Text>
          <Text className="text-gray-400 text-base mb-6">
            Here's what's happening today
          </Text>

          {/* Card Example */}
          <View className="bg-[#3a3a3a] p-6 rounded-xl mb-4">
            <Text className="text-white text-xl font-semibold mb-2">
              Dashboard
            </Text>
            <Text className="text-gray-400">
              Your main content goes here
            </Text>
          </View>

          <View className="bg-[#3a3a3a] p-6 rounded-xl mb-4">
            <Text className="text-white text-xl font-semibold mb-2">
              Statistics
            </Text>
            <Text className="text-gray-400">
              Track your progress
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
