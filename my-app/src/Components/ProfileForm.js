import React, { useEffect, useState } from "react";
import axios from "axios";

const ProfileForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    contact: "",
    city: "Surat",
    state: "",
    password: ""
  });
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Load users
  const loadUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/profile");
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:5000/api/profile/${editingId}`, formData);
      setEditingId(null);
    } else {
      await axios.post("http://localhost:5000/api/profile", formData);
    }
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      address: "",
      contact: "",
      city: "Surat",
      state: "",
      password: ""
    });
    loadUsers();
  };

  const handleEdit = user => {
    setFormData(user);
    setEditingId(user._id);
  };

  const handleDelete = async id => {
    await axios.delete(`http://localhost:5000/api/profile/${id}`);
    loadUsers();
  };

  return (
    <div className="container">
      <h2>{editingId ? "Edit Profile" : "Add Profile"}</h2>
      <form onSubmit={handleSubmit}>
        <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
        <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
        <input name="contact" placeholder="Contact" value={formData.contact} onChange={handleChange} />
        <select name="city" value={formData.city} onChange={handleChange}>
          <option>Surat</option>
          <option>Delhi</option>
          <option>Mumbai</option>
          <option>Chandigarh</option>
        </select>
        <input name="state" placeholder="State" value={formData.state} onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <button type="submit">{editingId ? "Update" : "Save"}</button>
      </form>

      <h2>All Users</h2>
      <ul>
        {users.map(user => (
          <li key={user._id}>
            {user.firstName} {user.lastName} - {user.email}
            <button onClick={() => handleEdit(user)}>Edit</button>
            <button onClick={() => handleDelete(user._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProfileForm;
