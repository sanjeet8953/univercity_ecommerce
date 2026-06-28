import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [message, setMessage] = useState("Verifying your email...");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    verifyEmail();
  }, []);

  const verifyEmail = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8081/verify-email/${token}`
      );

      setMessage(res.data.message || "Email verified successfully");
      setIsSuccess(true);

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Email verification failed"
      );
      setIsSuccess(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow text-center">
            <div className="card-body p-5">
              {isSuccess ? (
                <i className="bi bi-check-circle-fill text-success display-1"></i>
              ) : (
                <i className="bi bi-envelope-check text-primary display-1"></i>
              )}

              <h3 className="mt-4">Email Verification</h3>

              <p className={isSuccess ? "text-success" : "text-danger"}>
                {message}
              </p>

              {isSuccess && (
                <p className="text-muted">
                  Redirecting to login page...
                </p>
              )}

              <button
                className="btn btn-primary mt-3"
                onClick={() => navigate("/login")}
              >
                Go to Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmail;