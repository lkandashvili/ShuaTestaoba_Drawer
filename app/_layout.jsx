import { Drawer } from "expo-router/drawer";
import { FavouritesProvider } from "./context/FavouritesContext";
import { useFavourites } from "./context/FavouritesContext";

export default function RootLayout() {
  return (
    <FavouritesProvider>
      <Drawer screenOptions={{ drawerActiveTintColor: "red" }}>
        <Drawer.Screen
          name="index"
          options={{
            drawerLabel: "Products",
            title: "Products",
          }}
        />
        <Drawer.Screen
          name="favourites"
          options={{
            drawerLabel: "Favourites",
            title: "Favourites",
          }}
        />
      </Drawer>
    </FavouritesProvider>
  );
}
