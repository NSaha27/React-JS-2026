import {useNavigate} from "react-router-dom";

function AboutPage(){
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  }

  return <div className="">
    <h1 className="">About Us Page</h1>
    <button onClick={handleBackToHome}>Back to Home</button>
  </div>
}

export default AboutPage;