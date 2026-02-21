import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Dropdown } from "react-native-element-dropdown";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("cultivator");

  // Dropdown data with logos
  const roles = [
    {
      label: "Cultivator",
      value: "cultivator",
      icon: require("../assets/cultivator.png"), // add your icon in assets
    },
    {
      label: "Middlemen",
      value: "middlemen",
      icon: require("../assets/middlemen.png"),
    },
    {
      label: "Officials",
      value: "officials",
      icon: require("../assets/officials.png"),
    },
  ];

  const handleLogin = () => {
    if (!email.trim() || !password) {
      Alert.alert("Missing fields", "Please enter email and password.");
      return;
    }

    if (role === "cultivator") router.replace("/instructions");
    else if (role === "middlemen") router.replace("/middlemen");
    else if (role === "officials") router.replace("/officials");
  };

  return (
    <ImageBackground
      source={require("../assets/ayur1.png")}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Welcome to</Text>
        <Text style={styles.brand}>Veridian</Text>

        {/* Fancier Dropdown with Icons */}
        <Dropdown
          style={styles.dropdown}
          data={roles}
          labelField="label"
          valueField="value"
          value={role}
          placeholder="Select Role"
          onChange={(item) => setRole(item.value)}
          renderLeftIcon={(item) =>
            item && (
              <Image
                source={item.icon}
                style={{ width: 24, height: 24, marginRight: 8 }}
              />
            )
          }
          renderItem={(item) => (
            <View style={styles.dropdownItem}>
              <Image
                source={item.icon}
                style={{ width: 22, height: 22, marginRight: 10 }}
              />
              <Text style={styles.dropdownText}>{item.label}</Text>
            </View>
          )}
        />

        {/* Email Input */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#090909ff"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        {/* Password Input */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#050505ff"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Gradient Login Button */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleLogin}
          style={{ width: "80%", borderRadius: 28, marginTop: 18 }}
        >
          <LinearGradient
            colors={["#2196F3", "#00BCD4"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.loginButton}
          >
            <Text style={styles.loginText}>LOGIN</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
  container: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "500",
  },
  brand: {
    fontSize: 36,
    fontWeight: "700",
    fontFamily: "serif",
    color: "#ea7e11ff",
    marginBottom: 28,
  },
  input: {
    width: "80%",
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: 12,
    borderRadius: 12,
    marginVertical: 8,
    color: "#0d0c0cff",
  },
    dropdown: {
    width: "80%",
    backgroundColor: "rgba(255,255,255,0.8)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginVertical: 8,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  dropdownText: {
    fontSize: 16,
    color: "#333",
  },
  loginButton: {
    paddingVertical: 14,
    borderRadius: 28,
    alignItems: "center",
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
