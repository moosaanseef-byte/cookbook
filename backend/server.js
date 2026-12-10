const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const recipeRoutes = require("./routes/recipeRoutes");
const adminRoutes = require("./routes/adminRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();


// const allowedOrigins = [
//     "http://localhost:5173",
//     "http://localhost:5174",
//     process.env.CLIENT_URL
// ].filter(Boolean);

// app.use(cors({
//     origin: allowedOrigins,
//     credentials: true
// }));

app.use(cors({
  origin: "*", 
}));

app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((error) => console.log(error));

app.use("/api/auth", authRoutes);
app.use("/api/recipe", recipeRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/feedback", feedbackRoutes);
app.get("/", (req, res) => {
  res.send("CookBook API Running");
});

app.get("/api/auth/me", authMiddleware, (req, res) => {
  res.json({
    message: "Authenticated successfully",
    user: req.user
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});