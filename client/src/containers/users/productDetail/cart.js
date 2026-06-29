import React, { useEffect, useState } from "react";
import api from "../../../utility/axiosInterceptor";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useDispatch } from "react-redux";
import { setCartCount } from "../../../features/cartSlice";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartData, setCartData] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getCart = () => {
    api
      .get("http://localhost:8081/cart")
      .then((res) => {
        setCartData(res.data.cartData || []);
      })
      .catch((err) => console.log(err.response?.data || err));
  };

  useEffect(() => {
    getCart();
  }, []);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(cartData.map((item) => item._id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const removeCartItem = (id) => {
    api
      .delete("http://localhost:8081/cart", {
        data: { id },
      })
      .then((res) => {
        alert(res.data.message);
        dispatch(setCartCount(res.data.cartCount || 0));
        setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
        getCart();
      })
      .catch((err) => console.log(err));
  };

  const updateQuantity = (id, action) => {
    api
      .put("http://localhost:8081/cart/UpdateCartQuantity", {
        id,
        action,
      })
      .then((res) => {
        dispatch(setCartCount(res.data.cartCount || 0));
        getCart();
      })
      .catch((err) => console.log(err.response?.data || err));
  };

  const selectedCartItems = cartData.filter((item) =>
    selectedItems.includes(item._id),
  );

  const grandTotal = selectedCartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const handleSummary = () => {
    if (selectedItems.length === 0) {
      alert("Please select at least one product");
      return;
    }

    navigate("/checkout", {
      state: {
        selectedItems,
        selectedCartItems,
        grandTotal,
      },
    });
  };

  return (
    <div
      style={{ background: "#f5f7fb", minHeight: "100vh", padding: "40px 0" }}
    >
      <div className="container">
        {cartData.length === 0 ? (
          <div className="text-center">
            <h3>Your Cart is Empty</h3>
          </div>
        ) : (
          <div className="card border-0 shadow">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h4 className="mb-0">🛒 Shopping Cart</h4>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={
                    selectedItems.length === cartData.length &&
                    cartData.length > 0
                  }
                  onChange={handleSelectAll}
                />
                <label className="form-check-label">Select All</label>
              </div>
            </div>

            <div className="card-body">
              {cartData.map((item) => (
                <div
                  key={item._id}
                  className="row align-items-center border-bottom py-3"
                >
                  <div className="col-md-1 text-center">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item._id)}
                      onChange={() => handleSelectItem(item._id)}
                    />
                  </div>

                  <div className="col-md-1">
                    <img
                      src={`http://localhost:8081/${item.image}`}
                      alt={item.name}
                      style={{ width: "50px" }}
                    />
                  </div>

                  <div className="col-md-4">
                    <h5 className="fw-bold text-primary mb-0">{item.name}</h5>
                    <small className="text-muted">
                      Created by {item.author || "Unknown"}
                    </small>
                  </div>

                  <div className="col-md-3 text-center fw-bold">
                    {item.price} x {item.quantity} ={" "}
                    {item.price * item.quantity}
                  </div>

                  <div className="col-md-3 d-flex justify-content-end align-items-center">
                    <button
                      className="btn btn-sm btn-danger me-2"
                      onClick={() => updateQuantity(item._id, "minus")}
                    >
                      <i className="bi bi-dash"></i>
                    </button>

                    <button
                      className="btn btn-sm btn-primary me-3"
                      onClick={() => updateQuantity(item._id, "plus")}
                    >
                      <i className="bi bi-plus"></i>
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeCartItem(item._id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              ))}

              <div className="row mt-3">
                <div className="col-md-8"></div>
                <div className="col-md-4">
                  <div className="border p-2 d-flex justify-content-between">
                    <strong>Total (INR)</strong>
                    <strong>₹ {grandTotal.toLocaleString()}</strong>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-end">
                <button
                  className="btn btn-success px-5"
                  onClick={handleSummary}
                >
                  Summary
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
