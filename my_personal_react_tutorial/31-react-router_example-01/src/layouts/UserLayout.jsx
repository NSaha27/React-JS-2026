import {Outlet} from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function UserLayout(){
  return (
    <div className="container">
      <header>
        <h2 className="">Social Media Post</h2>
        <Navbar />
      </header>
      <main className="">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default UserLayout;