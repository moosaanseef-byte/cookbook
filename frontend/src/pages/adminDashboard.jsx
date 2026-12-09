import { useEffect, useState } from "react";

import {
  getAdminUsers,
  getAdminRecipes,
  deleteAdminUser,
  deleteAdminRecipe
} from "../services/adminService";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [recipes, setRecipes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchAdminData() {
    try {
      setLoading(true);
      setError("");

      const [usersData, recipesData] = await Promise.all([
        getAdminUsers(),
        getAdminRecipes()
      ]);

      setUsers(usersData);
      setRecipes(recipesData);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load admin data"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAdminData();
  }, []);

  // Delete user
  async function handleDeleteUser(id) {
    const confirmed = window.confirm(
      "Delete this user and all recipes created by them?"
    );

    if (!confirmed) return;

    try {
      const result = await deleteAdminUser(id);

      alert(result.message);

      setUsers(previousUsers =>
        previousUsers.filter(user => user._id !== id)
      );

      // Remove recipes belonging to this user from the page
      setRecipes(previousRecipes =>
        previousRecipes.filter(
          recipe => String(recipe.createdBy?._id) !== String(id)
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete user"
      );
    }
  }

  // Delete recipe
  async function handleDeleteRecipe(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmed) return;

    try {
      const result = await deleteAdminRecipe(id);

      alert(result.message);

      setRecipes(previousRecipes =>
        previousRecipes.filter(recipe => recipe._id !== id)
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete recipe"
      );
    }
  }

  if (loading) {
    return <h2>Loading admin dashboard...</h2>;
  }

  if (error) {
    return (
      <div className="admin-dashboard">
        <h1>Admin Dashboard</h1>
        <p>{error}</p>
        <button className="btn-refresh" onClick={fetchAdminData}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <p>
        Total Users: {users.length}
      </p>

      <p>
        Total Recipes: {recipes.length}
      </p>

      {/* USERS SECTION */}
      <section>
        <h2>Manage Users</h2>

        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>

                    <td>
                      {user.role === "admin" ? (
                        <span>Admin account</span>
                      ) : (
                        <button
                          className="btn-delete"
                          onClick={() =>
                            handleDeleteUser(user._id)
                          }
                        >
                          Delete User
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* RECIPES SECTION */}
      <section>
        <h2>Manage Recipes</h2>

        {recipes.length === 0 ? (
          <p>No recipes found.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Recipe Name</th>
                  <th>Category</th>
                  <th>Created By</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {recipes.map(recipe => (
                  <tr key={recipe._id}>
                    <td>{recipe.title}</td>
                    <td>{recipe.category}</td>
                    <td>
                      {recipe.createdBy?.name || "Unknown"}
                    </td>

                    <td>
                      <button
                        className="btn-delete"
                        onClick={() =>
                          handleDeleteRecipe(recipe._id)
                        }
                      >
                        Delete Recipe
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <button className="btn-refresh" onClick={fetchAdminData}>
        Refresh
      </button>
    </div>
  );
}

export default AdminDashboard;