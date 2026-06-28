import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

function Header() {
  const dispatch = useDispatch();

  const { isLoggedIn, firstName, profilePic } = useSelector(
    (state) => state.auth,
  );

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
  };
  console.log("Profile Pic Value:", profilePic);
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav mr-auto">
          <li className="nav-item active">
            <a className="nav-link" href="#">
              Home <span className="sr-only">(current)</span>
            </a>
          </li>
        </ul>
        <form className="form-inline my-2 my-lg-0 me-2">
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
              <span className="mr-3 fw-bold">Hello, {firstName}</span>
              <button
                className="btn btn-danger"
                onClick={() => dispatch(logout())}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-success mr-2" to="/register">
                Register
              </Link>
              <Link className="btn btn-outline-info my-2 my-sm-0" to="/login">
                Login
              </Link>
            </>
          )}
        </form>
      </div>
    </nav>
  );
}

export default Header;
