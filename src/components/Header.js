import {LOGO_URL} from "../utils/constant";
import {useState} from "react";
const Header =()=>{
    const [btnName,setBtnName]= useState("Login");
    return (
      <div className="header">
        <div className="logo-container">
          <img src={LOGO_URL} alt="Logo" className="logo" />
        </div>
        <div className="nav-menu">
          <ul className="nav-items">
            <li><a href="#"> Home</a></li>
            <li><a href="#about"> About</a></li>
            <li><a href="#cart">Cart</a></li>
            <li><button type="button" onClick={()=>btnName=='Login'?setBtnName('Logout'):setBtnName('Login')}>{btnName}</button></li>
          </ul>
        </div>
      </div>
  )}
  
  export default Header;