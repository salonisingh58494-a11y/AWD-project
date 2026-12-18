import React, { useEffect, useState } from "react";

const ProfileForm = () => {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    contact: "",
    city: "Surat",
    state: "",
    password: "",
  });

  // Load existing profile
  useEffect(() => {
    fetch("http://localhost:5000/api/profile")
      .then(res => res.json())
      .then(data => {
        if (data) setProfile(data);
      })
      .catch(err => console.error("Error fetching profile:", err));
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // Save/Update profile
  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    })
      .then(res => res.json())
      .then(() => alert("Profile saved successfully!"))
      .catch(err => {
        console.error(err);
        alert("Error saving profile.");
      });
  };

  // Delete profile
  const handleDelete = () => {
    fetch("http://localhost:5000/api/profile", { method: "DELETE" })
      .then(res => res.json())
      .then(() => {
        alert("Profile deleted!");
        setProfile({
          firstName: "",
          lastName: "",
          email: "",
          address: "",
          contact: "",
          city: "Surat",
          state: "",
          password: "",
        });
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "auto" }}>
      <h2>Edit Profile</h2>
      <form onSubmit={handleSubmit}>
        <input name="firstName" value={profile.firstName} onChange={handleChange} placeholder="First Name" required />
        <input name="lastName" value={profile.lastName} onChange={handleChange} placeholder="Last Name" required />
        <input name="email" type="email" value={profile.email} onChange={handleChange} placeholder="Email" required />
        <input name="address" value={profile.address} onChange={handleChange} placeholder="Address" />
        <input name="contact" value={profile.contact} onChange={handleChange} placeholder="Contact" />
        <select name="city" value={profile.city} onChange={handleChange}>
          <option>Surat</option>
          <option>Delhi</option>
          <option>Mumbai</option>
          <option>Chandigarh</option>
        </select>
        <input name="state" value={profile.state} onChange={handleChange} placeholder="State" />
        <input name="password" type="password" value={profile.password} onChange={handleChange} placeholder="Password" required />
        
        <div style={{ marginTop: "1rem" }}>
          <button type="submit">Save</button>
          <button type="button" onClick={handleDelete} style={{ marginLeft: "10px" }}>Delete</button>
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;
