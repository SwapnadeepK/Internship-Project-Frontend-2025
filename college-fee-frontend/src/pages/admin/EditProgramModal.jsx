import { useState } from "react";
import { adminAPI } from "../../api/adminApi";

const EditProgramModal = ({ program, onClose, onProgramUpdated }) => {
  const [formData, setFormData] = useState({
    department_name: program.department_name || "",
    degree_name: program.degree_name || "",
    batch_year: program.batch_year || "",
    total_semesters: program.total_semesters || 1,
    base_fees: program.base_fees || 0,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Optional: validate fields here before sending

    setLoading(true);
    try {
      const res = await adminAPI.updateProgram(program.degreeId, formData);

      if (res.data?.data) {
        onProgramUpdated(res.data.data);
        onClose();
      } else {
        alert("Unexpected response from server");
      }
    } catch (err) {
      console.error("Error updating program:", err);
      alert(err.response?.data?.message || "Failed to update program. Check the fields.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.backdrop}>
      <div style={styles.modal}>
        <h3>Edit Academic Program</h3>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="department_name"
            value={formData.department_name}
            onChange={handleChange}
            placeholder="Department Name"
            required
          />
          <input
            name="degree_name"
            value={formData.degree_name}
            onChange={handleChange}
            placeholder="Degree Name"
            required
          />
          <input
            name="batch_year"
            value={formData.batch_year}
            onChange={handleChange}
            placeholder="Batch Year"
            required
          />
          <input
            type="number"
            name="total_semesters"
            value={formData.total_semesters}
            onChange={handleChange}
            placeholder="Total Semesters"
            required
            min={1}
          />
          <input
            type="number"
            name="base_fees"
            value={formData.base_fees}
            onChange={handleChange}
            placeholder="Base Fees"
            required
            min={0}
          />

          <div style={styles.actions}>
            <button type="button" onClick={onClose} style={styles.cancel}>
              Cancel
            </button>
            <button type="submit" style={styles.save} disabled={loading}>
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProgramModal;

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
    borderRadius: "12px",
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
