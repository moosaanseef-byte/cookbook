import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getRecipeById,
  updateRecipe
} from "../services/recipeServices";

function EditRecipe() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRecipe() {
      try {
        const data = await getRecipeById(id);

        setFormData({
          ...data,
          ingredients: data.ingredients.join(", "),
          instructions: data.instructions.join("\n")
        });

      } catch (error) {
        setError("Unable to load recipe");
      }
    }

    loadRecipe();
  }, [id]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const updatedData = {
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

      delete updatedData._id;
      delete updatedData.createdBy;
      delete updatedData.createdAt;
      delete updatedData.updatedAt;
      delete updatedData.__v;

      await updateRecipe(id, updatedData);

      alert("Recipe updated!");

      navigate(`/recipes/${id}`);

    } catch (error) {
      setError(
        error.response?.data?.message || "Update failed"
      );
    }
  }

  if (!formData) {
    return <p>{error || "Loading recipe..."}</p>;
  }

  return (
    <div>
      <h1>Edit Recipe</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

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

        <input
          type="number"
          name="cookingTime"
          value={formData.cookingTime}
          onChange={handleChange}
          min="1"
          required
        />

        <input
          type="number"
          name="servings"
          value={formData.servings}
          onChange={handleChange}
          min="1"
          required
        />

        <textarea
          name="ingredients"
          value={formData.ingredients}
          onChange={handleChange}
          required
        />

        <textarea
          name="instructions"
          value={formData.instructions}
          onChange={handleChange}
          required
        />

       
        <button className="btn-update" type="submit">Update Recipe</button>
      </form>

      {error && <p>{error}</p>}
    </div>
  );
}

export default EditRecipe;