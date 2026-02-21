import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons"; // ✅ For step icons

export default function InstructionsPage() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/ayur1.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        {/* Gradient Title */}
        <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.titleWrapper}>
          <Text style={styles.title}>Instructions for Cultivators</Text>
        </LinearGradient>

        <ScrollView
          style={styles.scrollBox}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.instructionCard}>
            <Ionicons name="leaf-outline" size={22} color="#11998e" style={styles.icon} />
            <Text style={styles.instruction}>Enter the herb name.</Text>
          </View>

          <View style={styles.instructionCard}>
            <Ionicons name="camera-outline" size={22} color="#11998e" style={styles.icon} />
            <Text style={styles.instruction}>Open the camera and capture a clear image of the herb.</Text>
          </View>

          <View style={styles.instructionCard}>
            <Ionicons name="location-outline" size={22} color="#11998e" style={styles.icon} />
            <Text style={styles.instruction}>Ensure GPS is enabled to record location.</Text>
          </View>

          <View style={styles.instructionCard}>
            <Ionicons name="checkmark-done-outline" size={22} color="#11998e" style={styles.icon} />
            <Text style={styles.instruction}>Submit the details for blockchain verification.</Text>
          </View>
        </ScrollView>

        {/* Continue Button */}
        <TouchableOpacity onPress={() => router.replace("/camera")}>
          <LinearGradient colors={["#11998e", "#38ef7d"]} style={styles.continueButton}>
            <Text style={styles.continueText}>Continue</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flex: 1,
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: "rgba(0,0,0,0.4)", // slight dark overlay
  },
  titleWrapper: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    fontFamily:"monospace",
    textAlign: "center",
    color: "#fff",
  },
  scrollBox: {
    width: "100%",
    flexGrow: 0,
    marginBottom: 20,
  },
  instructionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3, // Android shadow
  },
  icon: {
    marginRight: 12,
  },
  instruction: {
    fontSize: 16,
    color: "#333",
    flex: 1,
    lineHeight: 22,
  },
  continueButton: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  continueText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
