const express = require("express");
const mongoose = require("mongoose");

const User = require("../models/User");
const Recipe = require("../models/Recipe");
const Review = require("../models/Review");
const WebsiteFeedback = require("../models/WebsiteFeedback");
const dessertRecipes = require("../services/seedDessertRecipes");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// Every admin route requires authentication and admin role
router.use(authMiddleware, adminMiddleware);

// SEED SAMPLE DESSERT RECIPES
router.post("/seed-desserts", async (req, res) => {
  try {
    const added = [];
    const skipped = [];

    for (const recipeData of dessertRecipes) {
      const existing = await Recipe.exists({
        title: recipeData.title,
        category: recipeData.category
      });

      if (existing) {
        skipped.push(recipeData.title);
        continue;
      }

      const recipe = await Recipe.create({
        ...recipeData,
        createdBy: req.user.id
      });
      added.push(recipe.title);
    }

    res.status(201).json({
      message: added.length
        ? `Added ${added.length} sample dessert recipes.`
        : "All sample dessert recipes are already in the recipe list.",
      added: added.length,
      skipped
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to add sample dessert recipes"
    });
  }
});


// GET ALL USERS
router.get("/users", async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch users"
    });
  }
});


// DELETE USER
router.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID"
      });
    }

    // Admin cannot delete their own account
    if (id === req.user.id) {
      return res.status(400).json({
        message: "You cannot delete your own admin account"
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Do not allow deleting another admin
    if (user.role === "admin") {
      return res.status(403).json({
        message: "Cannot delete an admin account"
      });
    }

    // Find recipes created by this user
    const recipes = await Recipe.find({
      createdBy: user._id
    }).select("_id");

    const recipeIds = recipes.map(recipe => recipe._id);

    // Delete the user's recipes
    await Recipe.deleteMany({
      createdBy: user._id
    });
    await Review.deleteMany({
      $or: [
        { user: user._id },
        { recipe: { $in: recipeIds } }
      ]
    });

    // Remove those recipes from other users' favorites
    if (recipeIds.length > 0) {
      await User.updateMany(
        { favorites: { $in: recipeIds } },
        {
          $pull: {
            favorites: { $in: recipeIds }
          }
        }
      );
    }

    // Delete the user
    await User.findByIdAndDelete(id);

    res.status(200).json({
      message: "User and their recipes deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to delete user"
    });
  }
});


// GET ALL RECIPES
router.get("/recipes", async (req, res) => {
  try {
    const recipes = await Recipe.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch recipes"
    });
  }
});

// GET WEBSITE FEEDBACK
router.get("/feedback", async (req, res) => {
  try {
    const feedback = await WebsiteFeedback.find()
      .sort({ createdAt: -1 })
      .limit(100);

    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch website feedback"
    });
  }
});


// DELETE ANY RECIPE
router.delete("/recipes/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid recipe ID"
      });
    }

    const recipe = await Recipe.findById(id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    await Recipe.findByIdAndDelete(id);
    await Review.deleteMany({ recipe: recipe._id });

    // Remove the recipe from all users' favorites
    await User.updateMany(
      { favorites: recipe._id },
      {
        $pull: {
          favorites: recipe._id
        }
      }
    );

    res.status(200).json({
      message: "Recipe deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to delete recipe"
    });
  }
});

module.exports = router;