import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function CheckoutTemplate() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedCartItems = location.state?.selectedCartItems || [];
  const grandTotal = location.state?.grandTotal || 0;

  const [form, setForm] = useState({
    name: "",
    phoneNumber: "",
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = () => {
    if (
      !form.name ||
      !form.phoneNumber ||
      !form.streetAddress ||
      !form.city ||
      !form.state ||
      !form.postalCode
    ) {
      alert("Please fill all pickup details");
      return;
    }

    if (selectedCartItems.length === 0) {
      alert("No product selected");
      return;
    }

    alert("Checkout successful");
  };

  const inputStyle = {
    borderRadius: "14px",
    border: "1px solid #dbe5f0",
    padding: "13px 15px",
    width: "100%",
    background: "#f8fafc",
    outline: "none",
  };

  return (
    <div
      style={{
        background:
          "linear-gradient(135deg, #eef6ff 0%, #f8fbff 45%, #eefbf6 100%)",
        minHeight: "100vh",
        padding: "45px 20px",
      }}
    >
      <div className="container" style={{ maxWidth: "1150px" }}>
        <div className="text-center mb-5">
          <span
            style={{
              background: "#e8f2ff",
              color: "#1e3a5f",
              padding: "7px 18px",
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "0.8rem",
            }}
          >
            Secure Checkout
          </span>

          <h1
            style={{
              marginTop: "16px",
              color: "#0f172a",
              fontSize: "2.4rem",
              fontWeight: 900,
            }}
          >
            Complete Your Order
          </h1>

          <p style={{ color: "#64748b", fontSize: "1rem" }}>
            Confirm your pickup details and review your order summary
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-7">
            <div
              style={{
                background: "#fff",
                borderRadius: "24px",
                padding: "30px",
                boxShadow: "0 20px 45px rgba(15, 23, 42, 0.08)",
                border: "1px solid #e8eef6",
              }}
            >
              <div className="d-flex align-items-center mb-4">
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "14px",
                    background: "#e8f2ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#1e3a5f",
                    fontSize: "1.3rem",
                    marginRight: "12px",
                  }}
                >
                  <i className="bi bi-geo-alt"></i>
                </div>

                <div>
                  <h4 className="mb-0 fw-bold">Pickup Details</h4>
                  <small className="text-muted">
                    Please enter your delivery information
                  </small>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="fw-semibold mb-2">Full Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter full name"
                    style={inputStyle}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="fw-semibold mb-2">Phone Number</label>
                  <input
                    name="phoneNumber"
                    value={form.phoneNumber}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter phone number"
                    style={inputStyle}
                  />
                </div>

                <div className="col-12 mb-3">
                  <label className="fw-semibold mb-2">Street Address</label>
                  <input
                    name="streetAddress"
                    value={form.streetAddress}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter street address"
                    style={inputStyle}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="fw-semibold mb-2">City</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="City"
                    style={inputStyle}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="fw-semibold mb-2">State</label>
                  <input
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="State"
                    style={inputStyle}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="fw-semibold mb-2">Postal Code</label>
                  <input
                    name="postalCode"
                    value={form.postalCode}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Postal code"
                    style={inputStyle}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate("/cart")}
                className="btn mt-3"
                style={{
                  border: "1px solid #cbd5e1",
                  borderRadius: "14px",
                  padding: "12px 22px",
                  fontWeight: 700,
                  color: "#1e3a5f",
                  background: "#fff",
                }}
              >
                ← Back to Cart
              </button>
            </div>
          </div>

          <div className="col-lg-5">
            <div
              style={{
                background: "#fff",
                borderRadius: "24px",
                padding: "30px",
                boxShadow: "0 20px 45px rgba(15, 23, 42, 0.08)",
                border: "1px solid #e8eef6",
                position: "sticky",
                top: "25px",
                maxHeight: "90vh",
              }}
            >
              <div className="d-flex align-items-center mb-4">
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "14px",
                    background: "#ecfdf5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#16a34a",
                    fontSize: "1.3rem",
                    marginRight: "12px",
                  }}
                >
                  <i className="bi bi-bag-check"></i>
                </div>

                <div>
                  <h4 className="mb-0 fw-bold">Order Summary</h4>
                  <small className="text-muted">
                    {selectedCartItems.length} selected item(s)
                  </small>
                </div>
              </div>

              <div
                style={{
                  maxHeight: "190px",
                  overflowY: selectedCartItems.length > 2 ? "auto" : "visible",
                  paddingRight: selectedCartItems.length > 2 ? "6px" : "0",
                }}
              >
                {selectedCartItems.length === 0 ? (
                  <div
                    style={{
                      background: "#f8fafc",
                      borderRadius: "16px",
                      padding: "20px",
                      textAlign: "center",
                      color: "#64748b",
                    }}
                  >
                    No product selected
                  </div>
                ) : (
                  selectedCartItems.map((item) => (
                    <div
                      key={item._id}
                      className="d-flex align-items-center justify-content-between mb-3"
                      style={{
                        background: "#f8fafc",
                        borderRadius: "16px",
                        padding: "14px",
                      }}
                    >
                      <div>
                        <h6 className="mb-1 fw-bold">{item.name}</h6>
                        <small className="text-muted">
                          ₹{item.price} × {item.quantity}
                        </small>
                      </div>

                      <strong style={{ color: "#0f172a" }}>
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </strong>
                    </div>
                  ))
                )}
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Subtotal</span>
                <strong>₹{grandTotal.toLocaleString()}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Delivery</span>
                <strong style={{ color: "#16a34a" }}>Free</strong>
              </div>

              <div
                className="d-flex justify-content-between align-items-center mt-4"
                style={{
                  background: "linear-gradient(135deg, #eef6ff, #ecfdf5)",
                  padding: "18px",
                  borderRadius: "18px",
                }}
              >
                <strong style={{ fontSize: "1.1rem" }}>Total</strong>
                <strong style={{ fontSize: "1.4rem", color: "#1e3a5f" }}>
                  ₹{grandTotal.toLocaleString()}
                </strong>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                disabled={selectedCartItems.length === 0}
                className="btn w-100 mt-4"
                style={{
                  background:
                    selectedCartItems.length > 0
                      ? "linear-gradient(135deg, #1e3a5f, #2d6a9f)"
                      : "#cbd5e1",
                  color: "#fff",
                  borderRadius: "16px",
                  padding: "15px",
                  fontWeight: 800,
                  fontSize: "1rem",
                  border: "none",
                  cursor:
                    selectedCartItems.length > 0 ? "pointer" : "not-allowed",
                }}
              >
                Checkout ₹{grandTotal.toLocaleString()}
              </button>

              <p
                className="text-center mt-3 mb-0"
                style={{ color: "#64748b", fontSize: "0.85rem" }}
              >
                Your order details are secure and ready to confirm.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutTemplate;
