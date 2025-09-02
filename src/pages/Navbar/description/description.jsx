import React from "react";
import "./description.css";

const description = () => {
  return (
    <div className="description">
      <div className="img-container">
        <img
          src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666553/e0a49389a8921faee20a9e43fb6b06f3e7d3015d_fiqt0a.png"
          alt="image"
          className="img"
        />
      </div>
      <div>
        <h1>Manuka Honey</h1>
        <h3>UMF 24+</h3>
        <h3>MGO 1122+</h3>
        <div>
          <p>The OPtimiser</p>
          <p>825 REVIEWS</p>
        </div>
        <p className="desc">
          For those times in life when quality comes first. This pure UMF™ 24+
          Manuka Honey is powerfully active, sourced from wild and rugged
          locations around Aotearoa New Zealand and great for almost all uses.
          It has a full, delicious flavour and your body will love you for it.
        </p>
        <div className="icons">
          <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666554/091bee2154df16d16ed70217774440bf225f2900_pq49s5.png" alt="" className="icon"/>
          <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666554/b70a6f585ec0a964285e98003337d6ec3752867c_puin5z.png" alt="" className="icon"/>
          <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666554/8c97517d9ebbd3a76cb0f638e2c795fd65e3a277_itnthd.png" alt="" className="icon"/>
          <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666554/2c2fd2a45d55be2cd951d8759843038f01211cd5_obnmhp.png" alt="" className="icon"/>
          <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666554/4988d44823061da38da9b65e1479dcdbc959917d_encedm.png" alt="" className="icon"/>
          <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666553/783e7711502694fd9e1b70bbd66f02804411f849_igvdnk.png" alt="" className="icon"/>
        </div>
      </div>
    </div>
  );
};

export default description;
