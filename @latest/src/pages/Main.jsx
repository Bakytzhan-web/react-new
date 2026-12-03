import React from "react";
import Img1 from "../assets/Illustration (1).png"
import Img2 from "../assets/Clients Logos (1).png"
function Main() {
  return (
    <div className="main">
      <div className="main2">
        <div className="main1">
          <h1 id="text" className="text">Lessons and insights <br/> <span>from 8 year</span></h1>
          <p className="pop">Where to grow your business as a photographer: site or social media?</p>
          <button className="btn1">Register</button>
        </div>
        < img  className="img1" src={Img1} alt="#" />
        </div>
        <div className="text2">
          <div className="text3">
          <h1 class="Clients">Our Clients</h1>
          <p className="pop2">We have been working with some Fortune 500+ clients</p>
        </div>
        <img src={Img2} alt="#" />
        </div>
    </div>
    
  
  );
}
export  default Main
