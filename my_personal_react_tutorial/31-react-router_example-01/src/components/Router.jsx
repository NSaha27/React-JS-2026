import {createBrowserRouter} from "react-router";

import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import CreatePost from "./CreatePost";
import MyPosts from "./MyPosts";
import EditPost from "../pages/user/EditPost";
import Dashboard from "../pages/user/Dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/user",
    element: <Dashboard />,
    children: [
      {
        path: "create-post/:userId",
        element: <CreatePost />
      },
      {
        path: "my-posts/:userId",
        element: <MyPosts />,
        loader: ({params}) => {
          const userId = params.userId;
        }
      },
      {
        path: "edit-post/:postId",
        Component: EditPost,
        loader: ({params}) => {
          const postId = params.postId;
        }
      }
    ]
  },
  {
    path: "*",
    element: <NotFound />
  }
]);

export default router;