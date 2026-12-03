import React from "react";
import Img7 from '../assets/Logo.png'
import Img11 from '../assets/Social Icons.png' 
import Img12 from '../assets/Social Icons (1).png' 
import Img13 from '../assets/Social Icons (2).png' 
import Img14 from '../assets/Social Icons (3).png' 
function Footer(){
  return(
    <div className="footer">
      <div className="footer-next">
        <div className="footer-text">
          <h1 className="footer-h">Pellentesque suscipit <br/> fringilla libero eu.</h1>
        </div>
        <button className="footer-btn">Get a Demo <span id="span">→</span></button>
      </div>
      <div className="footer-nav">
        <div className="footer-link1">
            <img src={Img7} alt="#" />
          <p id="text">Copyright © 2020 Nexcent ltd.<br />All rights reserved</p>
          <div className="footer-logo">
            <img src={Img11} alt="#" />
            <img src={Img12} alt="#" />
            <img src={Img13} alt="#" />
            <img src={Img14} alt="#" />
          </div>
        </div>
        <div className="footer-link2">
          <div className="footer-nav1"> 
              <h3 id="footer-name">Company</h3>
            <div className="footer-a">
                 <a id="footer" href="#">About us</a>
                 <a id="footer"  href="#">Blog</a>
                 <a id="footer"  href="#">Contact us</a>
                 <a id="footer"  href="#">Pricing</a>
                 <a id="footer"  href="#">Testimonials</a>
              </div>
          </div>
          <div className="footer-nav2">
              <h3 id="footer-name">Support</h3>
            <div className="footer-a">
              <a id="footer"  href="#">Help center</a>
              <a id="footer"  href="#">Terms of service</a>
              <a id="footer"  href="#">Legal</a>
              <a id="footer"  href="#">Privacy policy</a>
              <a id="footer"  href="#">Status</a>
            </div>
         </div>
         <div className="footer-nav3">
              <h3 id="footer-name">Stay up to date</h3>
              <input type="email" placeholder="Your email address " />
           </div>
            </div>
          </div>
        </div>
  )
}

export default Footer