import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getMyRecipes,
  deleteRecipe
} from "../services/recipeServices";

function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Fetch recipes created by the logged-in user
  useEffect(() => {
    async function fetchMyRecipes() {
      try {
        const data = await getMyRecipes();

        setRecipes(data);

      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load your recipes"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchMyRecipes();
  }, []);

  // Delete recipe
  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmDelete) return;

    try {
      await deleteRecipe(id);

      setRecipes((previousRecipes) =>
        previousRecipes.filter(
          (recipe) => recipe._id !== id
        )
      );

      alert("Recipe deleted successfully!");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Delete failed"
      );
    }
  }

  if (loading) {
    return <p>Loading your recipes...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>My Recipes</h1>

      {recipes.length === 0 ? (
        <div>
          <p>You haven't added any recipes yet.</p>

          <button className="btn-publish" onClick={() => navigate("/add-recipe")}>
            Add Your First Recipe
          </button>
        </div>
      ) : (
        <div className="recipe-list">
          {recipes.map((recipe) => (
            <article className="recipe-card" key={recipe._id}>
              <div className="recipe-card-content">
                <h2>{recipe.title}</h2>

                <p>{recipe.category}</p>
                <p>{recipe.cookingTime} minutes</p>

                <div className="recipe-card-actions">
                  <button
                    className="btn-view"
                    onClick={() =>
                      navigate(`/recipes/${recipe._id}`)
                    }
                  >
                    View Details
                  </button>

                  <button
                    className="btn-edit"
                    onClick={() =>
                      navigate(`/edit-recipe/${recipe._id}`)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(recipe._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRecipes;