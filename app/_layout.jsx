import { Drawer } from "expo-router/drawer";
import { FavouritesProvider } from "./context/FavouritesContext";

export default function RootLayout() {
  return (
    <FavouritesProvider>
      <Drawer
        screenOptions={{
          drawerActiveTintColor: "tomato",
          headerTitleAlign: "center",
        }}
      >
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

        <Drawer.Screen
          name="alert"
          options={{
            drawerLabel: "Alert",
            title: "Alert",
          }}
        />

        <Drawer.Screen
          name="info"
          options={{
            drawerLabel: "System info",
            title: "Info",
          }}
        />

        

      </Drawer>
    </FavouritesProvider>
  );
}
