// src/pages/admin/Fees.jsx
import { useEffect, useState } from "react";
import { feesAPI } from "../../api/feesApi";

const Fees = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [releaseModalOpen, setReleaseModalOpen] = useState(false);
  const [releaseData, setReleaseData] = useState({
    studentId: "",
    semester: "",
    amount: "",
  });

  // Fetch all fees on mount
  const fetchFees = async () => {
    setLoading(true);
    try {
      const data = await feesAPI.getAllFees(); // ✅ Fetch all fees properly
      setFees(data.data || []); // adjust according to backend response structure
    } catch (err) {
      console.error("Error fetching fees:", err);
      alert(err.message || "Failed to fetch fees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  // Handle marking a fee as paid
  const handleMarkPaid = async (feeId) => {
    try {
      await feesAPI.markFeePaid(feeId);
      alert("Fee marked as paid!");
      fetchFees(); // refresh table
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to mark fee paid");
    }
  };

  // Handle releasing semester fee
  const handleReleaseFee = async (e) => {
    e.preventDefault();
    try {
      await feesAPI.releaseSemesterFee(releaseData);
      alert("Semester fee released!");
      setReleaseModalOpen(false);
      setReleaseData({ studentId: "", semester: "", amount: "" });
      fetchFees();
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to release semester fee");
    }
  };

  return (
  <div>
    <h2 style={{ marginBottom: "16px", color: "#1e293b" }}>Fees Management</h2>

    <button
      onClick={() => setReleaseModalOpen(true)}
      style={styles.releaseBtn}
    >
      Release Semester Fee
    </button>

    {loading ? (
      <p style={{ marginTop: "16px", color: "#64748b" }}>Loading fees...</p>
    ) : (
      <table style={styles.table}>
        <thead>
          <tr>
            <th>USN</th>
            <th>Semester</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Fees Paid</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
  {fees.map((fee, idx) => (
    <tr
      key={`${fee.usn}-${fee.semester}`}
      style={{
        background: idx % 2 === 0 ? "#f8fafc" : "#ffffff", // striped rows
        transition: "background 0.3s",
      }}
      className="fee-row"
    >
      <td style={styles.td}>{fee.usn}</td>
      <td style={styles.td}>{fee.semester}</td>
      <td style={styles.td}>₹{fee.amount?.toLocaleString()}</td>
      <td style={styles.td}>{fee.status}</td>
      <td style={styles.td}>{fee.paid_at ? "Paid" : "Pending"}</td>
      <td style={styles.td}>
        {!fee.paid_at && (
          <button
            onClick={() => handleMarkPaid(fee.feeId)}
            style={styles.payBtn}
          >
            Mark Paid
          </button>
        )}
      </td>
    </tr>
  ))}
</tbody>

      </table>
    )}

    {/* Release Semester Fee Modal */}
    {releaseModalOpen && (
      <div style={styles.backdrop}>
        <div style={styles.modal}>
          <h3 style={{ marginBottom: "16px" }}>Release Semester Fee</h3>
          <form onSubmit={handleReleaseFee} style={styles.form}>
            <input
              type="text"
              placeholder="Student ID"
              value={releaseData.studentId}
              onChange={(e) =>
                setReleaseData({ ...releaseData, studentId: e.target.value })
              }
              required
              style={styles.input}
            />
            <input
              type="number"
              placeholder="Semester"
              value={releaseData.semester}
              onChange={(e) =>
                setReleaseData({ ...releaseData, semester: e.target.value })
              }
              required
              min={1}
              style={styles.input}
            />
            <input
              type="number"
              placeholder="Amount"
              value={releaseData.amount}
              onChange={(e) =>
                setReleaseData({ ...releaseData, amount: e.target.value })
              }
              required
              min={0}
              style={styles.input}
            />
            <div style={styles.actions}>
              <button
                type="button"
                onClick={() => setReleaseModalOpen(false)}
                style={styles.cancel}
              >
                Cancel
              </button>
              <button type="submit" style={styles.save}>
                Release
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
  </div>
);
};

export default Fees;

// ====== styles (unchanged) ======
const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    borderRadius: "8px",
    overflow: "hidden",
  },
  td: {
    padding: "10px 12px",
    borderBottom: "1px solid #e2e8f0",
    textAlign: "center",
    fontSize: "14px",
    color: "#334155",
  },
  releaseBtn: {
    marginBottom: "16px",
    padding: "8px 16px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
  },
  payBtn: {
    padding: "6px 12px",
    background: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
  },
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
    padding: "28px",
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
