// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import AdminDashboard from "./pages/AdminDashboard";
// import StudentDashboard from "./pages/StudentDashboard";
// import AddProfileDetails from "./pages/AddProfileDetails";
// import AuthRedirect from "./pages/AuthRedirect";
// import ProtectedRoute from "./components/ProtectedRoute";
// import { AuthProvider } from "./context/AuthProvider";

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         {/* Global Navbar */}
//         <Navbar />

//         {/* Page wrapper */}
//         <main style={styles.main}>
//           <Routes>
//             {/* 🌐 Public routes */}
//             <Route path="/" element={<Home />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />

//             {/* 🔁 Post-login role-based redirect */}
//             <Route
//               path="/redirect"
//               element={
//                 <ProtectedRoute>
//                   <AuthRedirect />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🛡️ Admin routes */}
//             <Route
//               path="/admin"
//               element={
//                 <ProtectedRoute adminOnly>
//                   <AdminDashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🎓 Student dashboard */}
//             <Route
//               path="/student"
//               element={
//                 <ProtectedRoute>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🧾 Mandatory profile completion */}
//             <Route
//               path="/student/add-profile"
//               element={
//                 <ProtectedRoute>
//                   <AddProfileDetails />
//                 </ProtectedRoute>
//               }
//             />
//           </Routes>
//         </main>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

// const styles = {
//   main: {
//     minHeight: "calc(100vh - 64px)", // Navbar-safe area
//     padding: "24px",
//   },
// };

// export default App;
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import StudentsList from "./pages/admin/StudentsList";
// import StudentDetails from "./pages/admin/StudentDetails";
// import Programs from "./pages/admin/Programs";
// import Fees from "./pages/admin/Fees";
// import StudentDashboard from "./pages/StudentDashboard";
// import AddProfileDetails from "./pages/AddProfileDetails";
// import AuthRedirect from "./pages/AuthRedirect";
// import ProtectedRoute from "./components/ProtectedRoute";
// import { AuthProvider } from "./context/AuthProvider";
// import AdminSidebar from "./components/AdminSidebar";
// import StudentAllDetails from "./pages/admin/StudentAllDetails";

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <main style={styles.main}>
//           <Routes>
//             {/* Public */}
//             <Route path="/" element={<Home />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />

//             {/* Post-login redirect */}
//             <Route
//               path="/redirect"
//               element={
//                 <ProtectedRoute>
//                   <AuthRedirect />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Admin routes with nested pages */}
// <Route
//   path="/admin/*"
//   element={
//     <ProtectedRoute adminOnly>
//       <AdminSidebar />
//     </ProtectedRoute>
//   }
// >
//   <Route index element={<div>Welcome Admin</div>} />
//   <Route path="students" element={<StudentsList />} />
//   <Route path="student/:usn" element={<StudentAllDetails />} />
//   <Route path="programs" element={<Programs />} />
//   <Route path="fees" element={<Fees />} />
// </Route>



//             {/* Student dashboard */}
//             <Route
//   path="/student"
//   element={
//     <ProtectedRoute>
//       <StudentDashboard />
//     </ProtectedRoute>
//   }
// />


//             {/* Mandatory profile completion */}
//             <Route
//               path="/student/add-profile"
//               element={
//                 <ProtectedRoute>
//                   <AddProfileDetails />
//                 </ProtectedRoute>
//               }
//             />
//           </Routes>
//         </main>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

// const styles = {
//   main: {
//     minHeight: "calc(100vh - 64px)",
//     padding: "24px",
//   },
// };

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/admin/AdminDashboard";
import StudentsList from "./pages/admin/StudentsList";
import StudentAllDetails from "./pages/admin/StudentAllDetails";
import Programs from "./pages/admin/Programs";
import Fees from "./pages/admin/Fees";
import StudentDashboard from "./pages/StudentDashboard";
import AddProfileDetails from "./pages/AddProfileDetails";
import AuthRedirect from "./pages/AuthRedirect";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthProvider";
import AdminSidebar from "./components/AdminSidebar";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main style={styles.main}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Post-login redirect */}
            <Route
              path="/redirect"
              element={
                <ProtectedRoute>
                  <AuthRedirect />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes with Sidebar */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute adminOnly>
                  <AdminSidebar />
                </ProtectedRoute>
              }
            >
              <Route index element={<div>Welcome Admin</div>} />
              <Route path="students" element={<StudentsList />} />
              <Route path="student/:usn" element={<StudentAllDetails />} />
              <Route path="programs" element={<Programs />} />
              <Route path="fees" element={<Fees />} />
            </Route>

            {/* Student Routes */}
            <Route
              path="/student"
              element={
                <ProtectedRoute>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/add-profile"
              element={
                <ProtectedRoute>
                  <AddProfileDetails />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

const styles = {
  main: {
    minHeight: "calc(100vh - 64px)",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
};

export default App;
