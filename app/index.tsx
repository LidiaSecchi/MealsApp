import { View, Text, FlatList, StyleSheet } from "react-native";
import { CATEGORIES } from "@/data/dummy-data";
import CategoryGridTile from "@/components/CategoryGridTile";
import { router } from "expo-router";

const HomePage = () => {
  //{ navigation }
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
        title={itemData.item.title}
        color={itemData.item.color}
        onPress={onPressHandler}
      />
    );
  };

  return (
    <View style={styles.rootSection}>
      <FlatList
        data={CATEGORIES}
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
