import axios from "axios";
import { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface Product{
    id:number;
    name:String;
    price:number;

}

interface CartItem {
  id: number;
  product:Product
  price: number;
}

export default function CartScreen() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const loadCart = () => {
    axios
      .get("http://192.168.1.8:8080/api/cart")
      .then((res) => setCart(res.data));
  };

  useEffect(() => {
    loadCart();
  }, []);

  const placeOrder = () => {
    axios
      .post("http://192.168.1.8:8080/api/orders/place")
      .then((res) => {
        Alert.alert("Success", `Order Placed! ₹ ${res.data.totalAmount}`);
        loadCart();
      });
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.product.price,
    0
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Your Cart</Text>

        {cart.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>🛒 Your cart is empty</Text>
          </View>
        ) : (
          <>
            <FlatList
              data={cart}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <View style={styles.card}>
                  <Text style={styles.name}>{item.product.name}</Text>
                  <Text style={styles.price}>₹ {item.product.price}</Text>
                </View>
              )}
            />

            {/* Summary Section */}
            <View style={styles.summary}>
              <Text style={styles.totalText}>Total</Text>
              <Text style={styles.totalAmount}>₹ {totalAmount}</Text>
            </View>

            {/* Place Order Button */}
            <TouchableOpacity
              style={styles.orderButton}
              onPress={placeOrder}
            >
              <Text style={styles.orderButtonText}>
                Place Order
              </Text>
            </TouchableOpacity>
          </>
        )}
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

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#222",
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  price: {
    fontSize: 16,
    fontWeight: "500",
    color: "#444",
  },

  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#eee",
  },

  totalText: {
    fontSize: 18,
    fontWeight: "600",
  },

  totalAmount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#00C853",
  },

  orderButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },

  orderButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    fontSize: 18,
    color: "#777",
  },
});
