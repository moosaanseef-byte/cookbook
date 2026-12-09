import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {getRecipeById } from "../services/recipeServices";
import { getRecipeImage } from "../components/Recipecard";

function RecipeDetails(){
    const {id } = useParams();

    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState("");

    useEffect(()=>{
        async function fetchRecipes(){
            try{
                const data = await getRecipeById(id);
            setRecipe(data);
        } catch(error){
            setError(
                error.response?.data?.message ||
                "unable to load recipe"
            );
        }
        }
        fetchRecipes();
    },[id]);

    if(error){
        return <h2>{error}</h2>
    }
    if(!recipe){
        return <p>Loading recipe....</p>
    }

    const dishImage = getRecipeImage(recipe);

    return(
        <div>
            <h1>{recipe.title}</h1>
            {dishImage && (
                <figure className="recipe-detail-image">
                    <img src={dishImage} alt={recipe.title} />
                    {dishImage === "/masala-dosa.jpg" && (
                        <figcaption>
                            Photo by <a href="https://commons.wikimedia.org/wiki/File:Masala_Dosa_in_Banana_Leaf_with_Chutney.jpg" target="_blank" rel="noreferrer">ideowl</a>, licensed under{" "}
                            <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>.
                        </figcaption>
                    )}
                </figure>
            )}
            <p> category: {recipe.category}</p>
            <p>cooking Time: {recipe.cookingTime}</p>
            <p>Description:{recipe.description}</p>
            <h2>Ingredients</h2>
            <ul>
                {recipe.ingredients.map((ingredient, index)=>(
                    <li key={index}>{ingredient}</li>
                ))}
            </ul>
            <h2>Instructions</h2>
            <ol>
                {recipe.instructions.map((instruction,index)=>(
                    <li key={index}>{instruction}</li>
                ))}
            </ol>
            <p>Created By: {recipe.createdBy?.name || "unknown"}</p>
            <Link to = "/recipes">Back To Recipes</Link>
        </div>
    );
}
export default RecipeDetails;