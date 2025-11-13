import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useEffect, useState } from "react";
import { useFavourites } from "./context/FavouritesContext";

export default function Index() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { favourites, toggleFavourite } = useFavourites();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const renderItem = ({ item }) => {
    const isFav = favourites.some((f) => f.id === item.id);

    return (
      <View style={styles.card}>
        <Image source={{ uri: item.thumbnail }} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.desc} numberOfLines={2}>
            {item.description}
          </Text>

          <View style={styles.row}>
            <Text style={styles.price}>${item.price}</Text>
            <Text style={styles.rating}>rating {item.rating}</Text>
          </View>

          <TouchableOpacity
            onPress={() => toggleFavourite(item)}
            style={[
              styles.favButton,
              { backgroundColor: isFav ? "tomato" : "#ccc" },
            ]}
          >
            <Text style={{ color: "white" }}>{isFav ? "Favourite" : "Add to favourites"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="black" />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 10 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 2,
  },
  image: { width: "100%", height: 180 },
  info: { padding: 10 },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 4 },
  desc: { fontSize: 14, color: "#555", marginBottom: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  price: { fontSize: 16, fontWeight: "bold", color: "#1a73e8" },
  rating: { fontSize: 16, fontWeight: "500", color: "#f5a623" },
  favButton: {
    alignSelf: "flex-end",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
});
