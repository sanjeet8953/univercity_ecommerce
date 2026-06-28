import React, { useEffect, useState } from "react";
import axios from "axios";
import $ from "jquery";
import "datatables.net-dt";
import { useNavigate } from "react-router-dom";
import ROUTES from "../../../nevigations/Routes";
import "datatables.net-bs5";
import "bootstrap-icons/font/bootstrap-icons.css";
import {showSuccess,showError,confirmDelete,
} from "../../../utility/alertHelper";
import api from "../../../utility/axiosInterceptor";
function University() {
  const [form, setForm] = useState({ name: "", image: null });
  const [formError, setFormError] = useState({ name: "", image: "" });
  const [universities, setUniversities] = useState(null);
  const [universityId, setUniversityId] = useState(null);
  const navigate = useNavigate();

  const changHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  function getAllUniversities() {
    api
      .get("http://localhost:8081/university")
      .then((d) => {
        setUniversities(d.data.univData);
      })
      .catch((error) => {
        showError(error.message || "Something went wrong");
      });
  }
  useEffect(() => {
    getAllUniversities();
  }, []);

  useEffect(() => {
    if (universities && universities.length > 0) {
      $("#universityTable").DataTable();
    }
  }, [universities]);

  const getPreviewImage = () => {
    if (!form.image) return null;
    if (typeof form.image === "object") {
      return URL.createObjectURL(form.image);
    }
    return `http://localhost:8081/${form.image}`;
  };

  function CreateUniversity() {
    let formData = new FormData();
    formData.append("name", form.name);
    formData.append("image", form.image, form.image.name);
    api
      .post("http://localhost:8081/university", formData, {
        headers: { "content-type": "multipart/form-data" },
      })
      .then((d) => {
        showSuccess(d.data.message || "University Created Successfully");
        getAllUniversities();
        resetForm();
      })
      .catch((error) => {
        showError(error.message || "Something went wrong");
      });
  }

  function UpdateUniversity() {
    let formData = new FormData();
    formData.append("name", form.name);
    formData.append("id", universityId);
    if (form.image && typeof form.image === "object") {
      formData.append("image", form.image, form.image.name);
    }

    api
      .put("http://localhost:8081/university", formData, {
        headers: { "content-type": "multipart/form-data" },
      })
      .then((d) => {
        showSuccess(d.data.message || "University Updated Successfully");
        getAllUniversities();
        resetForm();
        setUniversityId(null); // ID reset karna zaroori hai
      })
      .catch((error) => {
        showError(error.message || "Something went wrong");
      });
  }

  function resetForm() {
    setForm({ name: "", image: null });
  }

  function deleteUniversity(id) {
    confirmDelete().then((result) => {
      if (result.isConfirmed) {
        api
          .delete("http://localhost:8081/university", {
            data: { id },
          })
          .then((d) => {
            showSuccess(d.data.message || "University Deleted Successfully");
            getAllUniversities();
          })
          .catch((error) => {
            showError(error.message || "Something went wrong");
          });
      }
    });
  }

  function onUniversitySubmit() {
    let errors = false; 
    let error = { name: "", image: "" };
    if (form.name === "") {
      errors = true;
      error = { ...error, name: "University Name Empty !!!" };
    }
    if (form.image == null) {
      errors = true;
      error = { ...error, image: "Please select image !!!" };
    }
    if (errors) {
      setFormError(error);
    } else {
      setFormError({ name: "", image: "" }); // Clear errors
      universityId ? UpdateUniversity() : CreateUniversity();
    }
  }

  function renderUniversities() {
    return universities?.map((item, index) => {
      return (
        <tr key={item._id || index}>
          <td>
            <img
              src={"http://localhost:8081/" + item.image}
              style={{
                width: "100px",
                height: "100px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
              alt="univ"
            />
          </td>
          <td>{item.name}</td>
          <td>
            <button
              className="btn btn-info"
              onClick={() => {
              navigate(`/admin/departmentAdmin?id=${item._id}&name=${encodeURIComponent(item.name)}`);
              }}
            >
              Add Department
            </button>
          </td>
          <td>
            <button
              className="btn btn-success"
              onClick={() => {
                setUniversityId(item._id);
                setForm({ ...form, name: item.name, image: item.image });
              }}
            >
              Edit
            </button>
          </td>
          <td>
            <button
              className="btn btn-danger"
              onClick={() => {
                deleteUniversity(item._id);
              }}
            >
              Delete
            </button>
          </td>
        </tr>
      );
    });
  }
  return (
    <>
      <div className="row p-2 m-2">
        <div class="card text-center mx-auto col-8">
          <div class="card-header bg-info text-white mt-2">
            {universityId ? "Update University" : "New University"}
          </div>
          <div class="card-body">
            <div className="form-group row">
              <label className="col-4">University Name</label>
              <div className="col-8">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  onChange={changHandler}
                  value={form.name}
                />
                <p className="text-danger">{formError.name}</p>
              </div>
            </div>
            <div className="form-group row mt-4">
              <label className="col-4">University Image</label>
              <div className="col-8">
                <input
                  type="file"
                  name="image"
                  className="form-control"
                  onChange={(e) => {
                    let file = e.target.files[0];
                    setForm({ ...form, image: file });
                  }}
                />
                <p className="text-danger">{formError.image}</p>
              </div>
            </div>
          </div>
          <div class="card-footer text-muted mb-2">
            <button className="btn btn-info" onClick={onUniversitySubmit}>
              {universityId ? "Update" : "Save"}
            </button>
          </div>
        </div>

        <div className="col-4">
          <div>
            {form.image ? (
              <img
                src={getPreviewImage()}
                alt="University Preview"
                className="img-fluid rounded shadow-sm border"
                style={{
                  maxHeight: "300px",
                  objectFit: "contain",
                  padding: "5px",
                }}
              />
            ) : (
              <div
                className="text-muted border rounded d-flex align-items-center justify-content-center w-100 bg-light"
                style={{
                  height: "300px",
                  borderStyle: "dashed !important",
                }}
              >
                <small>No Image</small>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="row border p-2 m-2">
        <div className="table-responsive">
          <table
            id="universityTable"
            className="table table-bordered table-striped table-hover w-100"
          >
            <thead>
              <tr>
                <th>University Image</th>
                <th>University Name</th>
                <th>Add Department</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>{renderUniversities()}</tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default University;
