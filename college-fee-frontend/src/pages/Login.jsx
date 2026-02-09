import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { AuthContext } from "../context/AuthContext";
import { showSuccess, showError } from "../utils/toast";
import Spinner from "../components/Spinner";
import { loginSchema } from "../validation/authSchema";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const validation = loginSchema.safeParse({
      email: email.trim(),
      password: password.trim(),
    });

    if (!validation.success) {
      showError(validation.error.issues[0].message);
      return;
    }

    setLoading(true);

    try {
      const res = await loginUser({
        email: email.trim(),
        password: password.trim(),
      });

      login(res.data);
      showSuccess("Login successful");

      navigate(res.data.user.isAdmin ? "/admin" : "/student");
    } catch (error) {
      showError(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        disabled={loading}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        disabled={loading}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? <Spinner size={18} /> : "Login"}
      </button>
    </form>
  );
};

const styles = {
  form: {
    width: "320px",
    margin: "60px auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
};

export default Login;
