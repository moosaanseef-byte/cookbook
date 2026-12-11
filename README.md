🍳 Cookbook – Recipe Sharing Platform

A full-stack recipe-sharing web application that allows users to discover, create, manage, and share delicious recipes. Cookbook provides an interactive platform where users can explore different dishes, save their favorite recipes, share feedback, and manage their own recipes.

Built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js) with a focus on user-friendly design, secure authentication, and recipe management.

🌐 Live Demo

CookBook – Live Website

🚀 Features
👤 User Features
User registration and login.
Browse and explore available recipes.
View detailed recipe information.
Add new recipes.
Edit and manage personal recipes.
Add recipes to favorites.
View saved favorite recipes.
Manage personal dashboard.
Submit reviews and ratings.
Share website feedback.
🛠️ Admin Features
Dedicated admin dashboard.
Manage and monitor users.
Manage recipes.
Access website feedback.
Admin-only protected routes.
Monitor platform activities.
🍽️ Recipe Management
Create and publish recipes.
Update existing recipes.
View recipe details.
Explore different food categories.
Browse a collection of dessert recipes.
Seed initial dessert recipes using a backend service.
🔐 Authentication & Authorization
User authentication.
Protected routes for authenticated users.
Role-based access control.
Separate admin route protection.
Authentication state management using React Context API.
🧑‍💻 Tech Stack
Frontend
React.js
JavaScript (JSX)
Vite
CSS
React Context API
React Router
ESLint
Backend
Node.js
Express.js
MongoDB
Mongoose
JWT Authentication
Development Tools
Git & GitHub
npm
Vite
📱 Responsive Design
User-friendly interface.
Responsive navigation bar.
Mobile-friendly recipe browsing.
Organized recipe cards.
Responsive dashboards and pages.
Optimized layouts for different screen sizes.
📂 Project Structure
text
cookbook/
│
├── backend/
│   ├── middleware/
│   │   ├── adminMiddleware.js
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── Recipe.js
│   │   ├── Review.js
│   │   ├── User.js
│   │   └── WebsiteFeedback.js
│   │
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── feedbackRoutes.js
│   │   └── recipeRoutes.js
│   │
│   ├── services/
│   │   └── seedDessertRecipes.js
│   │
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │
    ├── src/
    │   ├── assets/
    │   │
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── Recipecard.jsx
    │   │
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   │
    │   ├── data/
    │   │   └── recipes.js
    │   │
    │   ├── Hooks/
    │   │   └── useRecipe.jsx
    │   │
    │   ├── pages/
    │   │   ├── AddRecipe.jsx
    │   │   ├── adminDashboard.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── editRecipe.jsx
    │   │   ├── Favorite.jsx
    │   │   ├── Feedback.jsx
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── MyRecipes.jsx
    │   │   ├── RecipeDetails.jsx
    │   │   ├── Recipes.jsx
    │   │   └── Register.jsx
    │   │
    │   ├── routes/
    │   │   ├── AdminRoute.jsx
    │   │   └── protectedRoutes.jsx
    │   │
    │   ├── services/
    │   │   ├── adminService.js
    │   │   ├── api.js
    │   │   ├── authServices.js
    │   │   ├── feedbackService.js
    │   │   └── recipeServices.js
    │   │
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    │
    ├── package.json
    ├── vite.config.js
    └── index.html

⚙️ Installation & Setup

Follow these steps to run the project locally.

1. Clone the Repository
bash
git clone <your-repository-link>
cd cookbook

2. Backend Setup

Navigate to the backend directory:

bash
cd backend
npm install

3. Environment Variables

Create a .env file inside the backend folder and add the following variables:

env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/cookbook
JWT_SECRET=your_jwt_secret_here


Note:

Replace the MongoDB URI with your database connection string if necessary.
Use a strong and secure JWT secret.
Never upload your .env file to GitHub.
4. Start the Backend Server
bash
npm start

5. Frontend Setup

Open another terminal and navigate to the frontend directory:

bash
cd frontend
npm install

6. Start the Frontend
bash
npm run dev


The application will run on the local development URL provided by Vite.

Usually: http://localhost:5173

🌟 Future Improvements
Advanced recipe search and filtering.
Recipe categories and sorting.
Pagination for recipe listings.
Image upload functionality.
Enhanced recipe recommendations.
Social sharing functionality.
Improved user profile management.
Additional admin analytics.
👨‍💻 Author

Moosa Anse

📌 Conclusion

Cookbook is a full-stack recipe-sharing platform designed to make discovering, creating, and managing recipes simple and enjoyable. It provides users with a convenient way to explore food ideas, share their own recipes, save favorites, and interact with the cooking community.

This project demonstrates practical implementation of full-stack web development concepts, including REST APIs, database management, authentication, authorization, and responsive frontend development.

⭐ If you like this project, don't forget to give it a star!
