import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../features/authSlice";
import { useNavigate } from "react-router-dom";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleLogin = () => {
    axios
      .post("http://localhost:8081/login", form)
      .then((res) => {
        dispatch(
          loginSuccess({
            token: res.data.token,
            user: res.data.user,
          }),
        );
        localStorage.setItem("token", res.data.token);
        localStorage.setItem('role',res.data.user.role)
        if (res.data.user.role.toLowerCase() === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      })
      .catch((err) => {
        console.error("Login Error:", err.response?.data);
        alert(err.response?.data?.message || "Login Failed");
      });
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-4">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h2 className="text-center fw-bold mb-4 text-primary">Login</h2>

              <div className="mb-3">
                <label className="form-label fw-bold">Email address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control form-control-lg"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={changeHandler}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control form-control-lg"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={changeHandler}
                />
              </div>

              <button
                className="btn btn-primary btn-lg w-100 fw-bold"
                onClick={handleLogin}
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
