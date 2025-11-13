import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { FavouritesProvider } from "./context/FavouritesContext";
import { useFavourites } from "./context/FavouritesContext";

export default function Favourites() {
  const { favourites } = useFavourites();

  if (favourites.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 16, color: "#555" }}>No favourites yet 😢</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.thumbnail }} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
    </View>
  );

  return (
    <FlatList
      data={favourites}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  title: {
    fontSize: 16,
    fontWeight: "600",
    padding: 10,
  },
});
