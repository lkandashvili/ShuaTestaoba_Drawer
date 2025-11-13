import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { useFavourites } from "./context/FavouritesContext";

export default function Favourites() {
  const { favourites } = useFavourites();

  if (favourites.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 16, color: "#555" }}>No favourites yet!</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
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
      </View>
    </View>
  );

  return (
    <FlatList
      data={favourites}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 10 }}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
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
  },
  price: { fontSize: 16, fontWeight: "bold", color: "#1a73e8" },
  rating: { fontSize: 16, fontWeight: "500", color: "#f5a623" },
});
