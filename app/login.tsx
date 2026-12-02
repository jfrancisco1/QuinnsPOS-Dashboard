import { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { TextInput } from "@/components/ui/text-input";
import { useAuth } from "@/context/auth-context";
import { SIGNUP_URL } from "@/lib/plan";
import { SHOWS_SIGNUP } from "@/lib/store-rules";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function LoginScreen() {
  const { login, signedOutMessage } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  // Keep the form in view when the keyboard opens (the hero scrolls away)
  useEffect(() => {
    const sub = Keyboard.addListener("keyboardDidShow", () => {
      scrollRef.current?.scrollToEnd({ animated: true });
    });
    return () => sub.remove();
  }, []);

  async function handleLogin() {
    if (!username.trim() || !password.trim()) {
      setErrorMessage("Username and password are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const result = await login(username, password);

    setIsSubmitting(false);

    if (result.success) {
      router.replace("/(tabs)");
    } else {
      setErrorMessage(result.message);
    }
  }

  return (
    <KeyboardAvoidingView
      // Android is edge-to-edge (SDK 54+), so the window no longer resizes for the keyboard
      behavior="padding"
      className="flex-1 bg-page dark:bg-page-dark"
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section — 50% screen height */}
        <View
          style={{ height: SCREEN_HEIGHT * 0.5 }}
          className="items-center justify-center overflow-hidden bg-primary"
        >
          {/* Decorative bubbles */}
          <View
            style={{
              position: "absolute",
              top: -40,
              left: -40,
              width: 160,
              height: 160,
              borderRadius: 80,
              backgroundColor: "rgba(255,255,255,0.08)",
            }}
          />
          <View
            style={{
              position: "absolute",
              top: 20,
              right: -30,
              width: 110,
              height: 110,
              borderRadius: 55,
              backgroundColor: "rgba(255,255,255,0.06)",
            }}
          />
          <View
            style={{
              position: "absolute",
              bottom: -30,
              left: 30,
              width: 90,
              height: 90,
              borderRadius: 45,
              backgroundColor: "rgba(255,255,255,0.07)",
            }}
          />
          <View
            style={{
              position: "absolute",
              bottom: 20,
              right: 20,
              width: 60,
              height: 60,
              borderRadius: 30,
              backgroundColor: "rgba(255,255,255,0.1)",
            }}
          />
          <View
            style={{
              position: "absolute",
              top: "40%",
              left: -20,
              width: 70,
              height: 70,
              borderRadius: 35,
              backgroundColor: "rgba(255,255,255,0.05)",
            }}
          />
          <View
            style={{
              position: "absolute",
              bottom: 60,
              right: -20,
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: "rgba(255,255,255,0.06)",
            }}
          />

          {/* Logo */}
          <Image
            source={require("@/assets/images/quinns_logo_white.png")}
            style={{ width: 100, height: 100 }}
            resizeMode="contain"
          />
          <Text
            style={{
              fontFamily: "Ceoruse",
              fontSize: 38,
              color: "white",
              marginTop: 16,
            }}
          >
            QUINNS
          </Text>
          <Text
            style={{
              fontFamily: "HelveticaRoundedBold",
              fontSize: 13,
              letterSpacing: 3,
              color: "#d8b4fe",
              marginTop: 4,
            }}
          >
            LAUNDRY MANAGEMENT
          </Text>
          <Text
            style={{ fontFamily: "HelveticaRoundedBold" }}
            className="mt-1 text-md font-medium tracking-widest text-primary-200"
          >
            DASHBOARD
          </Text>
        </View>

        {/* Form Section */}
        <View className="flex-1 px-8 pb-8 pt-8">
          <View className="gap-4">
            <TextInput
              label="Username"
              placeholder="Enter username"
              value={username}
              onChangeText={setUsername}
              editable={!isSubmitting}
            />

            <TextInput
              label="Password"
              placeholder="Enter password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              editable={!isSubmitting}
              rightIcon={
                <TouchableOpacity
                  onPress={() => setShowPassword((v) => !v)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color="#71717a"
                  />
                </TouchableOpacity>
              }
            />

            {(errorMessage ?? signedOutMessage) ? (
              <Text className="text-sm text-red-500 dark:text-red-400">
                {errorMessage ?? signedOutMessage}
              </Text>
            ) : null}

            <TouchableOpacity
              className={`mt-2 w-full items-center rounded-lg bg-primary py-3.5${isSubmitting ? " opacity-50" : ""}`}
              onPress={handleLogin}
              activeOpacity={0.8}
              disabled={isSubmitting}
            >
              <Text className="text-sm font-semibold text-white">
                {isSubmitting ? "Signing in..." : "Sign in"}
              </Text>
            </TouchableOpacity>

            {/* For owners who installed the app before signing up. Not on iOS (lib/store-rules.ts). */}
            {SHOWS_SIGNUP ? (
              <View className="mt-4 flex-row flex-wrap items-center justify-center">
                <Text className="text-sm text-subtle dark:text-subtle-dark">
                  New to Quinns POS?{" "}
                </Text>
                <TouchableOpacity
                  onPress={() => Linking.openURL(SIGNUP_URL)}
                  accessibilityRole="link"
                  activeOpacity={0.7}
                  hitSlop={8}
                >
                  <Text className="text-sm font-semibold text-primary dark:text-primary-300">
                    Start a free trial
                  </Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
