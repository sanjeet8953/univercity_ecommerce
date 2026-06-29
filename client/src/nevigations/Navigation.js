import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import verifyEmail from "../containers/login/VerifyEmail"
import ROUTES from "./Routes";
import Layout from "../component/Layout";
import AdminLayout from "../component/AdminLayout";
import AdminRoute from "./AdminRoute";

import Home from "../containers/users/home/Home";
import UserList from "../containers/admin/userMangement/UserList";

function Navigation() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Normal Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={ROUTES.home.component} />
          <Route
            path={ROUTES.about.name}
            element={ROUTES.about.component}
          />
		  
		  
  <Route
    path={ROUTES.verifyEmail.name}
    element={ROUTES.verifyEmail.component}
  />

          <Route
            path={ROUTES.contect.name}
            element={ROUTES.contect.component}
          />
          <Route path={ROUTES.cart.name} element={ROUTES.cart.component}/>
          <Route path={ROUTES.checkout.name}element={ROUTES.checkout.component}/>
          <Route
            path={ROUTES.support.name}
            element={ROUTES.support.component}
          />
          <Route
            path={ROUTES.login.name}
            element={ROUTES.login.component}
          />
          <Route
            path={ROUTES.register.name}
            element={ROUTES.register.component}
          />
          <Route
            path={ROUTES.departmentUser.name}
            element={ROUTES.departmentUser.component}
          />
          <Route
            path={ROUTES.productUser.name}
            element={ROUTES.productUser.component}
          />
          <Route
            path={ROUTES.productDetail.name}
            element={ROUTES.productDetail.component}
          />
        </Route>

        {/* Admin Layout */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="users" element={<UserList />} />
          <Route
            path="universityAdmin"
            element={ROUTES.universityAdmin.component}
          />
          <Route
            path="departmentAdmin"
            element={ROUTES.departmentAdmin.component}
          />
          <Route
            path="productAdmin"
            element={ROUTES.productAdmin.component}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Navigation;