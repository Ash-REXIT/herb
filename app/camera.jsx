import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons"; // ✅ Import mic icon

export default function CameraPage() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [photoData, setPhotoData] = useState(null); 
  const cameraRef = useRef(null);
  const [herbName, setHerbName] = useState("");
  const [locationPermission, setLocationPermission] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status === "granted");
    })();
  }, []);

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center" }}>We need camera permission</Text>
        <TouchableOpacity style={styles.gradientButton} onPress={requestPermission}>
          <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.gradientButton}>
            <Text style={styles.buttonText}>Grant Permission</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });

    let location = null;
    let address = null;

    try {
      if (locationPermission) {
        const loc = await Location.getCurrentPositionAsync({});
        location = {
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        };
        const geo = await Location.reverseGeocodeAsync(loc.coords);
        if (geo && geo.length > 0) {
          const { city, region, country, name } = geo[0];
          address = `${name || ""}, ${city || ""}, ${region || ""}, ${country || ""}`;
        }
      }
    } catch (err) {
      console.warn("Location error:", err);
    }

    setPhotoData({
      uri: photo.uri,
      timestamp: new Date(),
      location,
      address,
    });

    setShowCamera(false);
  };

  const handleSubmit = () => {
    const data = {
      herbName,
      photo: photoData,
    };
    console.log("Submitting Herb Data:", data);
    alert("Herb data submitted successfully!");
  };

  return (
    <ImageBackground
      source={require("../assets/ayur1.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <TouchableOpacity
        style={styles.exitButton}
        onPress={() => router.replace("/login")}
      >
        <LinearGradient colors={["#ff416c", "#ff4b2b"]} style={styles.exitGradient}>
          <Text style={styles.exitText}>Exit</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.overlay}>
        <Text style={styles.title}>Cultivator</Text>

        <View style={styles.card}>
          {showCamera ? (
            <CameraView ref={cameraRef} style={styles.camera} facing="back">
              <View style={styles.cameraControls}>
                <TouchableOpacity style={styles.captureButton} onPress={takePhoto} />
              </View>
            </CameraView>
          ) : (
            <>
              {!photoData ? (
                <TouchableOpacity onPress={() => setShowCamera(true)}>
                  <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.gradientButton}>
                    <Text style={styles.buttonText}>Open Camera</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ) : (
                <>
                  <Image source={{ uri: photoData.uri }} style={styles.preview} />
                  <Text style={styles.metaText}>
                    Date: {photoData.timestamp.toLocaleDateString()}
                  </Text>
                  <Text style={styles.metaText}>
                    Time: {photoData.timestamp.toLocaleTimeString()}
                  </Text>
                  {photoData.location ? (
                    <Text style={styles.metaText}>
                      Location: {photoData.location.latitude.toFixed(5)}, {photoData.location.longitude.toFixed(5)},
                    </Text>
                  ) : (
                    <Text style={styles.metaText}>Location: unavailable</Text>
                  )}
                  {photoData.address ? (
                    <Text style={styles.metaText}>Place: {photoData.address}</Text>
                  ) : (
                    <Text style={styles.metaText}>Place: unavailable</Text>
                  )}
                  <TouchableOpacity onPress={() => setPhotoData(null)}>
                    <LinearGradient colors={["#ff416c", "#ff4b2b"]} style={styles.gradientButton}>
                      <Text style={styles.buttonText}>Retake Photo</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </>
              )}

              {/* Herb Name Input with Mic */}
              <View style={styles.inputContainer}>
                <TextInput
                  placeholder="Herb Name"
                  placeholderTextColor="#666"
                  style={styles.input}
                  value={herbName}
                  onChangeText={setHerbName}
                />
                <TouchableOpacity style={styles.micInside}>
                  <Ionicons name="mic-outline" size={22} color="#4facfe" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={handleSubmit}>
                <LinearGradient colors={["#11998e", "#38ef7d"]} style={styles.gradientButton}>
                  <Text style={styles.buttonText}>Submit</Text>
                </LinearGradient>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, justifyContent: "center", alignItems: "center" },
  overlay: { flex: 1, width: "100%", justifyContent: "center", alignItems: "center" },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    fontFamily: "monospace",
    color: "#fff",
    marginBottom: 10,
    marginTop: 40,
    letterSpacing: 2,
    textShadowColor: "rgba(0,0,0,0.9)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  exitButton: { position: "absolute", top: 50, left: 20, borderRadius: 10, overflow: "hidden", zIndex: 100 },
  exitGradient: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 10 },
  exitText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  card: { width: "85%", backgroundColor: "#fff", borderRadius: 20, overflow: "hidden", padding: 20, marginVertical: 20 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginVertical: 15,
    backgroundColor: "#f9f9f9",
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: "#333",
  },
  micInside: {
    padding: 6,
  },
  camera: { width: "100%", height: 300, marginBottom: 15, borderRadius: 10, overflow: "hidden" },
  cameraControls: { flex: 1, justifyContent: "flex-end", alignItems: "center", marginBottom: 20 },
  captureButton: { width: 70, height: 70, backgroundColor: "white", borderRadius: 35, borderWidth: 5, borderColor: "gray" },
  preview: { width: "100%", height: 200, borderRadius: 10, marginBottom: 15 },
  gradientButton: { paddingVertical: 12, paddingHorizontal: 25, borderRadius: 25, alignItems: "center", marginVertical: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  metaText: { fontSize: 14, color: "#333", marginBottom: 5, textAlign: "center" },
});
