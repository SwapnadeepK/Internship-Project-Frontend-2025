// import { Navigate } from "react-router-dom";
// import { isTokenExpired } from "../utils/jwtUtils";

// const ProtectedRoute = ({ children, adminOnly = false }) => {
//   const token = localStorage.getItem("token");
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!token || !user) {
//     return <Navigate to="/login" replace />;
//   }

//   if (isTokenExpired(token)) {
//     localStorage.clear();
//     return <Navigate to="/login" replace />;
//   }

//   if (adminOnly && user.isAdmin !== 1) {
//     return <Navigate to="/student" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;
import { Navigate, Outlet } from "react-router-dom";
import { isTokenExpired } from "../utils/jwtUtils";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ Not logged in
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Token expired
  if (isTokenExpired(token)) {
    localStorage.clear();
    return <Navigate to="/login" replace />;
  }

  // ❌ Admin only route
  if (adminOnly && (!user.isAdmin || user.isAdmin !== 1)) {
    // Non-admin trying to access admin
    return <Navigate to="/student/dashboard" replace />;
  }

  // ❌ Student trying to access admin-restricted area via nested routes
  if (!adminOnly && user.isAdmin === 1) {
    return <Navigate to="/admin" replace />;
  }

  // ✅ If children passed (single element), render it
  if (children) return children;

  // ✅ Otherwise render Outlet for nested routes
  return <Outlet />;
};

export default ProtectedRoute;
