import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Button,
  Alert,
} from "react-native";
import Meal from "@/models/meal";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { MEALS } from "@/data/dummy-data";
import { useLayoutEffect } from "react";
import IconButton from "@/components/IconButton";
import { FavoritesContext } from "@/store/context/favorites-context";
import { useAppDispatch, useAppSelector } from "@/store/redux/store";
import { favoritesActions } from "@/store/redux/favoritesSlice";

const MealDetailScreen = () => {
  const dispatch = useAppDispatch();
  const { mealId } = useLocalSearchParams();
  const meal: Meal | undefined = MEALS.find((meal) => meal.id === mealId);

  const navigation = useNavigation();
  const favMealsIds = useAppSelector((state) => state.favoritesMeals.ids);

  const favButtonHandler = () => {
    const isFavorite = favMealsIds.includes(mealId as string);
    if (isFavorite) {
      dispatch(favoritesActions.removeFavorite(mealId as string));
      // Alert.alert("Favorites", "Removed successfully!");
    } else {
      dispatch(favoritesActions.addFavorite(mealId as string));
      // Alert.alert("Favorites", "Added successfully!");
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      // title: meal ? meal.title : "Meal Details",
      headerRight: () => {
        const isFavorite = favMealsIds.includes(mealId as string);
        return isFavorite ? (
          <IconButton
            icon="heart"
            color="white"
            size={24}
            onPress={favButtonHandler}
          />
        ) : (
          <IconButton
            icon="heart-outline"
            color="white"
            size={24}
            onPress={favButtonHandler}
          />
        );
      },
    });
  }, [navigation, favMealsIds, mealId]);

  if (!meal) {
    return (
      <View>
        <Text>Meal not found!</Text>
      </View>
    );
  }
  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          <Image source={{ uri: meal.imageUrl }} style={styles.imageMeal} />
          <Text style={styles.title}>{meal.title}</Text>
        </View>
        <View style={styles.details}>
          <Text style={styles.detailItem}>{meal.duration}m</Text>
          <Text style={styles.detailItem}>{meal.complexity.toUpperCase()}</Text>
          <Text style={styles.detailItem}>
            {meal.affordability.toUpperCase()}
          </Text>
        </View>
        <View style={styles.listContainer}>
          <View style={styles.section}>
            <View style={styles.sectionTitleContainer}>
              <Text style={styles.sectionTitle}>Ingredients</Text>
            </View>
            {meal.ingredients.map((ingredient) => (
              <Text
                key={ingredient}
                style={[styles.sectionDetailItem, styles.ingredientItem]}
              >
                {ingredient}
              </Text>
            ))}
          </View>
          <View style={styles.section}>
            <View style={styles.sectionTitleContainer}>
              <Text style={styles.sectionTitle}>Steps</Text>
            </View>
            {meal.steps.map((step) => (
              <Text
                key={step}
                style={[styles.sectionDetailItem, styles.ingredientItem]}
              >
                {step}
              </Text>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default MealDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
  },
  innerContainer: {
    flex: 1,
    borderRadius: 8,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  imageMeal: {
    width: "100%",
    height: 260,
  },
  title: {
    fontWeight: "bold",
    fontSize: 36,
    margin: 8,
    color: "black",
  },
  details: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    gap: 16,
  },
  detailItem: {
    fontSize: 14,
    color: "black",
  },
  section: {
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  sectionTitleContainer: {
    borderBottomColor: "#351401",
    borderBottomWidth: 2,
    marginBottom: 8,
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#351401",
  },
  sectionDetailItem: {
    fontSize: 16,
    marginBottom: 4,
    color: "#351401",
  },
  ingredientItem: {
    borderRadius: 4,
    padding: 8,
    backgroundColor: "#e2b497",
    fontWeight: "bold",
  },
  listContainer: {
    marginTop: 16,
    padding: 32,
  },
});
