import MealsList from "@/components/MealList/MealsList";
import { View, Text } from "react-native";
import { MEALS } from "@/data/dummy-data";
import Meal from "@/models/meal";
// import { FavoritesContext } from "@/store/context/favorites-context";
// import { useContext } from "react";
import { StyleSheet } from "react-native";
import { useAppSelector } from "@/store/redux/store";
import { mealsSelectors } from "@/store/redux/mealsSlice";
import { useMemo } from "react";

const FavouritesScreen = () => {
  // const context = useContext(FavoritesContext);
  const mealIds = useAppSelector((state) => state.favoritesMeals.ids);
  // const items: Array<Meal> = MEALS.filter((meal) => mealIds.includes(meal.id));

  const meals = useAppSelector(mealsSelectors.selectMeals);

  const items = useMemo(
    () => meals.filter((meal) => mealIds.includes(meal.id)),
    [mealIds, meals],
  );

  if (items.length === 0) {
    return (
      <View style={styles.rootContainer}>
        <Text style={styles.text}>You have no favorite meals yet.</Text>
      </View>
    );
  }

  return <MealsList items={items} />;
};
export default FavouritesScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  text: { fontSize: 18, fontWeight: "bold", color: "white" },
});
