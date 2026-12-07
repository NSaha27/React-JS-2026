import { NavLink } from "react-router-dom";
import style from "./layout.module.css";

function Navbar(){
  return <nav className={style["navbar"]}>
    <h2 className="">React-Router</h2>
    <ul className={style["navbar-nav"]}>
      <li className={style["nav-item"]}><NavLink to="/" className={({isActive}) => `${style["nav-link"]} ${ isActive ? style["active"] : undefined}`} end>Home</NavLink></li>
      <li className={style["nav-item"]}><NavLink to="/about" className={({isActive}) => `${style["nav-link"]} ${isActive ? style["active"] : undefined}`} end>About Us</NavLink></li>
      <li className={style["nav-item"]}><NavLink to="/products" className={({isActive}) => `${style["nav-link"]} ${isActive ? style["active"] : undefined}`} end>Products</NavLink></li>
      <li className={style["nav-item"]}><NavLink to="/user/login" className={({isActive}) => `${style["nav-link"]} ${isActive ? style["active"] : undefined}`} end>Login / Register</NavLink></li>
    </ul>
  </nav>
}

export default Navbar;