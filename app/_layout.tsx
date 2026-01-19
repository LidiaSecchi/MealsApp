import FontAwesome from "@expo/vector-icons/FontAwesome";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";

import { useColorScheme } from "@/components/useColorScheme";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
// import { FavoritesContextProvider } from "@/store/context/favorites-context";
import { Provider } from "react-redux";
import store from "@/store/redux/store";

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: "index",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <View style={styles.rootScreen}>
        <SafeAreaView style={styles.rootScreen}>
          <Provider store={store}>
            <Stack
              initialRouteName="(drawer)"
              screenOptions={{
                contentStyle: {
                  backgroundColor: "#3f2f25",
                },
                headerShown: true,
                headerBackButtonDisplayMode: "minimal",
                headerBackTitle: "Back",
                headerTintColor: "white",
                headerStyle: { backgroundColor: "#351401" },
                headerTitleAlign: "center",
              }}
            >
              <Stack.Screen
                name="(drawer)"
                options={{
                  headerShown: false,
                  // title: "Meals Categories",
                }}
              />
              <Stack.Screen
                name="MealsOverview"
                // options={({ route, navigation }) => {
                //   const params = route.params as
                //     | { categoryId?: string }
                //     | undefined;
                //   const catId = params?.categoryId;
                //   return {
                //     headerShown: true,
                //     // headerTitle: "Meals Overview Category",
                //     title:
                //       CATEGORIES.find((category) => category.id === catId)
                //         ?.title || "Meals Overview",
                //   };
                // }}
              />
              <Stack.Screen
                name="MealDetails"
                options={{ contentStyle: { backgroundColor: "white" } }}
              />
              <Stack.Screen name="modal" options={{ presentation: "modal" }} />
            </Stack>
          </Provider>
          {/*
          <Stack.Navigation>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="modal" options={{ presentation: "modal" }} />
          </Stack.Navigation>          
          */}
          <StatusBar style="light" />
        </SafeAreaView>
      </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  rootScreen: {
    flex: 1,
    backgroundColor: "#24180f",
  },
  backgroundImage: {
    opacity: 0.15,
  },
});
