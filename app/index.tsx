import axios from "axios";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function HomeScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axios
      .get("http://192.168.1.15:8080/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const addToCart = async (id: number) => {
  try {
    await axios.post(`http://192.168.1.15:8080/api/cart/${id}`);
    router.push("/cart");
  } catch (error) {
    console.log("Add to cart failed:", error);
  }
};




  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>LocalKart</Text>
          <View style={styles.headerButtons}>
            <TouchableOpacity
              style={styles.ownerBtn}
              onPress={() => router.push("/add-product")}
            >
              <Text style={styles.ownerText}>+ Add</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cartBtn}
              onPress={() => router.push("/cart")}
            >
              <Text style={styles.cartText}>🛒 Cart</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Product List */}
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>₹ {item.price}</Text>
              </View>

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => addToCart(item.id)}
              >
                <Text style={styles.addButtonText}>ADD</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },

  headerButtons: {
    flexDirection: "row",
    gap: 10,
  },

  ownerBtn: {
    backgroundColor: "#E6F4FE",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  ownerText: {
    color: "#007AFF",
    fontWeight: "600",
  },

  cartBtn: {
    backgroundColor: "#007AFF",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  cartText: {
    color: "#fff",
    fontWeight: "600",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },

  price: {
    fontSize: 15,
    color: "#444",
  },

  addButton: {
    backgroundColor: "#00C853",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
