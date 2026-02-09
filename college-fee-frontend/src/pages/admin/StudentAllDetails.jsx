import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { adminAPI } from "../../api/adminApi";

const StudentAllDetails = () => {
  const { usn } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await adminAPI.getStudentByUSN(usn);
        setStudent(res.data.student);
      } catch (err) {
        console.error(err);
        setError("Unauthorized or student not found");
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [usn]);

  if (loading) return <p>Loading student details...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!student) return <p>No student found</p>;

  const Info = ({ label, value }) => (
    <div style={styles.infoRow}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
    </div>
  );

  return (
    <div>
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/admin/students")}
        style={styles.backButton}
      >
        ← Back to Students
      </button>

      <div style={styles.container}>
        <h2 style={styles.title}>Student Profile</h2>

        {/* Student Card */}
        <div style={styles.card}>
          <div style={styles.photoSection}>
            <img
              src={student.photo_url}
              alt="Student"
              style={styles.photo}
            />
          </div>

          <div style={styles.infoSection}>
            <Info label="USN" value={student.usn} />
            <Info label="Name" value={`${student.first_name} ${student.last_name}`} />
            <Info label="Email" value={student.email} />
            <Info label="Degree" value={student.degreeId} />
            <Info label="Phone" value={student.phone} />
            <Info label="Address" value={student.address} />
          </div>
        </div>

        {/* Guardian Card */}
        <div style={styles.card}>
          <h3 style={styles.subTitle}>Guardian Details</h3>

          <div style={styles.infoSection}>
            <Info
              label="Name"
              value={`${student.guardian_first_name} ${student.guardian_last_name}`}
            />
            <Info label="Phone" value={student.guardian_phone} />
            <Info label="Address" value={student.guardian_address} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentAllDetails;


const styles = {
  container: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  title: {
    marginBottom: "20px",
  },
  subTitle: {
    marginBottom: "16px",
  },
  card: {
    display: "flex",
    gap: "24px",
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    marginBottom: "24px",
  },
  photoSection: {
    flex: "0 0 180px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  photo: {
    width: "160px",
    height: "160px",
    objectFit: "cover",
    borderRadius: "10px",
    border: "1px solid #ddd",
  },
  infoSection: {
    flex: 1,
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    rowGap: "12px",
    columnGap: "20px",
  },
  infoRow: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontSize: "13px",
    color: "#777",
    fontWeight: "600",
  },
  value: {
    fontSize: "15px",
    color: "#222",
  },
  backButton: {
  marginBottom: "20px",
  padding: "8px 14px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "14px",
},
};
