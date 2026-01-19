import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const favoritesMealsSlice = createSlice({
  name: "favoritesMeals",
  initialState: { ids: [] as string[] },
  reducers: {
    addFavorite: (state, action: PayloadAction<string>) => {
      state.ids.push(action.payload);
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.ids = state.ids.filter((id) => id !== action.payload);
    },
  },
});

const selectFavoriteMealIds = (state: { favoritesMeals: { ids: string[] } }) =>
  state.favoritesMeals.ids;

export const favoritesActions = favoritesMealsSlice.actions;
export const favoritesSelectors = { selectFavoriteMealIds };
export default favoritesMealsSlice.reducer;
