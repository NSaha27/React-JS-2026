import { useContext, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { UserContext } from "../Contexts/UserContext";

function Register(){
  const [formData, setFormData] = useState({name: "", address: "", phone: "", email: "", password: "", confirmPassword: ""});
  const {addUser} = useContext(UserContext);
  const navigate = useNavigate();

  const handleInputChange = (ev) => {
    const {name, value} = ev.target;
    setFormData(other => ({...other, [name]: value}));
  }
  const handleFormSubmit = (ev) => {
    ev.preventDefault();
    try{
      const userId = addUser(formData);
      setFormData({name: "", address: "", phone: "", email: "", password: "", confirmPassword: ""});
      alert(`*success! user registered, your user Id is "${userId}"`);
      setTimeout(() => {
        navigate("/user/login");
      }, 1000);
    }catch(err){
      alert(err.message);
      setTimeout(() => {
        navigate("/user/register");
      }, 1000);
    }
  }

  return <div className="">
    <h2 className="">User Registration</h2>
    <div className="">
      <form action="" method="post" onSubmit={handleFormSubmit}>
        <div className=""><label htmlFor="name" className="">Name</label><input type="text" name="name" id="name" className="" onChange={handleInputChange} /></div>
        <div className=""><label htmlFor="address" className="">Address</label><textarea name="address" id="address" className="" rows={10} cols={30} onChange={handleInputChange}></textarea></div>
        <div className=""><label htmlFor="phone" className="">Phone</label><input type="text" name="phone" id="phone" className="" onChange={handleInputChange} /></div>
        <div className=""><label htmlFor="email" className="">Email</label><input type="email" name="email" id="email" className="" onChange={handleInputChange} /></div>
        <div className=""><label htmlFor="password" className="">Password</label><input type="password" name="password" id="password" className="" onChange={handleInputChange} /></div>
        <div className=""><label htmlFor="confirm-password" className="">Confirm Password</label><input type="password" name="confirmPassword" id="confirm-password" className="" onChange={handleInputChange} /></div>
        <div className=""><button type="submit" className="btn btn-success">Register</button></div>
      </form>
    </div>
    <div className="">
      <p>Or</p>
      <p>
        already registered? <a href="/user/login">Log In</a>
      </p>
    </div>
  </div>
}

export default Register;