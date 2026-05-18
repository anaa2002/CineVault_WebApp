import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-logo">
          CineVault
        </Link>

        <div className="navbar-links">
          <NavLink to="/" className="navbar-link">
            Home
          </NavLink>

          <NavLink to="/search" className="navbar-link">
            Search
          </NavLink>

          <NavLink to="/my-list" className="navbar-link">
            My List
          </NavLink>

          <NavLink to="/profile" className="navbar-link">
            Profile
          </NavLink>
        </div>
      </div>

      <div className="navbar-right">
        <span className="navbar-user">{user?.username}</span>
        <button className="navbar-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
