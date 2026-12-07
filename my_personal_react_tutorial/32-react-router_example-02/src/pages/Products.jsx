import { useNavigate } from "react-router-dom";

function Products(){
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