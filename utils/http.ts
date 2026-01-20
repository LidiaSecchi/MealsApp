import Meal from "@/models/meal";
import axios from "axios";
import { firebaseUrl } from "./constants";

const storeMeal = (meal: Meal) => {
  return axios.post(firebaseUrl + "meals.json", meal);
};
const fetchMeals = async (): Promise<Meal[]> => {
  const response = await axios.get(firebaseUrl + "meals.json");
  const mealsData = response.data;
  console.log;
  const loadedMeals: Meal[] = Object.entries(mealsData).map(
    ([key, mealData]: any) => {
      return { ...mealData, id: key };
    },
  );
  return loadedMeals;
};

export { storeMeal, fetchMeals };
