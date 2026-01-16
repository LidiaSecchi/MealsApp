import Meal from "@/models/meal";
import { router } from "expo-router";
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  Image,
  Platform,
} from "react-native";

const MealGridTile = ({ item }: { item: Meal }) => {
  const selecMealItemHandler = () => {
    router.push({
      pathname: "/MealDetails",
      params: { mealId: item.id },
    });
  };
  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          Platform.OS === "ios" && pressed && styles.pressed,
        ]}
        android_ripple={{ color: "#ccc", foreground: true }}
        onPress={selecMealItemHandler}
      >
        <View style={styles.innerContainer}>
          <Image source={{ uri: item.imageUrl }} style={styles.imageMeal} />
          <Text style={styles.title}>{item.title}</Text>
        </View>
        <View style={styles.details}>
          <Text style={styles.detailItem}>{item.duration}m</Text>
          <Text style={styles.detailItem}>{item.complexity.toUpperCase()}</Text>
          <Text style={styles.detailItem}>
            {item.affordability.toUpperCase()}
          </Text>
        </View>
      </Pressable>
    </View>
  );
};

export default MealGridTile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 16,
    // height: 200,
    borderRadius: 8,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
    backgroundColor: "white",
    elevation: 4,
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    gap: 8,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
    margin: 8,
    padding: 4,
    textAlign: "center",
    color: "black",
  },
  imageMeal: {
    width: "100%",
    height: 180,
  },
  innerContainer: {
    flex: 1,
    borderRadius: 8,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  details: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  detailItem: {
    fontSize: 14,
    color: "black",
    marginHorizontal: 4,
  },
  pressed: {
    opacity: 0.5,
  },
  button: {},
});
