import Meal from "@/models/meal";

const checkMealsCategory = (meals: Meal[], categoryId: string) => {
  return meals.filter((meal) => {
    return meal.categoryIds.indexOf(categoryId as string) >= 0;
  });
};

export { checkMealsCategory };
