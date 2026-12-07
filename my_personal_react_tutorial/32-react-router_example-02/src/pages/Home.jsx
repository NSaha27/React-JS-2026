import { Link } from "react-router-dom";

function HomePage(){
  return <div className="">
    <h1 className="heading">Home Page</h1>
    <p className="">Go to <Link to="/products">Products</Link> page</p>
  </div>
}

export default HomePage;