import React from "react";
import { useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Logo = require("../assets/images/logo.png");

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 justify-center items-center px-4">

          <Image
            source={Logo}
            style={{ width: 260, height: 260 }}
            resizeMode="contain"
          />

          <View className="w-3/4 mt-4">

            {/* ✅ FIXED ROUTE */}
            <TouchableOpacity
              onPress={() => router.push("/signup")}
              className="bg-[#f49b33] py-3 rounded-lg"
            >
              <Text className="text-black text-lg font-semibold text-center">
                Sign Up
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push("/home")}
              className="border-2 border-[#f49b33] py-3 rounded-lg mt-3"
            >
              <Text className="text-[#f49b33] text-lg font-semibold text-center">
                Guest User
              </Text>
            </TouchableOpacity>

          </View>

          <View className="flex-row items-center my-5 w-3/4">
            <View className="flex-1 border-b-2 border-[#f49b33]" />
            <Text className="mx-3 text-white font-semibold">OR</Text>
            <View className="flex-1 border-b-2 border-[#f49b33]" />
          </View>

          <TouchableOpacity
            className="flex-row items-center"
            onPress={() => router.push("/signin")}
          >
            <Text className="text-white font-semibold">
              Already a User?
            </Text>
            <Text className="text-[#f49b33] font-semibold underline ml-2">
              Sign in
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
