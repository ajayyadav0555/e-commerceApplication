import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function ProductCard({
  item,
  onPress,
  onAdd,
  onWishlist,
}:any) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      
      <TouchableOpacity style={styles.wishlist} onPress={onWishlist}>
        <Text style={{ fontSize: 16 }}>♡</Text>
      </TouchableOpacity>

      <Image source={{ uri: item.image }} style={styles.image} />

      <Text numberOfLines={1} style={styles.title}>
        {item.title}
      </Text>

      <Text style={styles.price}>₹ {item.price}</Text>

      <TouchableOpacity style={styles.button} onPress={onAdd}>
        <Text style={styles.btnText}>Add</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    width: "48%", 
    marginBottom: 12,
    padding: 10,
    borderRadius: 10,
    elevation: 3,
  },
  image: {
    height: 100,
    resizeMode: "contain",
  },
  title: {
    fontSize: 12,
    fontWeight: "600",
    marginVertical: 5,
  },
  price: {
    fontSize: 14,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "black",
    padding: 6,
    marginTop: 8,
    borderRadius: 5,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
  },
  wishlist: {
    position: "absolute",
    right: 8,
    top: 8,
    zIndex: 1,
  },
});