import {Link} from "react-router";

function Navbar(){
  return <nav className="">
    <ul className="">
      <Link to={"/user/dashboard"}>Dashboard</Link>
      <Link to={"/user/my-posts"}>My Posts</Link>
      <Link to={"/user/create-post"}>Create Post</Link>
    </ul>
  </nav>
};

export default Navbar;