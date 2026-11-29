import { createBrowserRouter } from "react-router";

import App from "./App";
import UserLayout from "./layouts/UserLayout";
import { fetchPostByTitle, myPostLoader } from "./loader/postLoader";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import CreatePost from "./pages/user/CreatePost";
import Dashboard from "./pages/user/Dashboard";
import EditPost from "./pages/user/EditPost";
import MyPosts from "./pages/user/MyPosts";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "user",
        element: <UserLayout />,

        children: [
          {
            path: "dashboard/:userId",
            element: <Dashboard />,
            loader: ({ params }) => {
              const userId = params.userId;
              return userId;
            },
          },
          {
            path: "create-post",
            element: <CreatePost />,
          },
          {
            path: "my-posts/:userId",
            element: <MyPosts />,
            loader: myPostLoader,
          },
          {
            path: "edit-post/:postTitle",
            element: <EditPost />,
            loader: fetchPostByTitle,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
