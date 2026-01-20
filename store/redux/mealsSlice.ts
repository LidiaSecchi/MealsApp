import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Meal from "@/models/meal";
import { MEALS } from "@/data/dummy-data";

interface MealsState {
  meals: Meal[];
  loading: boolean;
  error: string | null;
}

const initialState: MealsState = {
  meals: MEALS,
  loading: false,
  error: null,
};

const mealsSlice = createSlice({
  name: "meals",
  initialState,
  reducers: {
    setMeals: (state, action: PayloadAction<Meal[]>) => {
      state.meals = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

const selectMeals = (state: { meals: MealsState }) => state.meals.meals;
const selectLoading = (state: { meals: MealsState }) => state.meals.loading;
const selectError = (state: { meals: MealsState }) => state.meals.error;

export const mealsActions = mealsSlice.actions;
export const mealsSelectors = { selectMeals, selectLoading, selectError };
export default mealsSlice.reducer;
