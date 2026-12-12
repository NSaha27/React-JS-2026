import { createBrowserRouter } from "react-router-dom";

import Layout from "../layouts/Layout";
import AboutPage from "../pages/About";
import Dashboard from "../pages/Dashboard";
import ErrorPage from "../pages/ErrorPage";
import HomePage from "../pages/Home";
import Login from "../pages/Login";
import Products from "../pages/Products";
import Register from "../pages/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        
        isindex: true,
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "user",
        children: [
          {
            path: "login",
            isindex: true,
            element: <Login />,
          },
          {
            path: "register",
            element: <Register />,
          },
          {
            path: "dashboard/:userId",
            element: <Dashboard />,
          },
        ],
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
  },
]);

export default router;
