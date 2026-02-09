import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/authApi";
import { showError, showSuccess } from "../utils/toast";

const steps = ["Personal", "Guardian", "Academic", "Review"];

const AddProfileDetails = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photo] = useState(null);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    dob: "",
    age: "",
    usn: "",
    aadhaar: "",
    phone: "",
    address: "",
    guardian_first_name: "",
    guardian_last_name: "",
    guardian_phone: "",
    guardian_address: "",
    reservation: "",
    degreeId: "",
    photo: null,
  });

  const calculateAge = (dob) => {
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};


  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo") {
      setForm({ ...form, photo: files[0] });
      setPhotoPreview(URL.createObjectURL(files[0]));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // const validateStep = () => {
  //   if (step === 0)
  //     return form.first_name && form.last_name && form.dob && form.age;
  //   if (step === 1)
  //     return (
  //       form.guardian_first_name &&
  //       form.guardian_last_name &&
  //       form.guardian_phone
  //     );
  //   if (step === 2)
  //     return form.usn && form.aadhaar && form.degreeId;
  //   return true;
  // };

        const validateStep = () => {
        switch (step) {
          case 0:
            return (
              form.first_name &&
              form.last_name &&
              form.dob
              // ❌ DO NOT validate age
              // photo optional? then don't validate
            );

          case 1:
            return (
              form.guardian_first_name &&
              form.guardian_last_name &&
              form.guardian_phone &&
              form.guardian_address
            );

          case 2:
            return (
              form.usn &&
              form.aadhaar &&
              form.reservation &&
              form.degreeId
            );

          default:
            return true;
        }
      };

  const submitProfile = async () => {
  try {
    const fd = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        fd.append(key, value);
      }
    });

    if (photo) {
      fd.append("photo", photo);
    }

    const res = await API.post("/student/profile", fd);

    if (res.data?.success) {
      showSuccess("Profile completed successfully");
      navigate("/student/dashboard");
    }

  } catch (error) {
    if (error.response) {
      const { status, message } = error.response.data;

      if (status === 409) {
        showError(message); // Aadhaar / USN duplicate
        return;
      }

      showError(message || "Profile submission failed");
    } else {
      showError("Server not reachable");
    }
  }
};



  return (
    <div style={styles.container}>
      <h2>Add Student Profile</h2>

      {/* Progress bar */}
      <div style={styles.progress}>
        <div
          style={{
            ...styles.progressFill,
            width: `${((step + 1) / steps.length) * 100}%`,
          }}
        />
      </div>

      <h4>{steps[step]} Details</h4>

      {/* STEP CONTENT */}
      {/* {step === 0 && (
        <>
          <input name="first_name" placeholder="First Name" onChange={handleChange} />
          <input name="last_name" placeholder="Last Name" onChange={handleChange} />
          <input type="date" name="dob" onChange={handleChange} />
          <input name="age" placeholder="Age" onChange={handleChange} />
          <input type="file" name="photo" accept="image/*" onChange={handleChange} />
          {photoPreview && (
            <img src={photoPreview} alt="preview" style={styles.preview} />
          )}
        </>
      )}

      {step === 1 && (
        <>
          <input name="guardian_first_name" placeholder="Guardian First Name" onChange={handleChange} />
          <input name="guardian_last_name" placeholder="Guardian Last Name" onChange={handleChange} />
          <input name="guardian_phone" placeholder="Guardian Phone" onChange={handleChange} />
          <textarea name="guardian_address" placeholder="Guardian Address" onChange={handleChange} />
        </>
      )}

      {step === 2 && (
        <>
          <input name="usn" placeholder="USN" onChange={handleChange} />
          <input name="aadhaar" placeholder="Aadhaar" onChange={handleChange} />
          <select name="reservation" onChange={handleChange}>
            <option value="">Reservation</option>
            <option>SC</option>
            <option>ST</option>
            <option>OBC</option>
            <option>EWS</option>
            <option>GENERAL</option>
          </select>
          <input name="degreeId" placeholder="Degree ID" onChange={handleChange} />
        </>
      )}

      {step === 3 && (
        <pre style={styles.review}>{JSON.stringify(form, null, 2)}</pre>
      )} */}
        {/* NEW STEP CONTENT */}
            {step === 0 && (
  <div style={{ ...styles.stepContainer, padding: '20px' }}>
    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="first_name" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>First Name</label>
      <input
        id="first_name"
        name="first_name"
        placeholder="Enter your first name"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>

    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="last_name" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Last Name</label>
      <input
        id="last_name"
        name="last_name"
        placeholder="Enter your last name"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>

    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="dob" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Date of Birth</label>
      <input
        id="dob"
        type="date"
        name="dob"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>

    {/* <div style={{ marginBottom: '16px' }}>
      <label htmlFor="age" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Age</label>
      <input
        id="age"
        name="age"
        placeholder="Enter your age"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div> */}


{form.dob && (
  <div style={{ marginBottom: '16px' }}>
    <label>Calculated Age</label>
    <p style={{ padding: '8px', background: '#f0f0f0', borderRadius: '6px' }}>
      {calculateAge(form.dob)} years
    </p>
  </div>
)}

  <div style={{ marginBottom: '16px' }}>
  <label
    htmlFor="phone"
    style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}
  >
    Phone Number
  </label>
  <input
    id="phone"
    type="text"
    name="phone"
    placeholder="Enter phone number"
    onChange={handleChange}
    style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
  />
</div>
    <div style={{ marginBottom: '16px' }}>
  <label
    htmlFor="address"
    style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}
  >
    Address
  </label>
  <textarea
    id="address"
    name="address"
    placeholder="Enter address"
    onChange={handleChange}
    style={{
      width: '100%',
      padding: '8px',
      borderRadius: '6px',
      border: '1px solid #ccc',
      minHeight: '60px'
    }}
  />
</div>

    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="photo" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Profile Photo</label>
      <input
        id="photo"
        type="file"
        name="photo"
        accept="image/*"
        onChange={handleChange}
        style={{ display: 'block' }}
      />
      {photoPreview && (
        <img src={photoPreview} alt="preview" style={{ ...styles.preview, marginTop: '10px' }} />
      )}
    </div>
  </div>
)}

{step === 1 && (
  <div style={{ ...styles.stepContainer, padding: '20px' }}>
    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="guardian_first_name" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Guardian First Name</label>
      <input
        id="guardian_first_name"
        name="guardian_first_name"
        placeholder="Enter guardian's first name"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>

    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="guardian_last_name" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Guardian Last Name</label>
      <input
        id="guardian_last_name"
        name="guardian_last_name"
        placeholder="Enter guardian's last name"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>

    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="guardian_phone" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Guardian Phone</label>
      <input
        id="guardian_phone"
        name="guardian_phone"
        placeholder="Enter guardian's phone number"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>

    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="guardian_address" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Guardian Address</label>
      <textarea
        id="guardian_address"
        name="guardian_address"
        placeholder="Enter guardian's address"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc', minHeight: '60px' }}
      />
    </div>
  </div>
)}

{step === 2 && (
  <div style={{ ...styles.stepContainer, padding: '20px' }}>
    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="usn" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>USN</label>
      <input
        id="usn"
        name="usn"
        placeholder="Enter your USN"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>

    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="aadhaar" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Aadhaar</label>
      <input
        id="aadhaar"
        name="aadhaar"
        placeholder="Enter your Aadhaar number"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>

    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="reservation" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Reservation</label>
      <select
        id="reservation"
        name="reservation"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      >
        <option value="">Select reservation</option>
        <option>SC</option>
        <option>ST</option>
        <option>OBC</option>
        <option>EWS</option>
        <option>GENERAL</option>
      </select>
    </div>

    <div style={{ marginBottom: '16px' }}>
      <label htmlFor="degreeId" style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Degree ID</label>
      <input
        id="degreeId"
        name="degreeId"
        placeholder="Enter your Degree ID"
        onChange={handleChange}
        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>
  </div>
)}

{step === 3 && (
  <div style={{ ...styles.reviewContainer, padding: '20px' }}>
    <h3 style={{ marginBottom: '12px' }}>Review Your Details</h3>
    <pre style={{ ...styles.review, padding: '10px', background: '#f9f9f9', borderRadius: '6px' }}>
      {JSON.stringify(form, null, 2)}
    </pre>
  </div>
)}



      {/* Navigation */}
      <div style={styles.actions}>
        {step > 0 && <button onClick={() => setStep(step - 1)}>Back</button>}
        {step < steps.length - 1 ? (
          <button disabled={!validateStep()} onClick={() => setStep(step + 1)}>
            Next
          </button>
        ) : (
          <button onClick={submitProfile}>Submit</button>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: 600, margin: "40px auto" },
  preview: { width: 100, borderRadius: "50%", marginTop: 10 },
  progress: { height: 6, background: "#ddd", borderRadius: 6, marginBottom: 16 },
  progressFill: { height: "100%", background: "#2563eb", borderRadius: 6 },
  actions: { display: "flex", gap: 12, marginTop: 20 },
  review: { background: "#f9f9f9", padding: 12 },
};

export default AddProfileDetails;
