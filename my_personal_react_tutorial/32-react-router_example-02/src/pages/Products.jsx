import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../Contexts/ProductContext";


function Products(){
  const {products} = useContext(ProductContext);
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  }

  return <div className="">
    <h1 className="heading">Products Page</h1>
    <button onClick={handleBackToHome}>Back to Home</button>
  </div>
}

export default Products;