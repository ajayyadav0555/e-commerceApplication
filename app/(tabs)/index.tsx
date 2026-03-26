import { View, FlatList, ActivityIndicator, RefreshControl } from "react-native";
import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";
import axios from "axios";
import { useRouter } from "expo-router";
import { useCart } from "@/context/CartContext";
import Toast from "react-native-toast-message";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { setCartCount } = useCart();

  const router = useRouter();

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1 }}>


      <FlatList
        data={products}
        keyExtractor={(item: any) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ padding: 10 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              fetchProducts();
            }}
          />
        }
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() =>
              router.push({
                pathname: "/details",
                params: { product: JSON.stringify(item) },
              })
            }
            onAdd={() => {
              setCartCount((prev: number) => prev + 1);
              Toast.show({
                type: "success",
                text1: "Added to cart",
              });
            }} onWishlist={() => {
              Toast.show({
                type: "success",
                text1: "Added to wishlist",
              });
            }}
            ListEmptyComponent={<ActivityIndicator size="large" style={{ marginTop: 50 }} />}

          />
        )}
      />
    </View>
  );
}