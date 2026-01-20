import MealsList from "@/components/MealList/MealsList";
import { CATEGORIES, MEALS } from "@/data/dummy-data";
import Meal from "@/models/meal";
import { mealsActions } from "@/store/redux/mealsSlice";
import { useAppDispatch, useAppSelector } from "@/store/redux/store";
import { checkMealsCategory } from "@/utils/functions";
import { fetchMeals } from "@/utils/http";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect, useLayoutEffect, useState } from "react";
// import { useRoute } from "@react-navigation/native";
const MealsOverviewScreen = () => {
  const { categoryId } = useLocalSearchParams();
  const dispatch = useAppDispatch();

  const storedMeals = useAppSelector((state) => state.meals.meals);
  const meals = checkMealsCategory(storedMeals, categoryId as string);
  // const [fetchedMeals, setFetchedMeals] = useState<Array<Meal>>([]);
  //   const { params: { categoryId} } = useRoute();

  const displayedMeals: Array<Meal> = checkMealsCategory(
    MEALS,
    categoryId as string,
  );

  const navigation = useNavigation();
  useLayoutEffect(() => {
    navigation.setOptions({
      title: CATEGORIES.find((cat) => cat.id === categoryId)?.title,
    });
  }, [categoryId, navigation]);
  return <MealsList items={meals} />;
};

export default MealsOverviewScreen;
