import { createContext, useState } from "react";

const FavoritesContext = createContext({
  ids: [] as string[],
  addFavorite: (id: string) => {},
  removeFavorite: (id: string) => {},
});

function FavoritesContextProvider({ children }: { children: React.ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  function addFavorite(id: string) {
    setFavoriteIds((currentIds) => [...currentIds, id]);
  }

  function removeFavorite(id: string) {
    setFavoriteIds((currentIds) =>
      currentIds.filter((mealId) => mealId !== id),
    );
  }

  const value = { ids: favoriteIds, addFavorite, removeFavorite };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export { FavoritesContext, FavoritesContextProvider };
