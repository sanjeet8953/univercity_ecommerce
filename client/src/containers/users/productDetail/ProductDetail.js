import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../../../utility/axiosInterceptor";
import { useDispatch } from "react-redux";
import { setCartCount } from "../../../features/cartSlice";

function ProductDetail() {
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const productId = searchParams.get("id");

  useEffect(() => {
    if (!productId) return;

    api
      .get(`http://localhost:8081/productDetail?id=${productId}`)
      .then((res) => {
        setProduct(res.data.product || res.data.prdData || res.data);
      })
      .catch((err) => console.log("API Error:", err));
  }, [productId]);

  if (!product)
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
        }}
      >
        <p style={{ color: "#8899aa" }}>Loading product...</p>
      </div>
    );

  const imageUrl = `http://localhost:8081/${
    product.images?.length > 0 ? product.images[0] : product.image
  }`;

  const handleAddToCart = () => {
    api
      .post("http://localhost:8081/cart", {
        productId: product._id,
        quantity: quantity,
        price: product.prices,
        name: product.name,
        image: product.images?.length > 0 ? product.images[0] : product.image,
      })
      .then((res) => {
        alert(res.data.message);
        dispatch(setCartCount(res.data.cartCount || 0));
      })
      .catch((err) => {
        console.log(err);
        alert("Unable to add product to cart.");
      });
  };

  return (
    <div
      style={{
        backgroundColor: "#f8faff",
        minHeight: "100vh",
        padding: "40px 32px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="row">
          <div className="col-lg-5 mb-4">
            <div
              style={{
                background: "linear-gradient(135deg, #f0f6ff, #e8f5f0)",
                borderRadius: "20px",
                padding: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "340px",
              }}
            >
              <img
                src={imageUrl}
                alt={product.name}
                style={{
                  maxHeight: "280px",
                  objectFit: "contain",
                  width: "100%",
                }}
              />
            </div>
          </div>

          <div className="col-lg-7 mb-4">
            <div
              style={{
                background: "#fff",
                borderRadius: "20px",
                padding: "32px",
                boxShadow: "0 2px 12px rgba(30,58,95,0.07)",
                border: "1px solid #e8eef6",
              }}
            >
              <span
                style={{
                  background: "#f0f6ff",
                  color: "#2d6a9f",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  padding: "4px 12px",
                  borderRadius: "999px",
                  border: "1px solid #d0e4f7",
                }}
              >
                Product
              </span>

              <h1
                style={{
                  fontWeight: 800,
                  fontSize: "1.8rem",
                  color: "#0f1f2e",
                  margin: "16px 0 8px",
                }}
              >
                {product.name}
              </h1>

              {product.description && (
                <p
                  style={{
                    color: "#64748b",
                    fontSize: "0.92rem",
                    lineHeight: 1.7,
                    marginBottom: "20px",
                  }}
                >
                  {product.description}
                </p>
              )}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "24px",
                }}
              >
                <span
                  style={{
                    fontSize: "2rem",
                    fontWeight: 900,
                    color: "#1e3a5f",
                  }}
                >
                  ₹{product.prices}
                </span>

                <span
                  style={{
                    background: product.qty > 0 ? "#f0fdf4" : "#fef2f2",
                    color: product.qty > 0 ? "#16a34a" : "#dc2626",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    padding: "4px 12px",
                    borderRadius: "999px",
                    border: `1px solid ${
                      product.qty > 0 ? "#bbf7d0" : "#fecaca"
                    }`,
                  }}
                >
                  {product.qty > 0 ? `${product.qty} in stock` : "Out of stock"}
                </span>
              </div>

              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    color: "#475569",
                    display: "block",
                    marginBottom: "8px",
                  }}
                >
                  Quantity
                </label>

                <div style={{ display: "flex", alignItems: "center" }}>
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px 0 0 8px",
                      border: "1px solid #e2e8f0",
                      background: "#f8faff",
                      cursor: "pointer",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "#1e3a5f",
                    }}
                  >
                    −
                  </button>

                  <div
                    style={{
                      width: "52px",
                      height: "36px",
                      border: "1px solid #e2e8f0",
                      borderLeft: "none",
                      borderRight: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      color: "#0f1f2e",
                    }}
                  >
                    {quantity}
                  </div>

                  <button
                    onClick={() =>
                      setQuantity((q) => Math.min(product.qty, q + 1))
                    }
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "0 8px 8px 0",
                      border: "1px solid #e2e8f0",
                      background: "#f8faff",
                      cursor: "pointer",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "#1e3a5f",
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              <div
                style={{
                  background: "linear-gradient(135deg, #f0f6ff, #e8f5f0)",
                  borderRadius: "12px",
                  padding: "14px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "24px",
                }}
              >
                <span style={{ color: "#475569", fontWeight: 600 }}>
                  Subtotal
                </span>

                <span
                  style={{
                    fontSize: "1.3rem",
                    fontWeight: 900,
                    color: "#1e3a5f",
                  }}
                >
                  ₹{(product.prices * quantity).toLocaleString()}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() => navigate(-1)}
                  style={{
                    flex: 1,
                    minWidth: "150px",
                    padding: "14px",
                    borderRadius: "12px",
                    border: "1px solid #cbd5e1",
                    background: "#fff",
                    color: "#1e3a5f",
                    fontWeight: 700,
                    fontSize: "1rem",
                    cursor: "pointer",
                  }}
                >
                  ← Back
                </button>

                <button
                  onClick={handleAddToCart}
                  disabled={product.qty === 0}
                  style={{
                    flex: 1,
                    minWidth: "150px",
                    padding: "14px",
                    borderRadius: "12px",
                    border: "none",
                    background: product.qty > 0 ? "#16a34a" : "#e2e8f0",
                    color: product.qty > 0 ? "#fff" : "#94a3b8",
                    fontWeight: 700,
                    fontSize: "1rem",
                    cursor: product.qty > 0 ? "pointer" : "not-allowed",
                  }}
                >
                  Add to Cart
                </button>

                <button
                  onClick={() =>
                    navigate(
                      `/checkout?productId=${
                        product._id
                      }&productName=${encodeURIComponent(product.name)}&price=${
                        product.prices
                      }&quantity=${quantity}`,
                    )
                  }
                  disabled={product.qty === 0}
                  style={{
                    flex: 1,
                    minWidth: "150px",
                    padding: "14px",
                    borderRadius: "12px",
                    border: "none",
                    background:
                      product.qty > 0
                        ? "linear-gradient(135deg, #1e3a5f, #2d6a9f)"
                        : "#e2e8f0",
                    color: product.qty > 0 ? "#fff" : "#94a3b8",
                    fontWeight: 700,
                    fontSize: "1rem",
                    cursor: product.qty > 0 ? "pointer" : "not-allowed",
                  }}
                >
                  Proceed
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
