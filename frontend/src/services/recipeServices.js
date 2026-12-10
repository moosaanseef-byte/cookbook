
import api from "./api";

// Get all recipes
export const getRecipes = async () => {
    const response = await api.get("/recipe");
    return response.data;
};

//get my recipe
export const getMyRecipes = async () => {
  const response = await api.get("/recipe/my/recipes");
  return response.data;
};

// GET FAVOURITES

export const getFavorites = async () => {
  const response = await api.get("/recipe/favorites");
  return response.data;
};


// ADD FAVORITE

export const addFavorite = async (id) => {
  const response = await api.post(`/recipe/favorites/${id}`);
  return response.data;
};


// REMOVE FAVORITE

export const removeFavorite = async (id) => {
  const response = await api.delete(`/recipe/favorites/${id}`);
  return response.data;
};

// Get single recipe
export const getRecipeById = async (id) => {
    const response = await api.get(`/recipe/${id}`);
    return response.data;
};

export const createRecipeReview = async (id, reviewData) => {
    const response = await api.post(`/recipe/${id}/reviews`, reviewData);
    return response.data;
};

// Create recipe
export const createRecipe = async (recipeData) => {
    const response = await api.post("/recipe", recipeData);
    return response.data;
};

// Update recipe
export const updateRecipe = async (id, recipeData) => {
    const response = await api.put(`/recipe/${id}`, recipeData);
    return response.data;
};

// Delete recipe
export const deleteRecipe = async (id) => {
    const response = await api.delete(`/recipe/${id}`);
    return response.data;
};


