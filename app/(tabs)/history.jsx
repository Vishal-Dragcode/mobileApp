// app/(tabs)/history.jsx
import React from "react";
import { View, Text, ScrollView, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function History() {
  const historyItems = [
    { id: 1, title: "Activity 1", date: "Dec 15, 2025", time: "10:30 AM" },
    { id: 2, title: "Activity 2", date: "Dec 14, 2025", time: "03:45 PM" },
    { id: 3, title: "Activity 3", date: "Dec 13, 2025", time: "09:15 AM" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-white text-3xl font-bold mb-6">
            History
          </Text>

          {historyItems.map((item) => (
            <View
              key={item.id}
              className="bg-[#3a3a3a] p-5 rounded-xl mb-4 border-l-4 border-[#f49b33]"
            >
              <Text className="text-white text-lg font-semibold mb-2">
                {item.title}
              </Text>
              <View className="flex-row justify-between">
                <Text className="text-gray-400 text-sm">{item.date}</Text>
                <Text className="text-gray-400 text-sm">{item.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}