import {createBrowserRouter, RouterProvider} from "react-router-dom";

import Home from "./Home";
import Login from "./Login";
import Signup from "./user/Signup";
import Dashboard from "./user/Dashboard";
import CreatePost from "./user/CreatePost";
import MyPosts from "./user/MyPosts";

const router = createBrowserRouter([
  {
    index: true,
    Component: Home,
  },
  {
    path: "/user",
    children: [
      {
        index: true,
        Component: Login,
      },
      {
        path: "/login",
        Component: Login
      },
      {
        path: "/signup",
        Component: Signup
      },
      {
        path: "/dashboard",
        Component: Dashboard
      },
      {
        path: "/create-post",
        Component: CreatePost
      },
      {
        path: "/my-posts",
        Component: MyPosts
      }
    ]
  }
]);

export default function BrowserRouterProvider(){
  return <RouterProvider router={router} />
}