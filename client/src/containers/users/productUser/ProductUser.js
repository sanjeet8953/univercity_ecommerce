import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../../../utility/axiosInterceptor";

function ProductUser() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const departmentId = searchParams.get("id");
  const departmentName = searchParams.get("name");

  useEffect(() => {
    if (!departmentId) return;
    api
      .get(`http://localhost:8081/product?id=${departmentId}`)
      .then((res) => setProducts(res.data.prdData || []))
      .catch((err) => console.log("API Error:", err));
  }, [departmentId]);

  return (
    <div
      style={{
        backgroundColor: "#f8faff",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
      }}
    >
      {/* ── Hero ── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "260px",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #1e3a5f 0%, #2d6a9f 50%, #1a8a6b 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
            radial-gradient(ellipse at 15% 50%, rgba(255,255,255,0.07) 0%, transparent 60%),
            radial-gradient(ellipse at 85% 30%, rgba(255,255,255,0.05) 0%, transparent 50%)
          `,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          <span
            style={{
              background: "rgba(255,255,255,0.15)",
              color: "#fff",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              padding: "4px 16px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.25)",
              backdropFilter: "blur(8px)",
            }}
          >
            Department
          </span>

          <h1
            style={{
              color: "#ffffff",
              fontSize: "clamp(1.8rem, 5vw, 3.2rem)",
              fontWeight: 900,
              letterSpacing: "3px",
              textTransform: "uppercase",
              margin: 0,
              textShadow: "0 4px 24px rgba(0,0,0,0.3)",
            }}
          >
            {departmentName}
          </h1>

          <div
            style={{
              width: "48px",
              height: "3px",
              background: "rgba(255,255,255,0.5)",
              borderRadius: "4px",
            }}
          />

          <p
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "0.85rem",
              margin: 0,
            }}
          >
            {products.length} Product{products.length !== 1 ? "s" : ""}{" "}
            Available
          </p>
        </div>
      </div>

      {/* ── Products Section ── */}
      <div style={{ padding: "52px 32px 60px" }}>
        <div style={{ textAlign: "center", marginBottom: "44px" }}>
          <p
            style={{
              color: "#2d6a9f",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              margin: "0 0 8px",
            }}
          >
            Browse
          </p>
          <h2
            style={{
              fontWeight: 800,
              fontSize: "1.9rem",
              color: "#0f1f2e",
              margin: "0 0 8px",
            }}
          >
            Featured Products
          </h2>
          <p
            style={{
              color: "#8899aa",
              fontSize: "0.88rem",
              margin: "0 0 14px",
            }}
          >
            Explore curated products for this department
          </p>
          <div
            style={{
              width: "52px",
              height: "3px",
              background: "linear-gradient(90deg, #1e3a5f, #1a8a6b)",
              borderRadius: "4px",
              margin: "0 auto",
            }}
          />
        </div>

        {/* grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "24px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {products.length > 0 ? (
            products.map((item) => (
              <div
                key={item._id}
                style={{
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e8eef6",
                  boxShadow: "0 2px 12px rgba(30,58,95,0.07)",
                  transition: "all 0.25s ease",
                  display: "flex",
                  flexDirection: "column",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 16px 40px rgba(30,58,95,0.13)";
                  e.currentTarget.style.borderColor = "#2d6a9f";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 12px rgba(30,58,95,0.07)";
                  e.currentTarget.style.borderColor = "#e8eef6";
                }}
              >
                {/* image */}
                <div
                  style={{
                    background:
                      "linear-gradient(135deg, #f0f6ff 0%, #e8f5f0 100%)",
                    height: "180px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "1rem",
                  }}
                >
                  <img
                    src={`http://localhost:8081/${item.images?.length > 0 ? item.images[0] : item.image}`}
                    alt={item.name}
                    style={{ maxHeight: "150px", objectFit: "contain" }}
                  />
                </div>

                {/* body — name, price, qty, button all together */}
                <div
                  style={{
                    padding: "16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    flexGrow: 1,
                  }}
                >
                  {/* name */}
                  <h5
                    style={{
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      color: "#0f1f2e",
                      margin: 0,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.name}
                  </h5>

                  {/* price + qty on same row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1rem",
                        fontWeight: 800,
                        color: "#1e3a5f",
                      }}
                    >
                      ₹{item.prices}
                    </span>
                    <span
                      style={{
                        background: "#f0f6ff",
                        color: "#2d6a9f",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        padding: "3px 10px",
                        borderRadius: "999px",
                        border: "1px solid #d0e4f7",
                      }}
                    >
                      Qty: {item.qty}
                    </span>
                  </div>

                  {/* divider */}
                  <div
                    style={{
                      height: "1px",
                      background: "#f0f4f8",
                      margin: "2px 0",
                    }}
                  />

                  {/* button */}
                  <button
                    onClick={() => navigate(`/productDetail?id=${item._id}`)}
                    style={{
                      width: "100%",
                      padding: "9px 0",
                      borderRadius: "10px",
                      border: "none",
                      background: "linear-gradient(135deg, #1e3a5f, #2d6a9f)",
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: "0.82rem",
                      cursor: "pointer",
                      letterSpacing: "0.03em",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "linear-gradient(135deg, #2d6a9f, #1a8a6b)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "linear-gradient(135deg, #1e3a5f, #2d6a9f)";
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div
              style={{
                gridColumn: "1/-1",
                textAlign: "center",
                padding: "60px 0",
              }}
            >
              <p style={{ color: "#8899aa" }}>
                No products found for this department.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductUser;
