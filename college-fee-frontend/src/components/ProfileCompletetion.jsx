const ProfileCompletion = ({ completed, total }) => {
  const percent = Math.round((completed / total) * 100);

  return (
    <div>
      <p>Profile Completion: {percent}%</p>
      <div style={{ height: 8, background: "#eee", borderRadius: 4 }}>
        <div
          style={{
            width: `${percent}%`,
            height: "100%",
            background: percent === 100 ? "green" : "orange",
          }}
        />
      </div>
    </div>
  );
};

export default ProfileCompletion;
