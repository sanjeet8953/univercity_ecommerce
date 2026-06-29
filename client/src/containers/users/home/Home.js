import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../utility/axiosInterceptor";

function Home() {
  const [universities, setUniversities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("http://localhost:8081/university").then((res) => {
      setUniversities(res.data.univData || []);
    });
  }, []);

  return (
    <div>
      {/* Hero Banner Section */}
      <div className="container-fluid bg-primary text-white py-5 text-center shadow-sm">
        <div className="container">
          <h3 className="display-4 font-weight-bold">
            Welcome to University 🎓 E-Commerce
          </h3>
          <p className="lead mt-3">
            Explore universities, browse departments, and discover products —
            all in one place.
          </p>
        </div>
      </div>

      {/* Existing Content */}
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2
            className="fw-bold"
            style={{
              background: "linear-gradient(90deg, #0d6efd, #6610f2)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "2.5rem",
              letterSpacing: "1px",
            }}
          >
            Our Universities
          </h2>
          <div
            className="mx-auto mt-2"
            style={{
              width: "80px",
              height: "4px",
              backgroundColor: "#0d6efd",
              borderRadius: "2px",
            }}
          ></div>
        </div>

        <div className="row g-4">
          {universities.map((item) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={item._id}>
              <div className="card h-100 border-0 shadow-sm university-card">
                <div className="overflow-hidden">
                  <img
                    src={`http://localhost:8081/${item.image}`}
                    className="card-img-top transition-transform"
                    alt={item.name}
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                </div>
                <div className="card-body d-flex flex-column align-items-center">
                  <h5 className="card-title fw-bold mt-2">{item.name}</h5>
                  <button
                    className="btn btn-outline-primary mt-3 px-4 rounded-pill"
                    onClick={() =>
                      navigate(
                        `/departmentUser?id=${item._id}&name=${encodeURIComponent(item.name)}`,
                      )
                    }
                  >
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
