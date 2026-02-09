import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { adminAPI } from "../../api/adminApi";

const StudentDetails = () => {
  const { usn } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    adminAPI.getStudentByUSN(usn).then(res => {
      setStudent(res.data.data);
    });
  }, [usn]);

  if (!student) return <p>Loading...</p>;

  return (
    <div>
      <h3>Student Details</h3>
      <p><b>Name:</b> {student.first_name} {student.last_name}</p>
      <p><b>USN:</b> {student.usn}</p>
      <p><b>Phone:</b> {student.phone}</p>
      <p><b>Aadhaar:</b> {student.aadhaar}</p>
      <p><b>Reservation:</b> {student.reservation}</p>
    </div>
  );
};

export default StudentDetails;
