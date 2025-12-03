import React from "react";
import "./home.css";
import Product from "./Product";
import BannerSlider from "./BannerSlider";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import atta from "../src/assets/images/atta.jpg";
import BabyCream from "../src/assets/images/BabyCream.jpg";
import BabyPowder from "../src/assets/images/BabyPowder.jpg";
import BabyShampoo from "../src/assets/images/BabyShampoo.jpg";
import BabyWipes from "../src/assets/images/BabyWipes.jpg";
import BeardOil from "../src/assets/images/BeardOil.jpg";
import LipBalm from "../src/assets/images/LipBalm.jpg";
import Moisturizer from "../src/assets/images/Moisturizer.jpg";
import LakmeFacewash from "../src/assets/images/LakmeFacewash.jpg";
import MensFaceWash from "../src/assets/images/MensFaceWash.jpg";

function Home() {
  return (
    <div className="home">
      <div className="home-container">
        <BannerSlider />

        <div className="home-row">
          <Product
            id="111"
            title="Best Quality Chakki Atta 10KG"
            price={1000}
            rating={4}
            image={atta}
          />
          <Product
            id="2341"
            title="Mama Earth Baby Cream"
            price={800}
            rating={2}
            image={BabyCream}
          />
          <Product
            id="2342"
            title="Mama Earth Baby Powder"
            price={500}
            rating={5}
            image={BabyPowder}
          />
          <Product
            id="2343"
            title="Johnsons Baby Shampoo"
            price={400}
            rating={2}
            image={BabyShampoo}
          />
        </div>
        <div className="home-row">
          <Product
            id="123"
            title="Baby Wipes for babies that are babies for real"
            price={300}
            rating={3}
            image={BabyWipes}
          />
          <Product
            id="234"
            title="Beard Oil for Men. Brings your manhood to life"
            price={1000}
            rating={4}
            image={BeardOil}
          />
        </div>

        <div className="home-row">
          <Product
            id="235"
            title="Nivia Lip Balm. Make your lips PINK and SHINNY"
            price={500}
            rating={5}
            image={LipBalm}
          />
          <Product
            id="232"
            title="Nivia Moisturizer. Brings your skin to life"
            price={1000}
            rating={4}
            image={Moisturizer}
          />
          <Product
            id="237"
            title="Lakme Facewash for Men and Women and all other 128+ genders"
            price={800}
            rating={3}
            image={LakmeFacewash}
          />
        </div>

        <div className="home-row">
          <Product
            id="231"
            title="Pond's Men Facewash. Removes polution and dirt"
            price={1200}
            rating={5}
            image={MensFaceWash}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
