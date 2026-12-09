import { useState } from "react";
import RecipeCard  from "../components/Recipecard";
import useRecipes from "../Hooks/useRecipe";

function Recipes(){
   const {
    recipes,
    loading,
    error } = useRecipes();
   

   // Search state
  const [search, setSearch] = useState("");

  // Category state
  const [category, setCategory] = useState("All");

    // search and category filtering
    const filteredRecipes = recipes.filter((recipe)=>{
        const matchesSearch = recipe.title
        .toLowerCase()
        .includes(search.toLowerCase());

        const matchesCategory = 
         category === "All" || recipe.category === category;
        return matchesSearch && matchesCategory;
    });

    // Loading state
  if (loading) {
    return <p>Loading recipes...</p>;
  }

  // Error state
  if (error) {
    return <p>{error}</p>;
  }

  

    return(
        <div className="recipes-page">
            <h1>Explore Recipes</h1>
            {/* search */}
            <div className="recipe-controls">
                <input
                 type="text"
                 placeholder="Search Recipes..."
                 value={search}
                 onChange={(e)=> setSearch(e.target.value)}
                 className="recipe-search"
                 />

                 {/* category filtering */}
                 <select
                   value={category}
                   onChange={(e)=> setCategory(e.target.value)}
                   className="recipe-category"
                   >
                    <option value="All">All Categories</option>
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                    <option value="Dessert">Dessert</option>
                    <option value="Snacks">Snacks</option>
                   </select>
            </div>

               {error && <p>{error}</p>}
               {/* display recipes */}
               {recipes.length === 0 && !error ?(
                <p>No recipes available yet! </p>
                ): filteredRecipes.length === 0 && !error ? (
                    <p>No matching recipes found!</p>
                ) : (
                    <div className="recipe-list">
                    {filteredRecipes.map((recipe) =>(
                    <RecipeCard
                    key={recipe._id}
                    recipe={recipe}
                    />
                    ))}
                    </div>
                )}
        </div>
    );
}

export default Recipes;