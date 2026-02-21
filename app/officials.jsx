import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  FlatList,
  Image,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const herbDetails = {
  "HERB-001": {
    name: "Ashwagandha",
    image: require("../assets/tulsi.jpg"),
    organisation: "HerbalCare Pvt Ltd",
    location: "Rajasthan, India",
    date: "2025-08-20",
    processes: ["Harvested", "Shade Drying", "Grinding"],
    duration: "15 days",
    labReport: {
      organisation: "AyurLabs",
      location: "Delhi, India",
      assistant: "Dr. Sharma",
      date: "2025-08-25",
      test: "Alkaloid Content Analysis",
      file: "ashwagandha_report.pdf",
    },
    qr: require("../assets/qr.png"),
    flagged: true, // ✅ Example flagged herb
  },
  "HERB-002": {
    name: "Neem",
    image: require("../assets/tulsi.jpg"),
    organisation: "GreenLeaf Traders",
    location: "Kerala, India",
    date: "2025-08-18",
    processes: ["Harvested", "Cleaned & Dried", "Extraction"],
    duration: "20 days",
    labReport: {
      organisation: "BioTest Labs",
      location: "Mumbai, India",
      assistant: "Ms. Priya",
      date: "2025-08-22",
      test: "Neem Oil Purity Test",
      file: "neem_report.pdf",
    },
    qr: require("../assets/qr.png"),
    flagged: false,
  },
  "HERB-003": {
    name: "Tulsi",
    image: require("../assets/tulsi.jpg"),
    organisation: "NatureRoots",
    location: "Uttar Pradesh, India",
    date: "2025-08-10",
    processes: ["Harvested", "Shade Drying", "Encapsulation"],
    duration: "12 days",
    labReport: {
      organisation: "HerbScience Labs",
      location: "Bangalore, India",
      assistant: "Dr. Ravi",
      date: "2025-08-15",
      test: "Essential Oil Extraction",
      file: "tulsi_report.pdf",
    },
    qr: require("../assets/qr.png"),
    flagged: true, // ✅ Example flagged herb
  },
  "HERB-004": {
    name: "Amla",
    image: require("../assets/tulsi.jpg"),
    organisation: "AyurWellness Ltd",
    location: "Madhya Pradesh, India",
    date: "2025-08-05",
    processes: ["Harvested", "Grinding", "Certified"],
    duration: "18 days",
    labReport: {
      organisation: "Vedix Labs",
      location: "Hyderabad, India",
      assistant: "Dr. Kavya",
      date: "2025-08-12",
      test: "Vitamin C Concentration",
      file: "amla_report.pdf",
    },
    qr: require("../assets/qr.png"),
    flagged: false,
  },
};

export default function OfficialsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [showFlagged, setShowFlagged] = useState(false);

  const totalHerbs = Object.keys(herbDetails).length;
  const flaggedHerbs = Object.keys(herbDetails).filter((id) => herbDetails[id].flagged);

  // ✅ Data filtering
  const filteredData = Object.keys(herbDetails).filter(
    (id) =>
      !showFlagged &&
      (id.toLowerCase().includes(search.toLowerCase()) ||
        herbDetails[id].name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <ImageBackground
      source={require("../assets/ayur1.png")}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.header}>Officials Dashboard</Text>
{/* ✅ Stats Box */}
<View style={styles.statsBox}>
  <Text style={styles.statsText}>🌿 Total Herbs: {totalHerbs}</Text>

  <TouchableOpacity onPress={() => setShowFlagged(!showFlagged)}>
    <Text style={[styles.statsText, { color: "#f44336" }]}>
      🚩 Flagged Herbs: {flaggedHerbs.length}
    </Text>
  </TouchableOpacity>
</View>

        {/* Exit button */}
        <TouchableOpacity
          onPress={() => router.replace("/login")}
          style={styles.exitBtn}
        >
          <Text style={styles.exitText}>Exit</Text>
        </TouchableOpacity>

        {/* Search Bar (disabled when viewing flagged herbs) */}
        {!selectedId && !showFlagged && (
          <TextInput
            style={styles.searchBar}
            placeholder="Search by Unique ID or Herb Name"
            placeholderTextColor="#333"
            value={search}
            onChangeText={setSearch}
          />
        )}

        {/* List or Details */}
        {!selectedId ? (
          <FlatList
            data={showFlagged ? flaggedHerbs : filteredData}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={{ marginBottom: 12 }}
                onPress={() => setSelectedId(item)}
              >
                <LinearGradient
                  colors={["#21053eff", "#2575fc", "#580337ff"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.gradientBox}
                >
                  <Text style={styles.idText}>
                    {item} - {herbDetails[item].name}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          />
        ) : (
          <ScrollView style={styles.detailContainer}>
            {/* 🔙 Back to list */}
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => setSelectedId(null)}
            >
              <Text style={styles.backBtnText}>⬅ Back to list</Text>
            </TouchableOpacity>

            <Text style={styles.detailHeader}>
              {selectedId} - {herbDetails[selectedId].name}
            </Text>

            <Image
              source={herbDetails[selectedId].image}
              style={styles.image}
            />

            <Text style={styles.detailText}>
              <Text style={styles.bold}>Organisation:</Text>{" "}
              {herbDetails[selectedId].organisation}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.bold}>Location:</Text>{" "}
              {herbDetails[selectedId].location}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.bold}>Date:</Text>{" "}
              {herbDetails[selectedId].date}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.bold}>Duration:</Text>{" "}
              {herbDetails[selectedId].duration}
            </Text>

            <Text style={[styles.detailText, styles.bold, { marginTop: 10 }]}>
              Processes:
            </Text>
            {herbDetails[selectedId].processes.map((p, idx) => (
              <Text key={idx} style={styles.detailText}>
                • {p}
              </Text>
            ))}

            <Text style={[styles.detailText, styles.bold, { marginTop: 10 }]}>
              Lab Report:
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.bold}>Organisation:</Text>{" "}
              {herbDetails[selectedId].labReport.organisation}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.bold}>Location:</Text>{" "}
              {herbDetails[selectedId].labReport.location}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.bold}>Assistant:</Text>{" "}
              {herbDetails[selectedId].labReport.assistant}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.bold}>Date:</Text>{" "}
              {herbDetails[selectedId].labReport.date}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.bold}>Test:</Text>{" "}
              {herbDetails[selectedId].labReport.test}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.bold}>File:</Text>{" "}
              {herbDetails[selectedId].labReport.file}
            </Text>

            <Image
              source={herbDetails[selectedId].qr}
              style={{
                width: 150,
                height: 150,
                marginTop: 15,
                marginBottom: 28,
                alignSelf: "center",
              }}
            />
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
    marginTop: 40,
    marginBottom: 10,
    color: "#fff",
  },
  statsBox: {
  backgroundColor: "rgba(255,255,255,0.9)",
  borderRadius: 12,
  padding: 14,
  marginBottom: 12,
  flexDirection: "row",          // ✅ Side by side
  justifyContent: "space-between", // ✅ Left & Right
  alignItems: "center",
},
statsText: {
  fontSize: 16,
  fontWeight: "600",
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
  gradientBox: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: "#fff",
  },
  idText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
  },
  detailContainer: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  backBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#0066cc",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  backBtnText: { color: "#fff", fontWeight: "600", fontSize: 14 },
  detailHeader: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
  },
  detailText: { fontSize: 16, marginBottom: 5 },
  bold: { fontWeight: "bold" },
  image: {
    width: 200,
    height: 150,
    resizeMode: "contain",
    alignSelf: "center",
    marginVertical: 10,
  },
});
