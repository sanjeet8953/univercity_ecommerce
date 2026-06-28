import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import ROUTES from "../../../nevigations/Routes";
import $ from "jquery";
import "datatables.net-bs5";
import "bootstrap-icons/font/bootstrap-icons.css";
import {showSuccess, showError, confirmDelete,} from "../../../utility/alertHelper";
import api from "../../../utility/axiosInterceptor";

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}
function Product() {
  const query = useQuery();
  const [form, setForm] = useState({
    name: "",
    images: [],
    newImages: [],
    prices: "",
    qty: "",
    description: "",
    departmentId: query.get("id"),
  });
  const [formError, setFormError] = useState({ name: "", image: null });
  const [products, setProducts] = useState(null);
  const [productId, setProductId] = useState(null);
  const navigate = useNavigate();

  function getProductByDepartmentId() {
    api
      .get("http://localhost:8081/product?id=" + query.get("id"))
      .then((d) => {
        setProducts(d.data.prdData);
        console.log(d.data.prdData);
      })
      .catch((e) => {
        alert("Unable to access api");
      });
  }
  useEffect(() => {
    getProductByDepartmentId();
  }, []);

  useEffect(() => {
    if (products && products.length > 0) {
      $("#productTable").DataTable();
    }
  }, [products]);

  const getPreviewImage = () => {
    if (!form.image) return null;
    if (typeof form.image === "object") {
      return URL.createObjectURL(form.image);
    }
    return `http://localhost:8081/${form.image}`;
  };
  function saveProduct() {
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description); // form.description);
      formData.append("prices", form.prices);
      formData.append("qty", form.qty);
      formData.append("departmentId", query.get("id"));
      if (form.newImages && form.newImages.length > 0) {
        form.newImages.forEach((file) => {
          formData.append("images", file);
        });
      }

      api
        .post("http://localhost:8081/product", formData, {
          "content-type": "multipart/form-data",
        })
        .then((d) => {
          showSuccess(d.data.message || "Product create Successfully");
          getProductByDepartmentId();
          resetForm();
        });
    } catch (error) {
      showError(error.message || "Something went wrong");
    }
  }
  function updateProduct() {
    const formData = new FormData();
    formData.append("id", productId);
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("prices", form.prices);
    formData.append("qty", form.qty);
    formData.append("departmentId", query.get("id"));
    formData.append("oldImages", JSON.stringify(form.images));
    if (form.newImages && form.newImages.length > 0) {
      form.newImages.forEach((file) => {
        formData.append("images", file);
      });
    }
    api
      .put("http://localhost:8081/product", formData)
      .then((d) => {
        showSuccess(d.data.message);
        getProductByDepartmentId();
        resetForm();
      })
      .catch((error) => {
        showError(error.response?.data?.message || error.message);
      });
  }
  function deleteProduct(id) {
    confirmDelete().then((result) => {
      if (result.isConfirmed) {
        api
          .delete("http://localhost:8081/product", { data: { id: id } })
          .then((d) => {
            showSuccess(d.data.message || "Product Deleted Successfully");
            getProductByDepartmentId();
          })
          .catch((error) => {
            showError(error.message || "Something went wrong");
          });
      }
    });
  }
  function onProductSubmit() {
    let errors = false;
    let error = { name: "", images: "", prices: "", qty: "", description: "" };

    if (form.name === "") {
      errors = true;
      error.name = "Product Name Empty !!!";
    }
    if (form.prices === "") {
      errors = true;
      error.prices = "Prices Empty !!!";
    }
    if (form.qty === "") {
      errors = true;
      error.qty = "Qty Empty !!!";
    }
    if (form.description === "") {
      errors = true;
      error.description = "Description Empty !!!";
    }
    if (!productId && (!form.newImages || form.newImages.length === 0)) {
      errors = true;
      error.images = "Please select image !!!";
    }
    if (
      productId &&
      (!form.images || form.images.length === 0) &&
      (!form.newImages || form.newImages.length === 0)
    ) {
      errors = true;
      error.images = "Please select image !!!";
    }
    if (errors) {
      setFormError(error);
    } else {
      setFormError({
        name: "",
        images: "",
        prices: "",
        qty: "",
        description: "",
      });
      productId ? updateProduct() : saveProduct();
    }
  }
  function resetForm() {
    setForm({
      name: "",
      images: [],
      newImages: [],
      prices: "",
      qty: "",
      description: "",
      departmentId: query.get("id"),
    });

    setProductId(null);
  }
  const changHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  function renderProducts() {
    return products?.map((item, index) => {
      return (
        <tr key={item._id || index}>
          <td>
            {item.images && item.images.length > 0 ? (
              item.images.map((img, index) => (
                <img
                  key={index}
                  src={`http://localhost:8081/${img}`}
                  alt={`product-${index}`}
                  style={{
                    width: "70px",
                    height: "70px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginRight: "5px",
                    marginBottom: "5px",
                  }}
                />
              ))
            ) : (
              <span>No Image</span>
            )}
          </td>
          <td>{item.name}</td>
          <td>{item.prices}</td>
          <td>{item.qty}</td>
          <td>
            <button
              className="btn btn-success"
              onClick={() => {
                setProductId(item._id);
                setForm({
                  name: item.name,
                  images: item.images || [],
                  newImages: [],
                  departmentId: item.department?._id || item.departmentId,
                  qty: item.qty,
                  prices: item.prices,
                  description: item.description,
                });
              }}
            >
              Edit
            </button>
          </td>
          <td>
            <button
              className="btn btn-danger"
              onClick={() => {
                deleteProduct(item._id);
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
        <div className="card text-center mx-auto col-8">
          <div className="card-header bg-info text-white mt-2">
            {productId ? "Update Department" : "New Department"}
          </div>
          <div className="card-body">
            <div className="form-group row">
              <label className="col-4">Department Name</label>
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
              <label className="col-4">Product Name</label>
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
            <div className="form-group row">
              <label className="col-4">Price</label>
              <div className="col-8">
                <input
                  type="number"
                  className="form-control"
                  onChange={changHandler}
                  name="prices"
                  value={form.prices}
                />
                <p className="text-danger">{formError.prices}</p>
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4">Product Qty</label>
              <div className="col-8">
                <input
                  type="number"
                  className="form-control"
                  onChange={changHandler}
                  name="qty"
                  value={form.qty}
                />
                <p className="text-danger">{formError.qty}</p>
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4">Description</label>
              <div className="col-8">
                <textarea
                  type="text"
                  className="form-control"
                  onChange={changHandler}
                  name="description"
                  value={form.description}
                />
                <p className="text-danger">{formError.description}</p>
              </div>
            </div>
            <div className="form-group row mt-4">
              <label className="col-4">Department Image</label>
              <div className="col-8">
                <input
                  type="file"
                  multiple
                  name="newImages"
                  className="form-control"
                  onChange={(e) => {
                    setForm({ ...form, newImages: Array.from(e.target.files) });
                  }}
                />
                <p className="text-danger">{formError.images}</p>
              </div>
            </div>
          </div>
          <div className="card-footer text-muted mb-2">
            <button className="btn btn-info" onClick={onProductSubmit}>
              {productId ? "Update" : "Save"}
            </button>
          </div>
        </div>
        <div className="col-4">
          <div
            className="border rounded p-2"
            style={{
              minHeight: "300px",
              maxHeight: "600px",
              overflowY: "auto",
              overflowX: "hidden",
            }}
          >
            {form.images?.length > 0 || form.newImages?.length > 0 ? (
              <div className="row">
                {form.images?.map((img, index) => (
                  <div className="col-6 mb-3" key={"old-" + index}>
                    <div className="text-center">
                      <img
                        src={`http://localhost:8081/${img}`}
                        alt="old-product"
                        style={{
                          width: "100%",
                          height: "130px",
                          objectFit: "cover",
                          borderRadius: "8px",
                          border: "1px solid #ddd",
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-info btn-sm w-100 mt-2"
                        onClick={() => {
                          setForm({
                            ...form,
                            images: form.images.filter((_, i) => i !== index),
                          });
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
                {form.newImages?.map((file, index) => (
                  <div className="col-6 mb-3" key={"new-" + index}>
                    <div className="text-center">
                      <img
                        src={URL.createObjectURL(file)}
                        alt="new-product"
                        style={{
                          width: "100%",
                          height: "130px",
                          objectFit: "cover",
                          borderRadius: "8px",
                          border: "1px solid #ddd",
                        }}
                      />

                      <button
                        type="button"
                        className="btn btn-info btn-sm w-100 mt-2"
                        onClick={() => {
                          setForm({
                            ...form,
                            newImages: form.newImages.filter(
                              (_, i) => i !== index,
                            ),
                          });
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="d-flex justify-content-center align-items-center bg-light"
                style={{ height: "300px" }}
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
            id="productTable"
            className="table table-bordered table-striped table-hover w-100"
          >
            <thead>
              <tr>
                <th>Product Image</th>
                <th>Product Name</th>
                <th>Prices</th>
                <th>Quantity</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>{renderProducts()}</tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Product;
