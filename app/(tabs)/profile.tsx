import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function Profile() {
  const userProfile = {
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 9876543210",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",

    addresses: [
      {
        id: "1",
        type: "Home",
        fullAddress: "Andheri East",
        city: "Mumbai",
        state: "MH",
        pincode: "400069",
      },
    ],

    orders: [
      {
        id: "O1",
        date: "2026-03-20",
        status: "Delivered",
        items: [{ name: "Headphones", price: 1999 }],
      },
    ],

    wishlist: [{ id: "W1", name: "Watch", price: 2999 }],
    cart: [{ id: "C1", name: "Bag", price: 1499, quantity: 1 }],
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Image source={{ uri: userProfile.avatar }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{userProfile.name}</Text>
          <Text style={styles.subText}>{userProfile.email}</Text>
          <Text style={styles.subText}>{userProfile.phone}</Text>
        </View>
      </View>

      {/* ADDRESSES */}
      <Text style={styles.section}>Addresses</Text>
      {userProfile.addresses.map((addr) => (
        <View key={addr.id} style={styles.card}>
          <Text style={styles.cardTitle}>{addr.type}</Text>
          <Text style={styles.cardText}>{addr.fullAddress}</Text>
          <Text style={styles.cardSub}>
            {addr.city}, {addr.state} - {addr.pincode}
          </Text>
        </View>
      ))}

      {/* ORDERS */}
      <Text style={styles.section}>Orders</Text>
      {userProfile.orders.map((order) => (
        <View key={order.id} style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardTitle}>{order.id}</Text>
            <Text style={styles.status}>{order.status}</Text>
          </View>

          <Text style={styles.cardSub}>{order.date}</Text>

          {order.items.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <View style={styles.dot} />
              <Text style={styles.cardText}>
                {item.name} - ₹{item.price}
              </Text>
            </View>
          ))}
        </View>
      ))}

      {/* WISHLIST */}
      <Text style={styles.section}>Wishlist</Text>
      {userProfile.wishlist.map((item) => (
        <View key={item.id} style={styles.listItem}>
          <Text style={styles.cardText}>
            {item.name}
          </Text>
          <Text style={styles.price}>₹{item.price}</Text>
        </View>
      ))}

      {/* CART */}
      <Text style={styles.section}>Cart</Text>
      {userProfile.cart.map((item) => (
        <View key={item.id} style={styles.listItem}>
          <Text style={styles.cardText}>
            {item.name} (x{item.quantity})
          </Text>
          <Text style={styles.price}>₹{item.price}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F7F8FA",
    padding: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  subText: {
    color: "#666",
    fontSize: 13,
  },

  section: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
  },

  cardText: {
    fontSize: 14,
  },

  cardSub: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  status: {
    fontSize: 12,
    color: "green",
    fontWeight: "600",
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#999",
    marginRight: 8,
  },

  listItem: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  price: {
    fontWeight: "600",
  },
});