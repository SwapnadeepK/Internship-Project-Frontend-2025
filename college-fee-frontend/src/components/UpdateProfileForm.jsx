import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { updateStudentProfile } from "../api/studentApi";
import { showError, showSuccess } from "../utils/toast";

/* ================= Utilities ================= */

const formatDateForInput = (date) =>
  date ? new Date(date).toISOString().split("T")[0] : "";

/* Convert cropped area to Blob */
const getCroppedImg = async (imageSrc, cropPixels) => {
  const image = new Image();
  image.src = imageSrc;

  await new Promise((resolve) => (image.onload = resolve));

  const canvas = document.createElement("canvas");
  canvas.width = cropPixels.width;
  canvas.height = cropPixels.height;
  const ctx = canvas.getContext("2d");

  ctx.drawImage(
    image,
    cropPixels.x,
    cropPixels.y,
    cropPixels.width,
    cropPixels.height,
    0,
    0,
    cropPixels.width,
    cropPixels.height
  );

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
};

/* ================= Component ================= */

const UpdateProfileForm = ({ profile, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    first_name: profile?.first_name || "",
    last_name: profile?.last_name || "",
    // email: profile?.email || "",                //Lets check this up later
    phone: profile?.phone || "",
    address: profile?.address || "",
    dob: formatDateForInput(profile?.dob),
    usn: profile?.usn || "",
    aadhaar: profile?.aadhaar || "",
    guardian_first_name: profile?.guardian_first_name || "",
    guardian_last_name: profile?.guardian_last_name || "",
    guardian_phone: profile?.guardian_phone || "",
    guardian_address: profile?.guardian_address || "",
    reservation: profile?.reservation || "",
    // degreeId: profile?.degreeId || "",                     //Lets check this up later
  });

  const [imageSrc, setImageSrc] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(
  profile?.photo_url || "/default-profile.png"
);

  const [croppedPixels, setCroppedPixels] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [photoFile, setPhotoFile] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ================= Handlers ================= */

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  /* 📷 Image validation + size limit */
  // const handlePhotoChange = (e) => {
  //   const file = e.target.files[0];
  //   if (!file) return;

  //   if (!["image/png", "image/jpeg"].includes(file.type)) {
  //     showError("Only PNG or JPG images are allowed");
  //     return;
  //   }

  //   if (file.size > 200 * 1024) {
  //     showError("Image size must be ≤ 200KB");
  //     return;
  //   }

  //   const reader = new FileReader();
  //   reader.onload = () => setImageSrc(reader.result);
  //   reader.readAsDataURL(file);
  // };
  const handlePhotoChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (!["image/png", "image/jpeg"].includes(file.type)) {
    showError("Only PNG or JPG images are allowed");
    return;
  }

  if (file.size > 200 * 1024) {
    showError("Image size must be ≤ 200KB");
    return;
  }

  // 🔥 CRITICAL FIX
  setPhotoFile(file);                        // ✅ REQUIRED
  setPhotoPreview(URL.createObjectURL(file));

  const reader = new FileReader();
  reader.onload = () => setImageSrc(reader.result);
  reader.readAsDataURL(file);
};


  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setCroppedPixels(croppedAreaPixels);
  }, []);

  /* ✅ Finalize crop */
  const applyCrop = async () => {
    const croppedBlob = await getCroppedImg(imageSrc, croppedPixels);
    const croppedFile = new File([croppedBlob], "profile.png", {
      type: "image/png",
    });

    setPhotoFile(croppedFile);
    setPhotoPreview(URL.createObjectURL(croppedFile));
    setImageSrc(null);
  };

  /* ================= Submit ================= */

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
// try {
//       const payload = new FormData();
//       // Object.entries(formData).forEach(([k, v]) => payload.append(k, v));
//       Object.entries(formData).forEach(([key, value]) => {
//           if (value !== undefined && value !== null && value !== "") {
//           payload.append(key, value);
//           }});

//       if (photoFile) payload.append("photo", photoFile);

//       const res = await updateStudentProfile(payload);
//       showSuccess("Profile updated successfully");

//       // 🔹 Use onSuccess instead of onUpdate
//       if (onSuccess) onSuccess(res.data.data);

//       onClose();
//     } catch (err) {
//       console.error(err);
//       showError("Failed to update profile");
//     } finally {
//       setLoading(false);
//     }
//   };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const payload = new FormData();

    // ✅ Append only valid fields
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        payload.append(key, value);
      }
    });

    // ✅ Append photo ONLY if selected
    if (photoFile) {
      payload.append("photo", photoFile);
    }

    // 🔍 DEBUG (DO NOT REMOVE UNTIL IT WORKS)
    console.log("===== FORM DATA =====");
    for (let pair of payload.entries()) {
      console.log(pair[0], pair[1]);
    }
    console.log("=====================");

    const res = await updateStudentProfile(payload);

    showSuccess("Profile updated successfully");

    if (onSuccess) onSuccess(res.data.data);
    onClose();
  } catch (err) {
    console.error(err);
    showError("Failed to update profile");
  } finally {
    setLoading(false);
  }
};


  /* ================= UI ================= */

  return (
    <div style={styles.modalBackdrop}>
      <div style={styles.modal}>
        <h3>Update Profile</h3>

        {/* Image preview */}
        {/* <div style={styles.imageBox}>
          <img src={photoPreview} alt="Profile" style={styles.avatar} />
          <input type="file" accept="image/png,image/jpeg" onChange={handlePhotoChange} />
        </div> */}
        <div style={styles.imageBox}>
        <img src={photoPreview} alt="Profile" style={styles.avatar} />

          {/* ✅ REQUIRED FILE INPUT */}
                <input
              type="file"
              name="photo"                         // 🔥 REQUIRED for multer
              accept="image/png,image/jpeg"
              onChange={handlePhotoChange}
            />
          </div>


        {/* Cropper */}
        {imageSrc && (
          <div style={styles.cropContainer}>
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
            <button onClick={applyCrop} style={styles.cropBtn}>
              Apply Crop
            </button>
          </div>
        )}

        {/* Form */}
        {/* Form */}
<form onSubmit={handleSubmit}  style={styles.form}  encType="multipart/form-data" >


  {/* ================= Student Information ================= */}
  <h4 style={styles.sectionTitle}>Student Information</h4>

  <label style={styles.label}>
    First Name
    <input
      name="first_name"
      value={formData.first_name}
      onChange={handleChange}
      required
    />
  </label>

  <label style={styles.label}>
    Last Name
    <input
      name="last_name"
      value={formData.last_name}
      onChange={handleChange}
      required
    />
  </label>

  <label style={styles.label}>
    Date of Birth
    <input
      type="date"
      name="dob"
      value={formData.dob}
      onChange={handleChange}
      required
    />
  </label>

  <label style={styles.label}>
  Email
  <input
    value={profile?.email || ""}
    disabled
    style={{ background: "#f3f4f6", cursor: "not-allowed" }}
  />
</label>


  <label style={styles.label}>
    Phone Number
    <input
      name="phone"
      value={formData.phone}
      onChange={handleChange}
      required
    />
  </label>

  <label style={styles.label}>
    USN (Institution-issued)
    <input
      name="usn"
      value={formData.usn}
      onChange={handleChange}
      required
    />
  </label>

  <label style={styles.label}>
    Aadhaar Number
    <input
      name="aadhaar"
      value={formData.aadhaar}
      onChange={handleChange}
      maxLength={12}
      required
    />
  </label>

  <label style={styles.label}>
    Residential Address
    <textarea
      name="address"
      value={formData.address}
      onChange={handleChange}
      rows={3}
      required
    />
  </label>

  <hr style={styles.divider} />

  {/* ================= Guardian Information ================= */}
  <h4 style={styles.sectionTitle}>Guardian Information</h4>

  <label style={styles.label}>
    Guardian First Name
    <input
      name="guardian_first_name"
      value={formData.guardian_first_name}
      onChange={handleChange}
      required
    />
  </label>

  <label style={styles.label}>
    Guardian Last Name
    <input
      name="guardian_last_name"
      value={formData.guardian_last_name}
      onChange={handleChange}
      required
    />
  </label>

  <label style={styles.label}>
    Guardian Phone Number
    <input
      name="guardian_phone"
      value={formData.guardian_phone}
      onChange={handleChange}
      required
    />
  </label>

  <label style={styles.label}>
    Guardian Address
    <textarea
      name="guardian_address"
      value={formData.guardian_address}
      onChange={handleChange}
      rows={2}
      required
    />
  </label>

  <hr style={styles.divider} />

  {/* ================= Academic Information ================= */}
  <h4 style={styles.sectionTitle}>Academic Information</h4>

  <label style={styles.label}>
    Reservation Category
    <select
      name="reservation"
      value={formData.reservation}
      onChange={handleChange}
      required
    >
      <option value="">Select Reservation Category</option>
      <option value="GENERAL">General</option>
      <option value="OBC">OBC</option>
      <option value="SC">SC</option>
      <option value="ST">ST</option>
    </select>
  </label>

  {/* <label style={styles.label}>
    Degree ID
    <input
      name="degreeId"
      value={formData.degreeId}
      onChange={handleChange}
      placeholder="e.g., BECS"
      required
    />
  </label> */}

{/* <div style={styles.readOnlyField}>
  <label style={styles.label}>Degree</label>
  <div style={styles.readOnlyValue}>
    {profile?.degreeName || profile?.degreeId || "N/A"}
  </div>
</div> */}
    <label style={styles.label}>
  Degree
  <input
    value={profile?.degreeName || profile?.degreeId || "N/A"}
    disabled
    style={{ background: "#f3f4f6", cursor: "not-allowed" }}
  />
</label>



  {/* ================= Actions ================= */}
  <div style={styles.actions}>
    <button type="submit" disabled={loading}>
      {loading ? "Saving..." : "Save"}
    </button>

    <button type="button" onClick={onClose}>
      Cancel
    </button>
  </div>

</form>


      </div>
    </div>
  );
};

/* ================= Styles ================= */

const styles = {
  modalBackdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },

  modal: {
    background: "#fff",
    padding: "24px",
    borderRadius: "10px",
    width: "550px",
    maxHeight: "90vh",
    overflowY: "auto",
  },

  imageBox: {
    textAlign: "center",
    marginBottom: "16px",
  },

  avatar: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "8px",
    border: "2px solid #e5e7eb",
  },

  cropContainer: {
    position: "relative",
    height: "250px",
    marginBottom: "12px",
  },

  cropBtn: {
    width: "100%",
    marginTop: "8px",
    padding: "8px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  form: {
    display: "grid",
    gap: "12px",
  },

  label: {
    display: "flex",
    flexDirection: "column",
    fontSize: "14px",
    fontWeight: 500,
    gap: "4px",
  },

  sectionTitle: {
    marginTop: "12px",
    marginBottom: "4px",
    fontSize: "16px",
    fontWeight: 600,
    color: "#1f2937",
  },

  divider: {
    border: "none",
    borderTop: "1px solid #e5e7eb",
    margin: "8px 0",
  },

  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "16px",
  },
  readOnlyField: {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
},

readOnlyValue: {
  padding: "8px 10px",
  background: "#f3f4f6",
  borderRadius: "6px",
  fontSize: "14px",
  color: "#374151",
  border: "1px solid #e5e7eb",
},

};


export default UpdateProfileForm;
