import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  FlatList,
  Alert,
  ScrollView,
  Image, // ✅ Added for QR
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function MiddlemenPage() {
  const router = useRouter();

  // Mock unique IDs (mapped with herb names)
  const herbData = {
    "HERB-001": "Ashwagandha",
    "HERB-002": "Neem",
    "HERB-003": "Tulsi",
    "HERB-004": "Amla",
  };
  const [labReport, setLabReport] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState(null); // "process" | "lab"
  const [checkpoints, setCheckpoints] = useState([]);
  const [showQR, setShowQR] = useState(false); // ✅ Added for QR

  // For dynamic process input
  const [customProcesses, setCustomProcesses] = useState([]);
  const [newProcess, setNewProcess] = useState("");

  // Upload lab report
  const handleUpload = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({ type: "*/*" });

      if (res.type === "success") {
        setLabReport(res);
        Alert.alert("Upload Success", `File: ${res.name}`);

        // Mock backend response
        const processData = [
          "Harvested",
          "Cleaned & Dried",
          "Quality Tested",
          "Certified",
        ];
        setCheckpoints(processData);

        Alert.alert("Blockchain", "Process added to blockchain ✅");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Submit Process
  const handleProcessSubmit = () => {
    Alert.alert("Success", "Process successfully submitted ✅");
    setMode(null);
  };

  // Submit Lab
  const handleLabSubmit = () => {
    Alert.alert("Success", "Lab report successfully submitted ✅");
    setMode(null);
  };

  // Filter IDs: match by herb name OR ID
  const filteredIds = Object.keys(herbData).filter(
    (id) =>
      id.toLowerCase().includes(search.toLowerCase()) ||
      herbData[id].toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ImageBackground
      source={require("../assets/ayur1.png")}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.header}>Middlemen Dashboard</Text>

        {/* Exit button */}
        <TouchableOpacity
          onPress={() => router.replace("/login")}
          style={styles.exitBtn}
        >
          <Text style={styles.exitText}>Exit</Text>
        </TouchableOpacity>

        {/* Search Bar */}
        {!selectedId && (
          <TextInput
            style={styles.searchBar}
            placeholder="Search by Unique ID or Herb Name"
            placeholderTextColor="#333"
            value={search}
            onChangeText={setSearch}
          />
        )}

        {/* List of IDs */}
        {!selectedId ? (
          <FlatList
            data={filteredIds}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.idBox}
                onPress={() => setSelectedId(item)}
              >
                <Text style={styles.idText}>
                  {item} - {herbData[item]}
                </Text>
              </TouchableOpacity>
            )}
          />
        ) : !mode ? (
          // After herb selected → 3 options
          <View style={styles.detailContainer}>
            <Text style={styles.detailHeader}>
              Selected Herb: {selectedId} ({herbData[selectedId]})
            </Text>

            <TouchableOpacity onPress={() => setMode("process")}>
              <LinearGradient
                colors={["#43cea2", "#185a9d"]}
                style={styles.actionButton}
              >
                <Text style={styles.actionText}>Process</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setMode("lab")}>
              <LinearGradient
                colors={["#ff416c", "#ff4b2b"]}
                style={styles.actionButton}
              >
                <Text style={styles.actionText}>Lab Report</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* ✅ New Generate QR Button */}
            <TouchableOpacity onPress={() => setShowQR(true)}>
              <LinearGradient
                colors={["#8E2DE2", "#4A00E0"]}
                style={styles.actionButton}
              >
                <Text style={styles.actionText}>Generate QR</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Back button */}
            <TouchableOpacity onPress={() => setSelectedId(null)}>
              <Text style={styles.backText}>⬅ Back to list</Text>
            </TouchableOpacity>

            {/* ✅ Show QR if clicked */}
            {showQR && (
              <View style={{ alignItems: "center", marginTop: 20 }}>
                <Image
                  source={require("../assets/qr.png")}
                  style={{ width: 200, height: 200, resizeMode: "contain" }}
                />
                <TouchableOpacity onPress={() => setShowQR(false)}>
                  <Text style={styles.backText}>⬅ Close QR</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ) : mode === "process" ? (
          // Process Form
          <ScrollView style={styles.formContainer}>
            <Text style={styles.formHeader}>Process Form</Text>

            <TextInput style={styles.input} placeholder="Organisation" />
            <TextInput style={styles.input} placeholder="Location" />
            <TextInput style={styles.input} placeholder="Date" />

            <Text style={styles.label}>Processes Done:</Text>
            {["Shade Drying", "Grinding", "Extraction", "Encapsulation"].map(
              (proc, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.checkbox}
                  onPress={() => {
                    if (checkpoints.includes(proc)) {
                      setCheckpoints(checkpoints.filter((c) => c !== proc));
                    } else {
                      setCheckpoints([...checkpoints, proc]);
                    }
                  }}
                >
                  <Text style={styles.checkboxText}>
                    {checkpoints.includes(proc) ? "☑" : "☐"} {proc}
                  </Text>
                </TouchableOpacity>
              )
            )}

            {/* Custom process */}
            {customProcesses.map((proc, idx) => (
              <Text key={idx} style={styles.customProc}>
                ✅ {proc}
              </Text>
            ))}

            <TextInput
              style={styles.input}
              placeholder="Other process..."
              value={newProcess}
              onChangeText={setNewProcess}
              onSubmitEditing={() => {
                if (newProcess.trim()) {
                  setCustomProcesses([...customProcesses, newProcess.trim()]);
                  setNewProcess("");
                }
              }}
            />

            <TextInput style={styles.input} placeholder="Duration of Process" />

            <TouchableOpacity onPress={handleProcessSubmit}>
              <LinearGradient
                colors={["#11998e", "#38ef7d"]}
                style={styles.submitButton}
              >
                <Text style={styles.submitText}>Submit</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setMode(null)}>
              <Text style={styles.backText}>⬅ Back</Text>
            </TouchableOpacity>
          </ScrollView>
        ) : (
          // Lab Report Form
          <ScrollView style={styles.formContainer}>
            <Text style={styles.formHeader}>Lab Report Form</Text>

            <TextInput style={styles.input} placeholder="Lab Organisation" />
            <TextInput style={styles.input} placeholder="Location" />
            <TextInput style={styles.input} placeholder="Lab Assistant" />
            <TextInput style={styles.input} placeholder="Date" />
            <TextInput style={styles.input} placeholder="Lab Test Undertaken" />

            {/* Upload Button */}
            <TouchableOpacity
              onPress={handleUpload}
              style={{ width: "80%", borderRadius: 20, marginTop: 20 }}
            >
              <LinearGradient
                colors={["#2196F3", "#00BCD4"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.uploadButton}
              >
                <Text style={styles.uploadText}>Upload Lab Report</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Show uploaded file name */}
            {labReport && labReport.name && (
              <View style={{ marginTop: 15, alignItems: "center" }}>
                <Text style={{ color: "#fff", marginBottom: 8 }}>
                  Uploaded File:
                </Text>
                <Text style={{ color: "#fff", fontWeight: "600" }}>
                  {labReport.name}
                </Text>
              </View>
            )}

            <TouchableOpacity onPress={handleLabSubmit}>
              <LinearGradient
                colors={["#43cea2", "#185a9d"]}
                style={styles.submitButton}
              >
                <Text style={styles.submitText}>Submit</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setMode(null)}>
              <Text style={styles.backText}>⬅ Back</Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, resizeMode: "cover" },
  container: { flex: 1, padding: 20 },
  header: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginLeft: 12,
    marginTop: 40,
    marginBottom: 10,
    color: "#fff",
  },
  exitBtn: {
    position: "absolute",
    top: 50,
    left: 15,
    backgroundColor: "#f44336",
    padding: 8,
    borderRadius: 8,
  },
  exitText: { color: "#fff", fontWeight: "600" },
  searchBar: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    padding: 12,
    marginVertical: 12,
  },
  idBox: {
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  idText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
    textAlign: "center",
  },
  detailContainer: { alignItems: "center", marginTop: 20 },
  detailHeader: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 20,
  },
  actionButton: {
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginVertical: 8,
    width: 200,
  },
  actionText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  backText: { marginTop: 15, fontSize: 16,fontWeight:"bold", color: "#ef9a3fff" },
  formContainer: {
    backgroundColor: "rgba(255,255,255,0.85)",
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  formHeader: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  label: { fontWeight: "700", marginBottom: 8 },
  checkbox: { marginVertical: 5 },
  checkboxText: { fontSize: 16 },
  customProc: { fontSize: 14, color: "#333", marginLeft: 10 },
  submitButton: {
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  uploadButton: {
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginVertical: 10,
  },
  uploadText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
