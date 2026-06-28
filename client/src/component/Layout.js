import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import AdminLayout from "./AdminLayout";

function Layout() {
  return (
    <>
      <Header /> {}
      <div className="container mt-4">
        {}
        <Outlet />
      </div>
    </>
  );
}
export default Layout;
