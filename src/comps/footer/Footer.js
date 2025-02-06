import React, { useEffect } from "react";
import "./Footer.scss";
import logo from "../../assets/acelogo-w.webp";
import { IoMailSharp } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa";
function Footer() {
  const gotoTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  const countryName = localStorage.getItem("country");

  
  useEffect(() => {
    window.addEventListener("scroll", gotoTop);

    return window.removeEventListener("scroll", gotoTop);
  }, []);

  return (
    <>
      {/* before footer */}

      <div className="before_footer parent" id="contactus">
        <div className="before_footer_cont container">
          <div className="before_left">
            <h3>Contact Us</h3>
          </div>
          <div className="before_right">
          {countryName === "India" &&  <a href="tel:+918298290078">
              <span className="icons">
                <FaPhone />
              </span>
              +91 82982 90078
            </a>}
          {countryName === "UK" &&  <a href="tel:+4402034113999">
              <span className="icons">
                <FaPhone />
              </span>
              +44 02034113999
            </a>}
            
            <a href="mailto:info@axonichealth.com">
              <span className="icons">
                <IoMailSharp />
              </span>
              info@axonichealth.com
            </a>
          </div>
        </div>
      </div>

      {/* footer  */}

      <div className="footer-parent parent">
        <div className="footer-cont container">
          <div className="first-box">
            <div className="left-f">
              <img src={logo} alt="" />
            </div>
            <div className="right-f">
              <ul className="list">
                <li>
                  <Link to="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <a href="/term_conditions">Terms And Conditions</a>
                </li>
                <li>
                  <a href="/refund_policy">Refund Policy</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="second-box">
            <div className="l-bottom">
              <p>ⓒAxonic Health</p>
            </div>

          </div>
      </div>
     
      <div className="pagetotop">
        <div className="arrowbtn" onClick={gotoTop}>
          <FaArrowUp />
          
        </div>
      </div>
    </>
  );
}

export default Footer;
