import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getStudentProfile } from "../api/studentApi";
import { getUserFromToken } from "../utils/auth"; // role + userId

const AuthRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const redirectUser = async () => {
      const user = getUserFromToken();

      if (!user) {
        navigate("/login");
        return;
      }

      // ✅ Admin → skip profile logic
      if (user.isAdmin) {
        navigate("/admin/dashboard");
        return;
      }

      // ✅ Student → check profile
      try {
        await getStudentProfile();
        navigate("/student/dashboard");
      } catch (error) {
        if (error.response?.status === 404) {
          navigate("/student/add-profile");
        } else {
          console.error("Profile check failed", error);
        }
      }
    };

    redirectUser();
  }, [navigate]);

  return null; // or spinner
};

export default AuthRedirect;
