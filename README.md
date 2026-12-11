# 🍽️ CookBook

A full-stack recipe-sharing and management web application that allows users to discover, explore, create, and manage delicious recipes. CookBook provides a platform for food lovers to share their cooking ideas, save favourite recipes, rate dishes, and explore different cuisines with detailed ingredients and cooking instructions.

Built using the MERN stack, CookBook focuses on a user-friendly experience, responsive design, secure authentication, and interactive recipe management.

##  Live Demo

Explore the live application:

**CookBook:** https://cookbook-silk-sigma.vercel.app/

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

##  Features

###  User
- User registration and login.
- Browse and explore available recipes.
- View detailed recipe information.
- Add and publish new recipes.
- Edit and manage personal recipes.
- Save recipes to favourites.
- Write reviews and provide ratings.
- Access a personalized user dashboard.
- Submit website feedback.

###  Admin
- Dedicated admin dashboard.
- Manage recipes and platform content.
- Monitor website activities.
- Manage administrative operations.
- Review website feedback.

###  Recipe Management
- Create and publish recipes.
- Upload recipe images.
- View ingredients and cooking instructions.
- Edit existing recipes.
- Explore different food categories.
- Seeded dessert recipes.

###  Reviews & Feedback
- Submit recipe reviews.
- Rate recipes.
- Share feedback about the website.
- Improve the platform through user suggestions.

##  Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Multer

### Database
- MongoDB Atlas

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## 📱 Responsiveness
- Fully responsive user interface.
- Mobile-friendly layouts.
- Responsive navigation.
- Optimized recipe cards.
- Adaptable dashboard layouts for different screen sizes.

##  Authentication & Security
- JWT-based authentication.
- Secure user registration and login.
- Password hashing.
- Protected routes.
- Role-based admin access.
- Token-based API authorization.

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Abzal-Shihan/CookBook.git
```

### 2. Navigate to the Project

```bash
cd CookBook
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm start
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The application will run on your local Vite development server.

##  Environment Variables

### Backend (.env)

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT authentication |

### Frontend (.env)

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API base URL |

**Important:** Never upload environment files containing credentials or secret keys to GitHub.

##  Deployment

CookBook is deployed using cloud hosting services.

- **Vercel:** Hosts the React frontend.
- **Render:** Hosts the Node.js and Express backend.
- **MongoDB Atlas:** Stores application data.

For production deployment, configure the following environment variables:

Frontend (Vercel):

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

Backend (Render):

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Configure CORS to allow requests from the deployed frontend.

##  Project Structure

```text
CookBook/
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
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── context/
    │   ├── data/
    │   ├── Hooks/
    │   ├── pages/
    │   ├── routes/
    │   ├── services/
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    │
    ├── package.json
    ├── vercel.json
    └── vite.config.js
```

##  Future Improvements
- Advanced recipe search and filtering.
- Recipe categories and sorting.
- Pagination for recipe listings.
- Meal planning and personalized recommendations.
- Social recipe sharing.
- Enhanced user profiles.
- Improved admin analytics.
- Notification system.

##  Author

**MOOSA ANSE**

##  Conclusion

CookBook is a full-stack web application developed to make discovering, sharing, and managing recipes easier and more enjoyable. By combining modern web technologies with secure authentication, interactive features, and cloud deployment, CookBook provides a convenient digital platform for food enthusiasts and cooking lovers.
