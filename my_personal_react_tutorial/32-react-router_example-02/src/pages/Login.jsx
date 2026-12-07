import { useContext, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { UserContext } from "../Contexts/UserContext";

function Login(){
  const [formData, setFormData] = useState({userId: "", password: ""});
  const {findUser} = useContext(UserContext);
  const navigate = useNavigate();

  const handleInputChange = (ev) => {
    const {name, value} = ev.target;
    setFormData(other => ({...other, [name]: value}));
  }
  const handleFormSubmit = (ev) => {
    ev.preventDefault();
    try{
      const user = findUser(formData.userId);
      if(user.password !== formData.password){
        throw new Error("*invalid login credentials!");
      }
      setFormData({userId: "", password: ""});
      // set jwt or session token here...
      alert("*log in successful!");
      setTimeout(() => {
        navigate("/user/dashboard");
      }, 1000);
    }catch(err){
      alert(err.message);
      setTimeout(() => {
        navigate("/user/login");
      }, 1000);
    }
  }

  return <div className="">
    <h2 className="">User Registration</h2>
    <div className="">
      <form action="" method="post" onSubmit={handleFormSubmit}>
        <div className=""><label htmlFor="userId" className="">User Id</label><input type="text" name="userId" id="userId" className="" onChange={handleInputChange} /></div>
        <div className=""><label htmlFor="password" className="">Password</label><input type="password" name="password" id="password" className="" onChange={handleInputChange} /></div>
        <div className=""><button type="submit" className="btn btn-success">Log In</button></div>
      </form>
    </div>
    <div className="">
      <p>Or</p>
      <p>
        not yet registered? <a href="/user/register">Register</a>
      </p>
    </div>
  </div>
}

export default Login;