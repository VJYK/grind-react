import {LOGO_URL} from "../utils/constant";
import {useState} from "react";
import {Link} from "react-router-dom";
const Header =()=>{
    const [btnName,setBtnName]= useState("Login");
    return (
      <div className="header">
        <div className="logo-container">
          <img src={LOGO_URL} alt="Logo" className="logo" />
        </div>
        <div className="nav-menu">
          <ul className="nav-items">
            <li><Link to="/"> Home</Link></li>
            <li><Link to="/about"> About</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/instamart">Instamart</Link></li>
            <li><button type="button" onClick={()=>btnName=='Login'?setBtnName('Logout'):setBtnName('Login')}>{btnName}</button></li>
          </ul>
        </div>
      </div>
  )}
  
  export default Header;