
import { useState } from "react";
import "./Newsletter.scss";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const Newsletter = () => {

    const [email,setEmail] = useState("")

    const handleChange = (e) => {
       setEmail( e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const emailSubmitted = email
        console.log(emailSubmitted)
    }

  return (
    <div>
      <div className="newsletter-section">
        <div className="newsletter-content">
          <span className="small-text">newsletter</span>
          <span className="big-text">sign up for latest updates and offers</span>
          <form className="form">
            <input onSubmit={handleSubmit} type="email" placeholder="Email Address" />
            <button onClick={(e)=>handleChange(e)}>Subscribe</button>
          </form>
          <div className="text">
            Will be used in accordance with our privacy policy
          </div>

           <div className="social-icons">
            <div className="icon">
              <Link to={`https://facebook.com/aryavarta-trips`}>
              <FaFacebook />
            </Link>
            </div>
            <div className="icon">
            <Link to={`https://tweeter.com/aryavarta-trips`}>
              <FaTwitter />
              </Link>
            </div>
            <div className="icon">
            <Link to={`https://instagram.com/aryavarta-trips`}>
              <FaInstagram />
              </Link>
            </div>
            <div className="icon">
            <Link to={`https://linkedin.com/aryavarta-trips`}>
              <FaLinkedin />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Newsletter;
