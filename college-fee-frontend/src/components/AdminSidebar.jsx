// src/components/AdminSidebar.jsx
import { NavLink, Outlet } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h2 style={styles.title}>Admin Dashboard</h2>
        <nav>
          <ul style={styles.menu}>
            <li>
              <NavLink
                to="/admin/students"
                style={({ isActive }) =>
                  isActive ? { ...styles.link, ...styles.activeLink } : styles.link
                }
              >
                Students
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/programs"
                style={({ isActive }) =>
                  isActive ? { ...styles.link, ...styles.activeLink } : styles.link
                }
              >
                Academic Programs
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/fees"
                style={({ isActive }) =>
                  isActive ? { ...styles.link, ...styles.activeLink } : styles.link
                }
              >
                Fees
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminSidebar;

const styles = {
  container: {
    display: "flex",
    minHeight: "80vh",
    gap: "24px",
    flexWrap: "wrap",
  },
  sidebar: {
    width: "220px",
    minWidth: "180px",
    padding: "16px",
    background: "#f5f5f5",
    borderRadius: "8px",
    boxShadow: "0 0 8px rgba(0,0,0,0.1)",
    flexShrink: 0,
  },
  title: {
    margin: 0,
    fontSize: "1.4rem",
    fontWeight: "600",
    marginBottom: "16px",
  },
  menu: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  link: {
    textDecoration: "none",
    color: "#333",
    display: "block",
    padding: "10px 12px",
    borderRadius: "6px",
    marginBottom: "8px",
    fontWeight: "500",
    transition: "background 0.2s, color 0.2s",
  },
  activeLink: {
    background: "#007BFF",
    color: "#fff",
  },
  main: {
    flex: 1,
    minWidth: "300px",
    padding: "16px",
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 0 8px rgba(0,0,0,0.05)",
  },
};
// import { Outlet } from "react-router-dom";

// const AdminSidebar = () => {
//   return (
//     <div style={{ display: "flex", minHeight: "100vh" }}>
      
//       {/* Sidebar */}
//       <aside style={{ width: "240px", padding: "20px", background: "#f4f4f4" }}>
//         <h2>Admin Dashboard</h2>
//         <p>Students</p>
//         <p>Academic Programs</p>
//         <p>Fees</p>
//       </aside>

//       {/* Main Content */}
//       <div style={{ flex: 1, padding: "24px" }}>
//         <Outlet />   {/* 🔥 THIS IS THE KEY FIX */}
//       </div>

//     </div>
//   );
// };

// export default AdminSidebar;

