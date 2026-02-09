import { useEffect, useState } from "react";

const Home = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      setLoaded(true);
    });
    return () => cancelAnimationFrame(timer); // cleanup
  }, []);

  return (
    <div style={styles.container}>
      <div
        style={{
          ...styles.card,
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <img src="/college-logo.png" alt="College Logo" style={styles.logo} />
        <h1 style={styles.title}>College Fee Management System</h1>
        <p style={styles.subtitle}>
          A secure platform to manage student fees, profiles, and administration
          using Token based authentication and role-based access control.
        </p>
        <div style={styles.features}>
          <div style={styles.feature}>🔐 Secure Authentication</div>
          <div style={styles.feature}>🎓 Student & Admin Dashboards</div>
          <div style={styles.feature}>💳 Fee Tracking & History</div>
          <div style={styles.feature}>📊 Centralized Management</div>
        </div>
      </div>
    </div>
  );
};

export default Home;


const styles = {
  container: {
    minHeight: "calc(100vh - 64px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #f0f4ff, #e6ecff)",
    padding: "24px",
  },

  /* Animated Card */
  card: {
    maxWidth: "720px",
    width: "100%",
    background: "#ffffff",
    padding: "42px",
    borderRadius: "16px",
    boxShadow: "0 12px 32px rgba(0,0,0,0.1)",
    textAlign: "center",

    /* Animation */
    animation: "fadeSlide 0.8s ease-out forwards",
    opacity: 0,
    transform: "translateY(20px)",
  },

  logo: {
    width: "110px",
    height: "110px",
    objectFit: "contain",
    marginBottom: "20px",
  },

  title: {
    fontSize: "34px",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "16px",
  },

  subtitle: {
    fontSize: "16px",
    color: "#475569",
    lineHeight: "1.7",
    marginBottom: "30px",
  },

  features: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },

  feature: {
    background: "#f8fafc",
    padding: "14px",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#334155",
    border: "1px solid #e2e8f0",
  },
};

