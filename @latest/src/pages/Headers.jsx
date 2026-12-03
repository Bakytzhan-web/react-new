import React  from "react";
import Img from '../assets/logo (10).png'
import "../Styles/styles.scss";

function Headers() { 
  return( 
<div className="headers">
  <img src={Img} alt="Logo" className="img" />
  <div className="conteiner">
    <a href="#"> Home</a>
    <a href="#"> Service</a>
    <a href="#"> Feature</a>
    <a href="#"> Product</a>
    <a href="#"> Testimonial</a>
    <a href="#"> FAQ</a>
  </div>
  <div className="btn">
    <button className="login">Login</button>
    <button className="Sign">Sign Up</button>
  </div>
 </div>


) 
}
export default Headers