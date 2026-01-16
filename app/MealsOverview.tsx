import { View, FlatList } from "react-native";
import { CATEGORIES, MEALS } from "@/data/dummy-data";
import Meal from "@/models/meal";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { StyleSheet } from "react-native";
import MealGridTile from "@/components/MealGridTile";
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

  const renderCategoryItems = (itemData: { item: any }) => {
    return <MealGridTile item={itemData.item} />;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={displayedMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItems}
      />
    </View>
  );
};

export default MealsOverviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    // alignItems: "center",
  },
});
