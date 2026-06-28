import React, { useEffect, useState } from "react";
import axios from "axios";
import api from "../../../utility/axiosInterceptor";
function UserList() {
  const [users, setUsers] = useState([]);

  const getAllUsers = () => {
    api
      .get("http://localhost:8081/users")
      .then((res) => {
        setUsers(res.data.users);
      })
      .catch((error) => {
        alert(error.response?.data?.message || "Unable to get users");
      });
  };

  const toggleUserStatus = (id) => {
    api
      .put(`http://localhost:8081/users/${id}`)
      .then((res) => {
        alert(res.data.message);
        getAllUsers();
      })
      .catch((err) => {
        alert(err.response?.data?.message || "Something went wrong");
      });
  };

  const isUserLocked = (user) => {
    return user.isLocked && new Date(user.isLocked) > new Date();
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const renderUsers = () => {
    return users.map((user) => {
      const locked = user.isLocked === true;

      return (
        <tr key={user._id}>
          <td>
            {user.firstName} {user.lastName}
          </td>
          <td>{user.email}</td>
          <td>{user.role}</td>

          <td>
            <span className={`badge ${locked ? "bg-danger" : "bg-success"}`}>
              {locked ? "Locked" : "Active"}
            </span>
          </td>

          <td>
            <button
              className={`btn btn-sm ${locked ? "btn-success" : "btn-danger"}`}
              onClick={() => toggleUserStatus(user._id)}
            >
              {locked ? "Unlock" : "Lock"}
            </button>
          </td>
        </tr>
      );
    });
  };

  return (
    <div className="row border p-2 m-2">
      <h3 className="mb-3 text-info">User List</h3>

      <div className="table-responsive">
        <table
          id="userTable"
          className="table table-bordered table-striped table-hover w-100"
        >
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              renderUsers()
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserList;
