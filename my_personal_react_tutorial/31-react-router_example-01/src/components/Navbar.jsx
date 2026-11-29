import {Link} from "react-router";

function Navbar({routes}){
  return <nav className="">
    <ul className="">
      {" | "}
      {
        routes.map(route => {
          return <Link to={route.path} key={route.pathTitle}>{route.pathTitle}</Link>{" | "}
        })
      }
    </ul>
  </nav>
};

export default Navbar;