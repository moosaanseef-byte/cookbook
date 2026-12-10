import { useNavigate } from "react-router-dom";
import { addFavorite } from "../services/recipeServices";

export function getRecipeImage(recipe) {
  const title = recipe.title?.toLowerCase() || "";

  if (title.includes("masala dosa") || title.includes("dosa")) {
    return "/masala-dosa.jpg";
  }
  if (title.includes("shawaya")) {
    return "/chicken-shawaya.jpg";
  }
  if (title.includes("biriyani") || title.includes("biryani")) {
    return "/chicken-biryani.jpg";
  }
  if (title.includes("brownie")) {
    return "/chocolate-brownie.jpg";
  }
  return recipe.imageUrl || null;
}

function RecipeCard({ recipe, showActions = false, onDelete }) {

  const navigate = useNavigate();

  async function handleAddFavorite(id){
    try{
      const data = await addFavorite(id);
      alert(data.message);
    } catch(error){
      alert(
        error.response?.data?.message ||
        "unable to add favorites"
      );
    }
  }

  return (
    <div className="recipe-card">
      <div className="recipe-card-content">
        <h2>{recipe.title}</h2>

        <p>{recipe.category}</p>

        <p>{recipe.cookingTime} minutes</p>

        <p>
          Created by: {recipe.createdBy?.name || "Unknown"}
        </p>

        <div className="recipe-card-actions">
          <button
            className="btn-view"
            onClick={() => navigate(`/recipes/${recipe._id}`)}
          >
            View Details
          </button>

          <button
            className="btn-favorite"
            onClick={() => handleAddFavorite(recipe._id)}
          >
            Add to Favorites
          </button>

          {showActions && (
            <>
              <button
                className="btn-edit"
                onClick={() => navigate(`/edit-recipe/${recipe._id}`)}
              >
                Edit
              </button>

              <button
                className="btn-delete"
                onClick={() => onDelete(recipe._id)}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;