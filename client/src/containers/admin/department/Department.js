import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import ROUTES from "../../../nevigations/Routes";
import $ from "jquery";
import "datatables.net-bs5";
import "bootstrap-icons/font/bootstrap-icons.css";
import api from "../../../utility/axiosInterceptor";
import {
  showSuccess,
  showError,
  confirmDelete,
} from "../../../utility/alertHelper";

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}
function Department() {
  const query = useQuery();
  const [form, setForm] = useState({
    name: "",
    image: null,
    universityId: query.get("id"),
  });
  const [formError, setFormError] = useState({
    name: "",
    image: null,
    prices: "",
    qty: "",
    decription: "",
  });
  const [departments, setDepartments] = useState(null);
  const [departmentId, setDepartmentId] = useState(null);
  const navigate = useNavigate();

  function getDepartMentsByUniversityId() {
    api
      .get("http://localhost:8081/department?universityId=" + query.get("id"))
      .then((d) => {
        setDepartments(d.data.depData);
      })
      .catch((e) => {
        alert("Unable to access api");
      });
  }
  useEffect(() => {
    getDepartMentsByUniversityId();
  }, []);

  useEffect(() => {
    if (departments && departments.length > 0) {
      $("#universityTable").DataTable();
    }
  }, [departments]);

  const getPreviewImage = () => {
    if (!form.image) return null;
    if (typeof form.image === "object") {
      return URL.createObjectURL(form.image);
    }
    return `http://localhost:8081/${form.image}`;
  };

  function saveDepartment() {
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("prices", form.prices);
      formData.append("qty", form.qty);
      formData.append("decription", form.decription);
      formData.append("image", form.image, form.image.name);
      formData.append("universityId", query.get("id"));

      api
        .post("http://localhost:8081/department", formData, {
          "content-type": "multipart/form-data",
        })
        .then((d) => {
          showSuccess(d.data.message || "Department create Successfully");
          getDepartMentsByUniversityId();
          resetForm();
        });
    } catch (error) {
      showError(error.message || "Something went wrong");
    }
  }

  function resetForm() {
    setForm({ name: "", image: null, universityId: query.get("id") });
  }

  function updateDepartment() {
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("universityId", query.get("id"));
      formData.append("id", departmentId);
      if (form.image && typeof form.image === "object") {
        formData.append("image", form.image, form.image.name);
      }
      api
        .put("http://localhost:8081/department", formData, {
          "content-type": "multipart/form-data",
        })
        .then((d) => {
          showSuccess(d.data.message || "Department Updated Successfully");
          getDepartMentsByUniversityId();
          resetForm();
        });
    } catch (error) {
      showError(error.message || "Something went wrong");
    }
  }
  function deleteDepartment(id) {
    confirmDelete().then((result) => {
      if (result.isConfirmed) {
        api
          .delete("http://localhost:8081/department", { data: { id: id } })
          .then((d) => {
            showSuccess(d.data.message || "Department Deleted Successfully");
            getDepartMentsByUniversityId();
          })
          .catch((error) => {
            showError(error.message || "Something went wrong");
          });
      }
    });
  }

  const changHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  function onDepartmentSubmit() {
    let errors = false;
    let error = { name: "", image: "" };
    if (form.name === "") {
      errors = true;
      error = { ...error, name: "Department Name Empty !!!" };
    }
    if (form.image == null) {
      errors = true;
      error = { ...error, image: "Please select image !!!" };
    }
    if (errors) {
      setFormError(error);
    } else {
      setFormError({ name: "", image: "" });
      {
        departmentId ? updateDepartment() : saveDepartment();
      }
    }
  }

  function renderDepartments() {
    return departments?.map((item, index) => {
      return (
        <tr key={item._id || index}>
          {" "}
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
                // navigate(
                //   ROUTES.productAdmin.name +
                //     "?id=" +
                //     item._id +
                //     "&name=" +
                //     item.name,
                // );
                navigate(
                  `/admin/productAdmin?id=${item._id}&name=${encodeURIComponent(item.name)}`,
                );
              }}
            >
              Add Product
            </button>
          </td>
          <td>
            <button
              className="btn btn-success"
              onClick={() => {
                setDepartmentId(item._id);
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
                deleteDepartment(item._id);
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
            {departmentId ? "Update Department" : "New Department"}
          </div>
          <div class="card-body">
            <div className="form-group row">
              <label className="col-4">University Name</label>
              <div className="col-8">
                <input
                  type="text"
                  desabled
                  className="form-control"
                  value={query.get("name")}
                />
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4">Department Name</label>
              <div className="col-8">
                <input
                  type="text"
                  className="form-control"
                  onChange={changHandler}
                  name="name"
                  value={form.name}
                />
                <p className="text-danger">{formError.name}</p>
              </div>
            </div>
            <div className="form-group row mt-4">
              <label className="col-4">Department Image</label>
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
            <button className="btn btn-info" onClick={onDepartmentSubmit}>
              {departmentId ? "Update" : "Save"}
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
                <th>Department Image</th>
                <th>Department Name</th>
                <th>Add Product</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>{renderDepartments()}</tbody>
          </table>
        </div>
      </div>
    </>
  );
}
export default Department;
