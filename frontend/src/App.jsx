import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import NavBar from "./components/Navbar";
const Home = lazy(() =>  import("./pages/Home"));
const Feedback = lazy(() => import("./pages/Feedback"));
const Recipes = lazy(() => import("./pages/Recipes"));
const RecipeDetails = lazy(() => import("./pages/RecipeDetails"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const AddRecipe = lazy(() => import("./pages/AddRecipe"));
const EditRecipe =  lazy(() => import("./pages/EditRecipe"));
const MyRecipes = lazy(() => import("./pages/MyRecipes"));
const Favorites = lazy(() => import("./pages/Favorite"));

const AdminDashboard = lazy(() => import("./pages/adminDashboard"));

import ProtectedRoute from "./routes/protectedRoutes";
import AdminRoute from "./routes/AdminRoute";

function App(){
  return(
    <div className="app-shell">
      <NavBar/>
      <main className="main-content">
      <Suspense fallback={<h2>Loading pages...</h2>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/:id" element={<RecipeDetails/>}/>

        <Route path="/my-recipes"
        element={
          <ProtectedRoute>
            <MyRecipes />
          </ProtectedRoute>
        }
      />

        <Route path="/add-recipe" element=
        {<ProtectedRoute><AddRecipe/></ProtectedRoute>}/>
        <Route path="/edit-recipe/:id" element=
       {<ProtectedRoute><EditRecipe/></ProtectedRoute>}/> 

       <Route path="/favorites" element={
       <ProtectedRoute><Favorites /></ProtectedRoute>
       }/>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard/></ProtectedRoute>
        }/>
     
       <Route path="/admin" element={
          <AdminRoute><AdminDashboard /></AdminRoute>
        }/>
      </Routes>
      </Suspense>
      </main>
    </div>
  );
}
export default App;