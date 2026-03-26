import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "@/context/CartContext";
import Toast from "react-native-toast-message";

export default function ProductDetailScreen() {
  const { product } = useLocalSearchParams();
  const data = product ? JSON.parse(product as string) : null;
  const { setCartCount } = useCart();
  if (!data) return <Text>No Data</Text>;

  return (
    <>
      <Stack.Screen
        options={{
          headerBackTitle: "",
          headerTitle: "Product",
        }}
      />

      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>

          <View style={styles.imageContainer}>
            <Image source={{ uri: data.image }} style={styles.image} />
          </View>

          <View style={styles.info}>
            <Text style={styles.title}>{data.title}</Text>

            {data.rating && (
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={16} color="#f5a623" />
                <Text style={styles.ratingText}>
                  {data.rating.rate} ({data.rating.count})
                </Text>
              </View>
            )}

            <Text style={styles.price}>₹ {data.price}</Text>

            <View style={styles.descBox}>
              <Text style={styles.descTitle}>Description</Text>
              <Text style={styles.desc}>{data.description}</Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.cartBtn} onPress={() => {
            setCartCount((prev: number) => prev + 1);
            Toast.show({
              type: "success",
              text1: "Added to cart",
            });
          }}>
            <Ionicons name="cart-outline" size={18} color="#fff" />
            <Text style={styles.cartText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 100,
    backgroundColor: "#f5f5f5",
  },

  imageContainer: {
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 20,
  },

  image: {
    height: 250,
    width: "100%",
    resizeMode: "contain",
  },

  info: {
    padding: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  ratingText: {
    marginLeft: 5,
    color: "#555",
  },

  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 10,
  },

  descBox: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    elevation: 2,
  },

  descTitle: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  desc: {
    color: "#555",
    lineHeight: 18,
  },

  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    padding: 10,
    borderTopWidth: 0.5,
    borderColor: "#ddd",
  },

  cartBtn: {
    backgroundColor: "#000",
    padding: 12,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  cartText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "bold",
  },
});