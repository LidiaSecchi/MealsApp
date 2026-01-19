import { FlatList, View, StyleSheet } from "react-native";
import MealGridTile from "@/components/MealList/MealGridTile";
import Meal from "@/models/meal";

const MealsList = ({ items }: { items: Array<Meal> }) => {
  const renderCategoryItems = (itemData: { item: any }) => {
    return <MealGridTile item={itemData.item} />;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItems}
      />
    </View>
  );
};

export default MealsList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
});
