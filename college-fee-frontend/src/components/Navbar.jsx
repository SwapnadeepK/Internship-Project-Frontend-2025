import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { showInfo } from "../utils/toast";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showInfo("Logged out successfully");
    navigate("/login"); // ✅ redirect after logout
  };

  return (
    <header style={styles.header}>
      <div style={styles.nav}>
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
        <h2 style={{ margin: 0, cursor: "pointer" }}>College Fee System</h2>
      </Link>

        <div>
          {!user ? (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              {" | "}
              <Link to="/register" style={styles.link}>Sign Up</Link>
            </>
          ) : (
            <>
              <span>{user.name}</span>{" "}
              <button onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

const styles = {
  header: { width: "100%", backgroundColor: "#1976d2" },
  nav: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "16px",
    display: "flex",
    justifyContent: "space-between",
    color: "#fff",
  },
  link: { color: "#fff", textDecoration: "none" },
};

export default Navbar;
