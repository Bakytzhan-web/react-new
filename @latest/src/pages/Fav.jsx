import React from "react";
import Img4 from "../assets/image 18 (2).png"
import Img5 from "../assets/image 19 (1).png"
import Img6 from "../assets/image 20 (1).png"

function Fav () {
  return(
    <div className="fav2">
      <div className="fav1">
        <h1 className="text4">Caring is the new marketing</h1>
        <p className="pop3">The Nexcent blog is the best place to read about the latest membership insights,<br /> trends and more. See who's joining the community, read about how our community <br/> are increasing their membership income and lot's more.​</p>
      </div>
      <div className="card">
        <div className="card1">
          <img className="card-img" src={Img4} alt="" />
          <div className="card2">
          <h3>Creating Streamlined Safeguarding Processes with OneRen</h3>
          <a href="#" className="news-card__link">Readmore <span>→</span></a>
          </div>
        </div>
        <div className="card1">
          <img className="card-img" src={Img5} alt="" />
          <div className="card2">
          <h3>What are your safeguarding responsibilities and how can you manage them?</h3>
          <a href="#" className="news-card__link">Readmore <span>→</span></a>
          </div>
        </div>
        <div className="card1">
          <img className="card-img" src={Img6} alt="" />
          <div className="card2">
          <h3>Revamping the Membership Model with Triathlon <br/> Australia</h3>
          <a href="#" className="news-card__link">Readmore <span>→</span></a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Fav