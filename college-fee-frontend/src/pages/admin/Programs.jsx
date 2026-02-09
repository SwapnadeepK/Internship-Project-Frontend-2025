import { useEffect, useState } from "react";
import { adminAPI } from "../../api/adminApi";
import AddProgramModal from "./AddProgramModal";
import EditProgramModal from "./EditProgramModal"; // adjust path

const Programs = () => {
  const [programs, setPrograms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
const [selectedProgram, setSelectedProgram] = useState(null);


  useEffect(() => {
    fetchPrograms();
  }, []);

  const handleEditClick = (program) => {
  setSelectedProgram(program);
  setShowEditModal(true);
};

  const handleProgramUpdated = (updatedProgram) => {
  setPrograms((prev) =>
    prev.map((p) =>
      p.programId === updatedProgram.programId ? updatedProgram : p
    )
  );
  setShowEditModal(false);
};


  const fetchPrograms = async () => {
    try {
      const res = await adminAPI.getAllPrograms();
      setPrograms(res.data.data); // 👈 matches your API response
    } catch (err) {
      console.error("Error fetching programs", err);
    } finally {
      setLoading(false);
    }
  };

  const handleProgramAdded = (newProgram) => {
    setPrograms((prev) => [...prev, newProgram]);
    setShowModal(false);
  };

  if (loading) return <p>Loading programs...</p>;

  return (
  <div style={styles.container}>

    {/* Header */}
    <div style={styles.header}>
      <h2 style={styles.title}>Academic Programs</h2>

      <button
        style={styles.addBtn}
        onClick={() => setShowModal(true)}
      >
        + Add Program
      </button>
    </div>

    {/* Table Card */}
    <div style={styles.tableWrapper}>
      <table style={styles.table}>
        <thead>
  <tr>
    <th style={styles.th}>Degree ID</th>
    <th style={styles.th}>Department</th>
    <th style={styles.th}>Degree</th>
    <th style={styles.th}>Batch</th>
    <th style={styles.th}>Semesters</th>
    <th style={styles.th}>Base Fees</th>
    <th style={{ ...styles.th, ...styles.lastCol }}>
      Semester Fee
    </th>
    <th style={{ ...styles.th, ...styles.lastCol }}>Actions</th>
  </tr>
</thead>


        <tbody>
  {programs.length === 0 ? (
    <tr>
      <td colSpan="7" style={styles.empty}>
        No academic programs found
      </td>
    </tr>
  ) : (
    programs.map((p) => (
      <tr key={p.programId}>
        <td style={styles.td}>
          <span style={styles.badge}>{p.degreeId}</span>
        </td>
        <td style={styles.td}>{p.department_name}</td>
        <td style={styles.td}>{p.degree_name}</td>
        <td style={styles.td}>{p.batch_year}</td>
        <td style={styles.td}>{p.total_semesters}</td>
        <td style={styles.td}>
          ₹{Number(p.base_fees).toLocaleString()}
        </td>
        <td style={{ ...styles.td, ...styles.lastCol }}>
          <span style={styles.semFee}>
            ₹{Number(p.semester_fee).toLocaleString()}
          </span>
        </td>
        <td style={{ ...styles.td, ...styles.lastCol }}>
  <button
    style={styles.editBtn}
    onClick={() => handleEditClick(p)}
    title="Edit Program"
  >
    ✏️
  </button>
</td>

      </tr>
    ))
  )}
</tbody>

      </table>
    </div>
{showEditModal && selectedProgram && (
  <EditProgramModal
    program={selectedProgram}
    onClose={() => setShowEditModal(false)}
    onProgramUpdated={handleProgramUpdated}
  />
)}

    {/* Modal */}
    {showModal && (
      <AddProgramModal
        onClose={() => setShowModal(false)}
        onProgramAdded={handleProgramAdded}
      />
    )}
  </div>
  
);

};

export default Programs;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  title: {
    fontSize: "22px",
    fontWeight: "600",
  },

  addBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },

  tableWrapper: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    overflowX: "auto",
    border: "1px solid #e5e7eb",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    background: "#f8fafc",
    fontWeight: "600",
    padding: "12px",
    textAlign: "left",
    borderBottom: "2px solid #e5e7eb",
    borderRight: "1px solid #e5e7eb",
  },

  td: {
    padding: "12px",
    borderBottom: "1px solid #e5e7eb",
    borderRight: "1px solid #e5e7eb",
    fontSize: "14px",
  },

  lastCol: {
    borderRight: "none",
  },

  badge: {
    fontWeight: "600",
    color: "#2563eb",
  },

  semFee: {
    fontWeight: "600",
    color: "#059669",
  },

  empty: {
    textAlign: "center",
    padding: "30px",
    color: "#777",
  },
};

