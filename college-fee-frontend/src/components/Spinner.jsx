const Spinner = ({ size = 20 }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        border: "3px solid #ddd",
        borderTop: "3px solid #1976d2",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
      }}
    />
  );
};

export default Spinner;
