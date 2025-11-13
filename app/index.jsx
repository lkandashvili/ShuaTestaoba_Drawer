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
import { FavouritesProvider } from "./context/FavouritesContext";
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
      });
  }, []);

  const renderItem = ({ item }) => {
    const isFav = favourites.some((f) => f.id === item.id);
    return (
      <View style={styles.card}>
        <Image
          source={{ uri: item.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.info}>
          <Text style={styles.title}>{item.title}</Text>
          <TouchableOpacity
            onPress={() => toggleFavourite(item)}
            style={[
              styles.favButton,
              { backgroundColor: isFav ? "tomato" : "#ccc" },
            ]}
          >
            <Text style={{ color: "white", fontSize: 18 }}>
              {isFav ? "❤️" : "🤍"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.center}>
      {loading ? (
        <ActivityIndicator size="large" color="black" />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
  },
  card: {
    marginVertical: 6,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 150,
  },
  info: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginRight: 10,
  },
  favButton: {
    padding: 8,
    borderRadius: 20,
  },
});
