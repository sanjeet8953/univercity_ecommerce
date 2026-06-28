import React, { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
function Register() {
  const navigate = useNavigate();
  const { role } = useSelector((state) => state.auth);
  const isAdmin = role === "user"; // Adjust this logic as needed

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "user",
    profilePic: null,
  });

  const changeHandler = (e) => {
    if (e.target.name === "profilePic") {
      setForm({ ...form, profilePic: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(form).forEach((key) => formData.append(key, form[key]));

    try {
      const res = await axios.post("http://localhost:8081/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(res.data.message || "Registration Successful");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div
        className="card shadow-lg border-0 rounded-4"
        style={{ width: "100%", maxWidth: "450px" }}
      >
        {/* Header Section */}
        <div className="card-header bg-primary text-white text-center py-4 border-0 rounded-top-4">
          <h3 className="fw-bold">Create Account</h3>
          <p className="mb-0 opacity-75">Join our platform today</p>
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleRegister}>
            <div className="row">
              <div className="col-6 mb-3">
                <label className="form-label text-muted small">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  className="form-control"
                  onChange={changeHandler}
                  required
                />
              </div>
              <div className="col-6 mb-3">
                <label className="form-label text-muted small">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  className="form-control"
                  onChange={changeHandler}
                  required
                />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label text-muted small">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                onChange={changeHandler}
                autoComplete="off"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-muted small">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                onChange={changeHandler}
                autoComplete="new-password"
                required
              />
            </div>
            {isAdmin && (
              <div className="mb-3">
                <label className="form-label text-muted small">
                  Assign Role
                </label>
                <select
                  name="role"
                  className="form-select"
                  onChange={changeHandler}
                >
                  <option value="user">Standard User</option>
                  <option value="employee">Employee</option>
                  <option value="university">University Admin</option>
                </select>
              </div>
            )}

            <div className="mb-4">
              <label className="form-label text-muted small">
                Profile Picture
              </label>
              <input
                type="file"
                name="profilePic"
                className="form-control"
                onChange={changeHandler}
                accept="image/*"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-bold"
            >
              Register Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
