import {Outlet} from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function UserLayout(){
  const routes = [
    {path: "/user/dashboard", pathTitle: "Dashboard"},
    {path: "/user/my-posts", pathTitle: "My Posts"},
    {path: "/user/create-post", pathTitle: "Create Post"}
  ];

  return (
    <div className="container">
      <header>
        <h1 className="">Social Media Post</h1>
        <Navbar routes={routes} />
      </header>
      <main className="">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default UserLayout;