// app/(tabs)/profile.jsx
import React from "react";
import { View, Text, TouchableOpacity, ScrollView, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function Profile() {
  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          {/* Profile Header */}
          <View className="items-center mb-8">
            <View className="bg-[#f49b33] w-24 h-24 rounded-full items-center justify-center mb-4">
              <Ionicons name="person" size={48} color="#2b2b2b" />
            </View>
            <Text className="text-white text-2xl font-bold mb-1">
              John Doe
            </Text>
            <Text className="text-gray-400 text-base">
              john.doe@example.com
            </Text>
          </View>

          {/* Menu Items */}
          <View className="bg-[#3a3a3a] rounded-xl overflow-hidden mb-4">
            <TouchableOpacity
              className="flex-row items-center justify-between p-5 border-b border-[#4a4a4a]"
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <Ionicons name="settings-outline" size={24} color="#f49b33" />
                <Text className="text-white text-base ml-4">Settings</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center justify-between p-5 border-b border-[#4a4a4a]"
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <Ionicons name="help-circle-outline" size={24} color="#f49b33" />
                <Text className="text-white text-base ml-4">Help & Support</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center justify-between p-5"
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <Ionicons name="information-circle-outline" size={24} color="#f49b33" />
                <Text className="text-white text-base ml-4">About</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            className="bg-red-600 py-4 rounded-xl mt-4"
            activeOpacity={0.85}
          >
            <Text className="text-white text-lg font-bold text-center">
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}