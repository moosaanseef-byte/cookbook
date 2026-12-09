import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getFavorites,
  removeFavorite
} from "../services/recipeServices";

function Favorites() {

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // FETCH FAVOURITES

  useEffect(() => {

    async function fetchFavorites() {

      try {
        const data = await getFavorites();

        // Remove any null values in case a recipe
        // was deleted from the database.
        setFavorites(data.filter(Boolean));

      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load favourites"
        );

      } finally {
        setLoading(false);
      }
    }

    fetchFavorites();

  }, []);

  // REMOVE FAVORITE

  async function handleRemoveFavorite(id) {

    const confirmRemove = window.confirm(
      "Remove this recipe from your favourites?"
    );

    if (!confirmRemove) return;

    try {

      await removeFavorite(id);

      setFavorites((previousFavorites) =>
        previousFavorites.filter(
          (recipe) => recipe._id !== id
        )
      );

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Unable to remove favourite"
      );

    }
  }

  // LOADING

  if (loading) {
    return <h2>Loading favourites...</h2>;
  }

  // ERROR

  if (error) {
    return <p>{error}</p>;
  }

  // PAGE

  return (
    <div className="favorites-page">

      <h1>My Favorites</h1>

      {favorites.length === 0 ? (

        <div>
          <p>You haven't saved any favourite recipes yet.</p>

          <button
            className="btn-favorite"
            onClick={() => navigate("/recipes")}
          >
            Explore Recipes
          </button>
        </div>

      ) : (

        <div className="recipe-list">

          {favorites.map((recipe) => (

            <div
              className="recipe-card"
              key={recipe._id}
            >

              <h2>{recipe.title}</h2>

              <p>Category: {recipe.category}</p>

              <p>
                Cooking Time: {recipe.cookingTime} minutes
              </p>

              <p>
                Created by: {recipe.createdBy?.name || "Unknown"}
              </p>

              <div className="favorite-card-actions">
                <button
                  className="btn-view"
                  onClick={() =>
                    navigate(`/recipes/${recipe._id}`)
                  }
                >
                  View Details
                </button>

                <button
                  className="btn-delete"
                  onClick={() =>
                    handleRemoveFavorite(recipe._id)
                  }
                >
                  Remove Favorite
                </button>
              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Favorites;