import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";
import { setCartCount } from "../features/cartSlice";
import api from "../utility/axiosInterceptor";

function Header() {
  const dispatch = useDispatch();

  // Auth aur Cart count dono Redux store se lein
  const { isLoggedIn, firstName, profilePic } = useSelector(
    (state) => state.auth,
  );
  const cartCount = useSelector((state) => state.cart.cartCount);

  const getCartCount = () => {
    api
      .get("http://localhost:8081/cart/count")
      .then((res) => {
        // API se count milte hi Redux store update karein
        dispatch(setCartCount(res.data.count || 0));
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    if (isLoggedIn) {
      getCartCount();
    } else {
      dispatch(setCartCount(0));
    }
  }, [isLoggedIn, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    dispatch(setCartCount(0));
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav mr-auto">
          <li className="nav-item active">
            <Link className="nav-link" to="/">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link position-relative" to="/cart">
              🛒 Cart
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                </span>
              )}
            </Link>
          </li>
        </ul>

        <div className="ms-auto d-flex align-items-center">
          {isLoggedIn ? (
            <>
              {profilePic && (
                <img
                  src={`http://localhost:8081/${profilePic}`}
                  alt="Profile"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginRight: "10px",
                    border: "2px solid #0d6efd",
                  }}
                />
              )}
              <span className="me-3 fw-bold">Hello, {firstName}</span>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-success me-2" to="/register">
                Register
              </Link>
              <Link className="btn btn-outline-info" to="/login">
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
