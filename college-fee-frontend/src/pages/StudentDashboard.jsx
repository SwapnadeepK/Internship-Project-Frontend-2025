import { useStudentDashboard } from "../hooks/useStudentDashboard";
import FeeChart from "../components/FeeChart";
import { useState } from "react";
import UpdateProfileForm from "../components/UpdateProfileForm";
import AddProfileDetails from "../pages/AddProfileDetails";


const statusColors = {
  PAID: "green",
  PARTIAL: "orange",
  PENDING: "red",
};

const StudentDashboard = () => {
  const { profile, fees, feeHistory, loading, retry, profileMissing, setProfile } = useStudentDashboard();
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [avatarVersion, setAvatarVersion] = useState(0);
  
  // useEffect(() => {
  //   if (profile?.photo_url) {
  //     setAvatarVersion(Date.now());
  //   }
  // }, [profile?.photo_url]);

  // const avatarRef = useRef(Date.now());

//   const avatarUrl = useMemo(() => {
//   if (!profile?.photo_url) return "/default-profile.png";
//   return `${profile.photo_url}?v=${profile.updated_at || ""}`;
// }, [profile?.photo_url, profile?.updated_at]);
  // const avatarUrl = profile?.photo_url
  // ? `${profile.photo_url}?v=${avatarRef.current}`
  // : "/default-profile.png";

  // const avatarUrl = useMemo(() => {
  // if (!profile?.photo_url) return "/default-profile.png";

  // // PURE & STABLE
  // return `${profile.photo_url}?v=${profile.updated_at}`;
  // }, [profile?.photo_url, profile?.updated_at]);

  const renderStatusBadge = (status) => (
    <span
      style={{
        color: "#fff",
        backgroundColor: statusColors[status] || "gray",
        padding: "2px 8px",
        borderRadius: "4px",
        fontSize: "0.85rem",
      }}
    >
      {status || "—"}
    </span>
  );

  // /* ================= Skeleton UI ================= */
  // if (loading) {
  //   return (
  //     <div style={styles.container}>
  //       <p>Loading profile...</p>
  //     </div>
  //   );
  // }

  // /* ================= Safety Guard ================= */
  // if (!profile) {
  //   return (
  //     <div style={styles.container}>
  //       <p>Loading profile...</p>
  //       <button onClick={retry} style={styles.retryBtn}>
  //         Retry
  //       </button>
  //     </div>
  //   );
  // }

  /* ================= Skeleton UI ================= */
if (loading) {
  return (
    <div style={styles.container}>
      <p>Loading dashboard...</p>
    </div>
  );
}

/* ================= New User: Profile Not Created ================= */
if (profileMissing) {
  return (
    <AddProfileDetails
      onSuccess={(createdProfile) => {
        setProfile(createdProfile); // instant UI update
        retry();                    // reload fees & history
      }}
    />
  );
}

/* ================= Safety Guard (Unexpected State) ================= */
if (!profile) {
  return (
    <div style={styles.container}>
      <p>Unable to load profile.</p>
      <button onClick={retry} style={styles.retryBtn}>
        Retry
      </button>
    </div>
  );
}


  /* ================= Main UI ================= */
  return (
    <div style={styles.container}>
      <h2>Student Dashboard</h2>

      {/* 👤 Profile */}
      <div style={styles.card}>
        <h3>Profile</h3>
        <div style={styles.profileContainer}>
          <div style={styles.avatarContainer}>
            {/* <img
                src={
                  profile.photo_url
                    ? `${profile.photo_url}?v=${avatarVersion}`
                    : "/default-profile.png"
                }
                alt="Profile"
                style={styles.avatar}
              /> */}
                  {/* <img
                    src={avatarUrl}
                    alt="Profile"
                    style={styles.avatar}
                  /> */}
                  <img
                    src={
                      profile.photo_url
                        ? `${profile.photo_url}?v=${avatarVersion}`
                        : "/default-profile.png"
                    }
                    alt="Profile"
                    style={styles.avatar}
                  />
          </div>

          <div style={styles.detailsContainer}>
            <div style={styles.detailsColumn}>
              <p><b>Name:</b> {profile.first_name} {profile.last_name}</p>
              <p><b>Email:</b> {profile.email}</p>
              <p><b>USN:</b> {profile.usn}</p>
              <p><b>DOB:</b> {profile.dob ? new Date(profile.dob).toLocaleDateString() : "—"}</p>
              <p><b>Age:</b> {profile.age}</p>
              <p><b>Aadhaar:</b> {profile.aadhaar}</p>
            </div>

            <div style={styles.detailsColumn}>
              <p><b>Phone:</b> {profile.phone}</p>
              <p><b>Address:</b> {profile.address}</p>
              <p><b>Guardian:</b> {profile.guardian_first_name} {profile.guardian_last_name}</p>
              <p><b>Guardian Phone:</b> {profile.guardian_phone}</p>
              <p><b>Guardian Address:</b> {profile.guardian_address}</p>
              <p><b>Reservation:</b> {profile.reservation}</p>
              <p><b>Degree:</b> {profile.degreeId}</p>
              <p><b>Profile Created:</b> {profile.created_at ? new Date(profile.created_at).toLocaleDateString() : "—"}</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowUpdateForm(true)}
          style={styles.updateBtn}
        >
          Update Profile
        </button>
      </div>

      {/* Show Update Modal */}
      {/* {showUpdateForm && profile && (
  <UpdateProfileForm
    profile={profile}
    onClose={() => setShowUpdateForm(false)}
    // onSuccess={() => {
    //   setShowUpdateForm(false);
    //   retry(); // reload profile from backend
    // }}
    onSuccess={(updatedProfile) => {
      setProfile(updatedProfile); // 🔥 instant UI update
      setShowUpdateForm(false);
    }}
  />
)} */}
              {showUpdateForm && profile && (
          <UpdateProfileForm
            profile={profile}
            onClose={() => setShowUpdateForm(false)}
            onSuccess={() => {
              setAvatarVersion(v => v + 1); // ✅ cache bust
              setShowUpdateForm(false);
              retry(); // ✅ refetch profile from backend
            }}
          />
        )}



      {/* 💰 Fee Summary */}
      {fees && (
        <div style={styles.card}>
          <h3>Fee Summary</h3>
          <p><b>Total Fee:</b> ₹{fees.total}</p>
          <p><b>Paid:</b> ₹{fees.paid}</p>
          <p><b>Partially Paid:</b> ₹{fees.partiallyPaid}</p>
          <p><b>Pending:</b> ₹{fees.pending}</p>

          <div style={{ maxWidth: "420px", marginTop: "20px" }}>
            <FeeChart fees={fees} />
          </div>
        </div>
      )}

      {/* 📜 Payment History */}
      <div style={styles.card}>
        <h3>Payment History</h3>
        {feeHistory.length === 0 ? (
          <p>No payments found</p>
        ) : (
          feeHistory.map((fee, index) => (
            <div key={fee.feeId || index} style={{ marginBottom: "16px" }}>
              <p>
                <b>Fee:</b> ₹{fee.amount || 0}{" "}
                {renderStatusBadge(fee.status)}
              </p>

              {Array.isArray(fee.payments) && fee.payments.length > 0 && (
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Mode</th>
                      <th>Txn Ref</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fee.payments.map((p, i) => (
                      <tr key={p.paymentId || i}>
                        <td>{p.paid_at ? new Date(p.paid_at).toLocaleDateString() : "—"}</td>
                        <td>₹{p.amount || 0}</td>
                        <td>{p.payment_mode || "—"}</td>
                        <td>{p.transaction_ref || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: "900px", margin: "30px auto", padding: "20px" },
  card: { background: "#fff", padding: "16px", marginBottom: "16px", borderRadius: "6px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" },
  profileContainer: { display: "flex", flexWrap: "wrap", gap: "24px" },
  avatarContainer: { flex: "0 0 120px", display: "flex", justifyContent: "center", alignItems: "flex-start" },
  avatar: { width: "120px", height: "120px", borderRadius: "50%", objectFit: "cover" },
  detailsContainer: { flex: "1", display: "flex", gap: "40px", flexWrap: "wrap" },
  detailsColumn: { flex: "1", minWidth: "200px" },
  table: { width: "100%", borderCollapse: "collapse" },
  retryBtn: { padding: "10px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" },
  updateBtn: { marginTop: "12px", padding: "8px 16px", borderRadius: "6px", background: "#2563eb", color: "#fff", border: "none", cursor: "pointer" },
};

export default StudentDashboard;
