const getStrength = (password) => {
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  return score;
};

const strengthText = ["Weak", "Fair", "Good", "Strong"];
const strengthColor = ["red", "orange", "goldenrod", "green"];

const PasswordStrength = ({ password }) => {
  if (!password) return null;

  const strength = getStrength(password);

  return (
    <div style={{ fontSize: "14px" }}>
      <div
        style={{
          height: "6px",
          background: "#eee",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(strength / 4) * 100}%`,
            height: "100%",
            background: strengthColor[strength - 1] || "red",
            transition: "width 0.3s",
          }}
        />
      </div>

      <p style={{ marginTop: "4px", color: strengthColor[strength - 1] }}>
        Strength: {strengthText[strength - 1] || "Weak"}
      </p>
    </div>
  );
};

export default PasswordStrength;
