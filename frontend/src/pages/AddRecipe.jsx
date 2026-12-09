import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createRecipe } from "../services/recipeServices";

function AddRecipe() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Breakfast",
    cookingTime: "",
    servings: "",
    ingredients: "",
    instructions: ""
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const recipeData = {
        ...formData,
        cookingTime: Number(formData.cookingTime),
        servings: Number(formData.servings),
        ingredients: formData.ingredients
          .split(",")
          .map(item => item.trim())
          .filter(Boolean),
        instructions: formData.instructions
          .split("\n")
          .map(item => item.trim())
          .filter(Boolean)
      };

      await createRecipe(recipeData);

      alert("Recipe added successfully!");

      navigate("/recipes");

    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to add recipe"
      );
    }
  }

  return (
    <div>
      <h1>Add New Recipe</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Recipe Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <br /><br />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
          <option>Dessert</option>
          <option>Snacks</option>
        </select>

        <br /><br />

        <input
          type="number"
          name="cookingTime"
          placeholder="Cooking Time"
          value={formData.cookingTime}
          onChange={handleChange}
          min="1"
          required
        />

        <br /><br />

        <input
          type="number"
          name="servings"
          placeholder="Servings"
          value={formData.servings}
          onChange={handleChange}
          min="1"
          required
        />

        <br /><br />

        <textarea
          name="ingredients"
          placeholder="Ingredients separated by commas"
          value={formData.ingredients}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="instructions"
          placeholder="Enter each instruction on a new line"
          value={formData.instructions}
          onChange={handleChange}
          required
        />

        <br /><br />

       

        <button className="btn-publish" type="submit">Publish Recipe</button>
      </form>

      {error && <p>{error}</p>}
    </div>
  );
}

export default AddRecipe;