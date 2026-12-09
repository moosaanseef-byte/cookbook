const express = require("express");

const Recipe = require("../models/Recipe");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// GET ALL RECIPES
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find()
      .populate("createdBy", "name");

    res.json(recipes);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch recipes"
    });
  }
});

//get loggrd in user recipe
router.get("/my/recipes", authMiddleware, async (req, res) => {
  try {
    const recipes = await Recipe.find({
      createdBy: req.user.id
    }).populate("createdBy", "name");

    res.status(200).json(recipes);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch your recipes"
    });
  }
});

// GET FAVOURITE RECIPES

router.get("/favorites", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate({
        path: "favorites",
        populate: {
          path: "createdBy",
          select: "name"
        }
      });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(user.favorites);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch favourites"
    });
  }
});

// ADD RECIPE TO FAVOURITES

router.post("/favorites/:id", authMiddleware, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    await User.findByIdAndUpdate(
      req.user.id,
      {
        $addToSet: {
          favorites: recipe._id
        }
      }
    );

    res.status(200).json({
      message: "Recipe added to favourites"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to add favourite"
    });
  }
});

// REMOVE RECIPE FROM FAVOURITES

router.delete("/favorites/:id", authMiddleware, async (req, res) => {
  try {
    await User.findByIdAndUpdate(
      req.user.id,
      {
        $pull: {
          favorites: req.params.id
        }
      }
    );

    res.status(200).json({
      message: "Recipe removed from favourites"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to remove favourite"
    });
  }
});

// GET SINGLE RECIPE
router.get("/:id", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate("createdBy", "name");

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    res.json(recipe);

  } catch (error) {
    res.status(400).json({
      message: "Invalid recipe ID"
    });
  }
});


// CREATE RECIPE
router.post("/", authMiddleware, async (req, res) => {
  try {
    const recipe = await Recipe.create({
      ...req.body,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Recipe created successfully",
      recipe
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to create recipe"
    });
  }
});


// UPDATE RECIPE
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    if (recipe.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You cannot edit this recipe"
      });
    }

    const allowedFields = [
      "title",
      "description",
      "category",
      "cookingTime",
      "servings",
      "ingredients",
      "instructions",
      
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        recipe[field] = req.body[field];
      }
    });

    await recipe.save();

    res.json({
      message: "Recipe updated successfully",
      recipe
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to update recipe"
    });
  }
});


// DELETE RECIPE
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    if (recipe.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You cannot delete this recipe"
      });
    }

    await recipe.deleteOne();

    res.json({
      message: "Recipe deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to delete recipe"
    });
  }
});

module.exports = router;