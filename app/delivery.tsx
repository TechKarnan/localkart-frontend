import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DeliveryScreen() {
  const router = useRouter();

  const [status, setStatus] = useState("PREPARING");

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

      {/* Temporary buttons for testing status change */}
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
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
  },
  status: {
    fontSize: 16,
    color: "#555",
    marginTop: 10,
    textAlign: "center",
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
  },
});