import { View, Text, FlatList, StyleSheet } from "react-native";
import { CATEGORIES } from "@/data/dummy-data";
import CategoryGridTile from "@/components/CategoryGridTile";
import { router } from "expo-router";
import { useEffect, useMemo } from "react";
import { fetchMeals } from "@/utils/http";
import { mealsActions } from "@/store/redux/mealsSlice";
import { useAppDispatch, useAppSelector } from "@/store/redux/store";

const HomePage = () => {
  //{ navigation }
  const dispatch = useAppDispatch();

  const storedMeals = useAppSelector((state) => state.meals.meals);
  const categories = useMemo(() => {
    const setCats = new Set(storedMeals.map((meal) => meal.categoryIds).flat());
    return Array.from(setCats)
      .map((catId) => CATEGORIES.find((cat) => cat.id === catId))
      .filter((cat) => cat !== undefined);
  }, [storedMeals]);

  const renderCategoryItem = (itemData: { item: any }) => {
    const onPressHandler = () => {
      router.push({
        pathname: "/MealsOverview",
        params: {
          categoryId: itemData.item.id,
        },
      });
      // navigation.navigate("MealsOverview", {
      //   categoryId: itemData.item.id,
      // });
    };
    return (
      <CategoryGridTile
        title={`${itemData.item.title}`}
        color={itemData.item.color}
        onPress={onPressHandler}
      />
    );
  };

  useEffect(() => {
    fetchMeals().then((meals) => {
      dispatch(mealsActions.setMeals(meals));
    });
  }, []);

  return (
    <View style={styles.rootSection}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItem}
        numColumns={2}
      />
    </View>
  );
};
export default HomePage;

const styles = StyleSheet.create({
  rootSection: {
    flex: 1,
  },
});
