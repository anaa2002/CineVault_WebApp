import { createContext, useContext, useEffect, useState } from "react";
import { addToMyList, getMyList, removeFromMyList } from "../api/myListApi";
import { formatMovieForMyList } from "../utils/movieFormatters";
import { useAuth } from "./AuthContext";

const SavedListContext = createContext(null);

export function SavedListProvider({ children }) {
  const { user, isCheckingAuth } = useAuth();

  const [savedItems, setSavedItems] = useState([]);
  const [isLoadingSavedItems, setIsLoadingSavedItems] = useState(false);

  async function refreshMyList() {
    if (!user) {
      setSavedItems([]);
      return;
    }

    try {
      setIsLoadingSavedItems(true);

      const response = await getMyList();
      setSavedItems(response.data.data.items);
    } catch (error) {
      console.error("Failed to load saved list:", error);
      setSavedItems([]);
    } finally {
      setIsLoadingSavedItems(false);
    }
  }

  function isMovieSaved(movie, mediaType = "movie") {
    const tmdbId = movie.id || movie.tmdbId;

    return savedItems.some(
      (item) => item.tmdbId === tmdbId && item.mediaType === mediaType,
    );
  }

  async function saveMovie(movie, mediaType = "movie") {
    const formattedMovie = formatMovieForMyList(movie, mediaType);

    const response = await addToMyList(formattedMovie);
    const newItem = response.data.data.item;

    setSavedItems((prevItems) => {
      const alreadyExists = prevItems.some(
        (item) =>
          item.tmdbId === newItem.tmdbId &&
          item.mediaType === newItem.mediaType,
      );

      if (alreadyExists) return prevItems;

      return [...prevItems, newItem];
    });
    return newItem;
  }

  async function unsaveMovie(tmdbId, mediaType = "movie") {
    await removeFromMyList(tmdbId, mediaType);

    setSavedItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.tmdbId === tmdbId && item.mediaType === mediaType),
      ),
    );
  }

  useEffect(() => {
    if (!isCheckingAuth) {
      refreshMyList();
    }
  }, [user, isCheckingAuth]);

  const value = {
    savedItems,
    isLoadingSavedItems,
    refreshMyList,
    isMovieSaved,
    saveMovie,
    unsaveMovie,
  };

  return (
    <SavedListContext.Provider value={value}>
      {children}
    </SavedListContext.Provider>
  );
}

export function useSavedList() {
  const context = useContext(SavedListContext);

  if (!context) {
    throw new Error("useSavedList must be used inside a SavedListProvider");
  }

  return context;
}
