import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout(){
  return <div className="container">
    <div className="header">
      <Navbar />
    </div>
    <div className="main">
      <Outlet />
    </div>
    <div className="footer"></div>
  </div>
}

export default Layout;