import React, { useEffect, useState } from "react";
import api from "../../../utility/axiosInterceptor";
import { useSearchParams, useNavigate } from "react-router-dom";

function DepartmentUser() {
  const [departments, setDepartments] = useState([]);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const universityId = searchParams.get("id");
  const universityName = searchParams.get("name");
  const universityImage = searchParams.get("image");

  useEffect(() => {
    if (!universityId) return;
    api
      .get(`http://localhost:8081/department?universityId=${universityId}`)
      .then((res) => setDepartments(res.data.depData || []))
      .catch((err) => console.log(err));
  }, [universityId]);

  return (
    <div
      style={{
        backgroundColor: "#f8faff",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
        overflowX: "hidden",
      }}
    >
      {/* ── Hero — force full width breakout ── */}
      <div
        style={{
          position: "relative",
          width: "100vw",
          marginLeft: "calc(-50vw + 50%)",
          height: "260px",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #1e3a5f 0%, #2d6a9f 50%, #1a8a6b 100%)",
        }}
      >
        {universityImage && (
          <img
            src={`http://localhost:8081/${decodeURIComponent(universityImage)}`}
            alt={universityName}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.25,
            }}
          />
        )}

        {/* mesh overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
            radial-gradient(ellipse at 10% 50%, rgba(255,255,255,0.07) 0%, transparent 60%),
            radial-gradient(ellipse at 90% 30%, rgba(255,255,255,0.05) 0%, transparent 50%)
          `,
          }}
        />

        {/* hero content */}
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
            University
          </span>

          <h1
            style={{
              color: "#ffffff",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 900,
              letterSpacing: "4px",
              textTransform: "uppercase",
              margin: 0,
              textShadow: "0 4px 24px rgba(0,0,0,0.3)",
            }}
          >
            {universityName}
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
              letterSpacing: "0.05em",
            }}
          >
            {departments.length} Department{departments.length !== 1 ? "s" : ""}{" "}
            Available
          </p>
        </div>
      </div>

      {/* ── Departments Section ── */}
      <div style={{ padding: "52px 32px 60px" }}>
        {/* header */}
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
            Explore
          </p>
          <h2
            style={{
              fontWeight: 800,
              fontSize: "1.9rem",
              color: "#0f1f2e",
              margin: "0 0 8px",
            }}
          >
            Departments
          </h2>
          <p
            style={{
              color: "#8899aa",
              fontSize: "0.88rem",
              margin: "0 0 14px",
            }}
          >
            Select a department to explore its products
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
            gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
            gap: "28px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {departments.length > 0 ? (
            departments.map((item) => (
              <div
                key={item._id}
                style={{
                  background: "#ffffff",
                  borderRadius: "18px",
                  overflow: "hidden",
                  border: "1px solid #e8eef6",
                  boxShadow: "0 2px 12px rgba(30,58,95,0.07)",
                  transition: "all 0.25s ease",
                  display: "flex",
                  flexDirection: "column",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 48px rgba(30,58,95,0.15)";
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
                    height: "185px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "1.5rem",
                  }}
                >
                  <img
                    src={`http://localhost:8081/${item.image}`}
                    alt={item.name}
                    style={{ maxHeight: "145px", objectFit: "contain" }}
                  />
                </div>

                {/* body */}
                <div
                  style={{
                    padding: "18px 16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "12px",
                    flexGrow: 1,
                    borderTop: "1px solid #f0f4f8",
                  }}
                >
                  <h5
                    style={{
                      fontWeight: 700,
                      fontSize: "0.93rem",
                      color: "#0f1f2e",
                      textAlign: "center",
                      margin: 0,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      width: "100%",
                    }}
                  >
                    {item.name}
                  </h5>

                  <button
                    onClick={() =>
                      navigate(
                        `/productUser?id=${item._id}&name=${encodeURIComponent(item.name)}`,
                      )
                    }
                    style={{
                      width: "100%",
                      padding: "10px 0",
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
                    View Products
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
                No departments available at this time.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DepartmentUser;
