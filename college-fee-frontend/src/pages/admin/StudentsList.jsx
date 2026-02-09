import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminAPI } from "../../api/adminApi"; // make sure path is correct

const StudentsList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getAllStudents();
        console.log("Students array:", res.data.data);
        setStudents(res.data.data || []); // <--- FIXED
      } catch (err) {
        console.error("Error fetching students:", err);
        setError("Failed to load students.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) return <p>Loading students...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (students.length === 0) return <p>No students found.</p>;

  return (
    <div>
      <h2>Students List</h2>

      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>USN</th>
            <th>Name</th>
            <th>Degree</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
  {students.map((s) => (
    <tr key={s.usn}>
      <td>{s.usn}</td>
      <td>{s.first_name} {s.last_name}</td>
      <td>{s.degreeId}</td>
      <td>{s.email}</td>
      <td>
        <button onClick={() => navigate(`/admin/student/${s.usn}`)}>
          View
        </button>
      </td>
    </tr>
  ))}
</tbody>

      </table>
    </div>
  );
};

export default StudentsList;
