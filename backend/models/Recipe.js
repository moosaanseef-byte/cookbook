const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required: true,
            trim: true
        },
        description:{
            type: String,
            required: true
        },
        category:{
            type: String,
            enum:["Breakfast", "Lunch", "Dinner", "Dessert", "Snacks"],
            required: true
        },
            cookingTime:{
                type:Number,
                required: true,
                min:1
            },
            servings:{
                type:Number,
                required: true,
                min:1
            },
            ingredients:{
                type: [String],
                required: true
            },
            instructions:{
                type:[String],
                required: true
            },
            createdBy:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"User",
                required: true
            }
        },
        {
            timestamps: true
        }
    );
module.exports= mongoose.model("Recipe",recipeSchema);
    
