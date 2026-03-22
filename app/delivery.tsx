import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function DeliveryScreen() {
  const router = useRouter();

  const [status, setStatus] = useState("PREPARING");

  const [location, setLocation] = useState({
    latitude: 12.9716,
    longitude: 77.5946,
  });

  // 🔥 Simulate delivery movement
  useEffect(() => {
    if (status !== "OUT_FOR_DELIVERY") return;

    const interval = setInterval(() => {
      setLocation((prev) => ({
        latitude: prev.latitude + 0.0005,
        longitude: prev.longitude + 0.0005,
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [status]);

  const getStatusMessage = () => {
    switch (status) {
      case "PREPARING":
        return "Your order is being prepared";
      case "OUT_FOR_DELIVERY":
        return "Your order is out for delivery 🚚";
      case "DELIVERED":
        return "Order delivered successfully 🎉";
      default:
        return "";
    }
  };

  return (
    <View style={styles.container}>
      <MaterialIcons name="local-shipping" size={80} color="#007AFF" />

      <Text style={styles.title}>Order Status</Text>
      <Text style={styles.status}>{getStatusMessage()}</Text>

      {/* 🔥 Show map only when delivery starts */}
      {status === "OUT_FOR_DELIVERY" && (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          {/* Shop */}
          <Marker
            coordinate={{
              latitude: 12.9716,
              longitude: 77.5946,
            }}
            title="Shop"
          />

          {/* Delivery Partner */}
          <Marker
            coordinate={location}
            title="Delivery Partner"
            pinColor="blue"
          />
        </MapView>
      )}

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setStatus("OUT_FOR_DELIVERY")}
        >
          <Text style={styles.buttonText}>Out for Delivery</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#00C853" }]}
          onPress={() => setStatus("DELIVERED")}
        >
          <Text style={styles.buttonText}>Delivered</Text>
        </TouchableOpacity>
      </View>

      {status === "DELIVERED" && (
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.homeButtonText}>Go to Home</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
  status: {
    fontSize: 16,
    color: "#555",
    marginTop: 10,
    textAlign: "center",
  },
  map: {
    marginTop: 20,
    height: 300,
    borderRadius: 12,
  },
  buttonRow: {
    marginTop: 30,
    gap: 12,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
  homeButton: {
    marginTop: 20,
    backgroundColor: "#222",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  homeButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
});