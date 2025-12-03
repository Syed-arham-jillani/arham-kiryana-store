import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";
import akslogo from "../src/assets/images/akslogo.png";

function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <div className="footer">
      <div className="footer-row-1">
        <button onClick={handleScrollToTop} className="footer-row-1-button">
          Back to top
        </button>
      </div>

      <div className="footer-row-2">
        <Link to="/">
          <img src={akslogo} alt="" className="footer-logo" />
        </Link>
        <p className="copyright-text">
          © 1996-2025, Arham-Kiryana-Store.com, Inc. or its affiliates
        </p>
      </div>
    </div>
  );
}

export default Footer;
