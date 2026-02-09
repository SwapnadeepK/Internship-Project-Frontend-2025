import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import { showSuccess, showError } from "../utils/toast";
import Spinner from "../components/Spinner";
import { registerSchema } from "../validation/authSchema";
import PasswordStrength from "../components/PasswordStrength";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const cleanedForm = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password, // ❗ do NOT trim passwords
    };

    const validation = registerSchema.safeParse(cleanedForm);
    if (!validation.success) {
      showError(validation.error.issues[0].message);
      return;
    }

    setLoading(true);

    try {
      await registerUser(cleanedForm);
      showSuccess("Registration successful! Redirecting to login...");

      setForm({ name: "", email: "", password: "" });

      // ✅ Auto redirect after short delay
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      showError(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={styles.form}>
      <h2>Register</h2>

      <input
        placeholder="Name"
        value={form.name}
        disabled={loading}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        disabled={loading}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        disabled={loading}
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      {/* ✅ Password strength meter */}
      <PasswordStrength password={form.password} />

      <button type="submit" disabled={loading}>
        {loading ? <Spinner size={18} /> : "Register"}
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

export default Register;
