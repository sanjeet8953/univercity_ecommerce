import About from "../containers/about/About";
import Department from "../containers/admin/department/Department";
import Product from "../containers/admin/product/Product";
import University from "../containers/admin/university/University";
import Contect from "../containers/contect/Contect";
import Login from "../containers/login/Login";
import Register from "../containers/register/Register";
import Support from "../containers/support/Support";
import DepartmentUser from "../containers/users/departmentUser/DepartmentUser";
import Home from "../containers/users/home/Home";
import ProductDetail from "../containers/users/productDetail/ProductDetail";
import Checkout from "../containers/users/productDetail/Checkout";

import ProductUser from "../containers/users/productUser/ProductUser";
import VerifyEmail from "../containers/login/VerifyEmail";
import Cart from "../containers/users/productDetail/cart";
const ROUTES = {
  about: {
    name: "about",
    component: <About />,
  },
  contect: {
    name: "contect",
    component: <Contect />,
  },
  cart: {
    name: "cart",
    component: <Cart />,
  },
  checkout: {
    name: "checkout",
    component: <Checkout />,
  },
  support: {
    name: "support",
    component: <Support />,
  },
  login: {
    name: "login",
    component: <Login />,
  },

  register: {
    name: "register",
    component: <Register />,
  },
  verifyEmail: {
    name: "verify-email/:token",
    component: <VerifyEmail />,
  },
  universityAdmin: {
    name: "universityAdmin",
    component: <University />,
  },
  departmentAdmin: {
    name: "departmentAdmin",
    component: <Department />,
  },
  productAdmin: {
    name: "productAdmin",
    component: <Product />,
  },
  home: {
    name: "/",
    component: <Home />,
  },
  departmentUser: {
    name: "departmentUser",
    component: <DepartmentUser />,
  },
  productUser: {
    name: "productUser",
    component: <ProductUser />,
  },
  productDetail: {
    name: "productDetail",
    component: <ProductDetail />,
  },
};

export default ROUTES;
