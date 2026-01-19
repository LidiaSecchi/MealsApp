import MealsList from "@/components/MealList/MealsList";
import { CATEGORIES, MEALS } from "@/data/dummy-data";
import Meal from "@/models/meal";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useLayoutEffect } from "react";
// import { useRoute } from "@react-navigation/native";

const MealsOverviewScreen = () => {
  const { categoryId } = useLocalSearchParams();
  //   const { params: { categoryId} } = useRoute();

  const displayedMeals: Array<Meal> = MEALS.filter((meal) => {
    return meal.categoryIds.indexOf(categoryId as string) >= 0;
  });

  const navigation = useNavigation();
  useLayoutEffect(() => {
    navigation.setOptions({
      title: CATEGORIES.find((cat) => cat.id === categoryId)?.title,
    });
  }, [categoryId, navigation]);
  return <MealsList items={displayedMeals} />;
};

export default MealsOverviewScreen;
