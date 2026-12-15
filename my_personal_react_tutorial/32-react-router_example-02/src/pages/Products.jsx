import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../Contexts/ProductContext";
import Card from "../layouts/Card";


function Products(){
  const { products } = useContext(ProductContext);
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  }

  const role = "user";

  return (
    <div className="">
      <h1 className="heading">Products Page</h1>
      <div className="">
        {products.map((prod) => {
          return <Card product={prod} role={role} key={prod.id} />;
        })}
      </div>
      <button onClick={handleBackToHome}>Back to Home</button>
    </div>
  );
}

export default Products;