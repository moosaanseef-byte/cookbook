import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

function Navbar() {

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate("/login");
  }

  return (
    <nav>
      <h2>CookBook 🍳</h2>

      <button
        type="button"
        className={`nav-menu-toggle${menuOpen ? " open" : ""}`}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`nav-links${menuOpen ? " open" : ""}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/recipes" onClick={() => setMenuOpen(false)}>Recipes</NavLink>
        <NavLink to="/feedback" onClick={() => setMenuOpen(false)}>Feedback</NavLink>

        {isAuthenticated && (
          <>
            <NavLink to="/my-recipes" onClick={() => setMenuOpen(false)}>My Recipes</NavLink>
            <NavLink to="/add-recipe" onClick={() => setMenuOpen(false)}>Add Recipe</NavLink>
            <NavLink to="/favorites" onClick={() => setMenuOpen(false)}>Favorites</NavLink>
          </>
        )}

        {isAuthenticated ? (
          <>
            {user?.role === "admin" ? (
              <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin Dashboard</Link>
            ) : (
              <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
            )}

            <span>Hello, {user?.name}</span>

            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;