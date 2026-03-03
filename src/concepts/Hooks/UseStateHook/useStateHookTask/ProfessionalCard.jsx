import React, { useState } from "react";
import "./ProfessionalCard.css";
import profileImg from "../../../../assets/profileImg.png"; 
// adjust path if needed

const ProfessionalCard = () => {
  const [user, setUser] = useState({
    name: "Ratnanjali Mohanty",
    age: 22,
    email: "ratnanjali@gmail.com",
    gender: "Female",
    phone: "9876543210",
    bloodGroup: "O+",
    location: "Hyderabad",
  });

  const [editField, setEditField] = useState(null);
  const [tempValue, setTempValue] = useState("");

  const openEditPage = (field) => {
    setEditField(field);
    setTempValue(user[field]);
  };

  const saveData = () => {
    setUser({ ...user, [editField]: tempValue });
    setEditField(null);
  };

  return (
    <div className="mainbox">
      <div className="parent-box">

        {/* CHILD BOX – PROFILE CARD */}
        <div className="child-box profile-card">

          {/* PROFILE IMAGE (DISPLAY ONLY) */}
          <img src={profileImg} alt="Profile" className="profile-img" />

          <h2>{user.name}</h2>
          <p>Age: {user.age}</p>
          <p>Email: {user.email}</p>
          <p>Gender: {user.gender}</p>
          <p>Phone: {user.phone}</p>
          <p>Blood Group: {user.bloodGroup}</p>
          <p>Location: {user.location}</p>
        </div>

        {/* BUTTONS BELOW CHILD BOX */}
        <div className="button-box">
          <button onClick={() => openEditPage("name")}>Update Name</button>
          <button onClick={() => openEditPage("age")}>Update Age</button>
          <button onClick={() => openEditPage("phone")}>Update Phone</button>
          <button onClick={() => openEditPage("location")}>Update Location</button>
        </div>

        {/* UPDATE PAGE */}
        {editField && (
          <div className="child-box update-box">
            <h3>Update {editField}</h3>

            <input
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
            />

            <div className="update-actions">
              <button onClick={saveData}>Save</button>
              <button onClick={() => setEditField(null)}>Cancel</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProfessionalCard;
