import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./BannerSlider.css";
import Babycareproducts from "../src/assets/images/Babycareproducts.jpg";
import Bestdealsonfruitsandvegetables from "../src/assets/images/Bestdealsonfruitsandvegetables.png";
import Bestdeals from "../src/assets/images/Bestdeals.png";

const CustomPrevArrow = (props) => {
  const { className, onClick } = props;
  return (
    <div className={`${className} custom-prev-arrow`} onClick={onClick}>
      &lt;
    </div>
  );
};

const CustomNextArrow = (props) => {
  const { className, onClick } = props;
  return (
    <div className={`${className} custom-next-arrow`} onClick={onClick}>
      &gt;
    </div>
  );
};

const BannerSlider = () => {
  const settings = {
    dots: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: false,
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
          <img src={Babycareproducts} alt="" />
        </div>
        <div>
          <img src={Bestdealsonfruitsandvegetables} alt="" />
        </div>
        <div>
          <img src={Bestdeals} alt="" />
        </div>
        <div>
          <img
            src={"https://m.media-amazon.com/images/I/61lwJy4B8PL._SX3000_.jpg"}
            alt=""
          />
        </div>
      </Slider>
    </div>
  );
};

export default BannerSlider;
