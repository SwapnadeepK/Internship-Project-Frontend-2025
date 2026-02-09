import { useState } from "react";
import { adminAPI } from "../../api/adminApi";

const AddProgramModal = ({ onClose, onProgramAdded }) => {
  const [form, setForm] = useState({
  degreeId: "",
  department_name: "",
  degree_name: "",
  batch_year: "",
  base_fees: "",
  total_semesters: "",
});


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await adminAPI.createProgram(form);
    onProgramAdded({ ...form });

    } catch (err) {
      console.error("Error creating program:", err.response?.data || err);
      alert(err.response?.data?.message || "Failed to create program");
    }
  };

  
  return (
  <div style={styles.backdrop}>
    <div style={styles.modal}>
      <h3 style={styles.title}>Add Academic Program</h3>

      <form onSubmit={handleSubmit} style={styles.form}>

        <input
          name="degreeId"
          placeholder="Degree ID (e.g. BECS)"
          onChange={handleChange}
          required
        />

        <input
          name="department_name"
          placeholder="Department Name (e.g. Computer Science)"
          onChange={handleChange}
          required
        />

        <input
          name="degree_name"
          placeholder="Degree Name (e.g. B.E)"
          onChange={handleChange}
          required
        />

        <input
          name="batch_year"
          placeholder="Batch Year (e.g. 2024-2026)"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="base_fees"
          placeholder="Total Course Fees (₹)"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="total_semesters"
          placeholder="Total Semesters"
          onChange={handleChange}
          required
        />

        {/* Semester fee is calculated automatically in backend */}
        <p style={styles.hint}>
          Semester fee will be calculated automatically.
        </p>

        <div style={styles.actions}>
          <button type="button" onClick={onClose} style={styles.cancel}>
            Cancel
          </button>
          <button type="submit" style={styles.save}>
            Save Program
          </button>
        </div>
              </form>
    </div>
  </div>
);

};

export default AddProgramModal;


/* ---------------- STYLES ---------------- */

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    background: "#fff",
    padding: "24px",
    borderRadius: "10px",
    width: "420px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "10px",
  },
  cancel: {
    background: "#e5e7eb",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  save: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
