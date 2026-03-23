 import React from "react";
import heroimg from "../assets/images/hero6-image.png";
import logog from "../assets/images/spann.svg";
import "../index.css";
import log from "../assets/images/spann.svg";
 import { Link } from "react-router-dom";
import icon1 from "../assets/images/service6-icon1.svg";
import icon2 from "../assets/images/service6-icon2.svg";
import icon3 from "../assets/images/service6-icon3.svg";


const Hero = () => {
const features = [
    {
      title: "High Speed Performance",
      desc: "Experience blazing-fast load times with our SSD-powered servers.",
      icon: icon1,
      path: "/services/high-speed"
    },
    {
      title: "Seamless Scalability",
      desc: "Easily adjust your resources as your business grows.",
      icon: icon2,
      path: "/services/scalability"
    },
    {
    title:"Robust Security",
    desc:"Protect your data with cutting-edge security features, including firewalls, encryption, vulnerability assessments.",
        icon:icon3,
        path:"/services/security"
           
  },
  {
    title:"Easy-to-Use Control Panel",
    desc:"Manage your hosting effortlessly with an intuitive dashboard designed for all skill levels from domain management.",
    icon:icon1,
    path:"/services/control-panel"
  },
  {
    title:"24/7 Expert Support",
    desc:"Manage your hosting effortlessly with an intuitive dashboard designed for all skill levels from domain management.",
    icon:icon2,
    path:"/services/support"
  },
  {
  title:"Unparalleled Uptime",
    desc:"Manage your hosting effortlessly with an intuitive dashboard designed for all skill levels from domain management.",
    icon:icon3,
    path:"/services/uptime"

  }
 
]
  

  return (
    <div className="container-fluid hero">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="main-heading text-start">
            <div className="badge-container">
              <span className="spann">
                <img src={logog} alt="icon" className="me-2" />
                CLOUD HOSTING UP TO 75% OFF
              </span>
            </div>
            <h1 className="hero-title">
              Achieve More <br /> with the Power of <br /> Cloud Hosting
            </h1>
            <p className="hero-description">
              Take your business to the next level with powerful cloud hosting{" "}
              <br className="d-none d-md-block" />
              designed for speed, security, & scalability.
            </p>
            <div className="btn-group-custom">
              <button className="btn-get-started-large but1">
                Get Started Now <span className="custom-arrow">↗</span>
              </button>
              <button className="btn-get-started-large but2">
                Explore Cloud Hosting <span className="custom-arrow">↗</span>
              </button>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="hero-img-wrapper">
            <img src={logog} alt="" className="rotating-bg-logo" />
            <img src={heroimg} alt="Hero illustration" className="img-fluid main-hero-img" />
          </div>
        </div>
      </div>

      <div className="container mt-5 pt-5">
        <div className="row text-center mb-5">
          <div className="col-lg-12 heading">
            <span className="spann">
              <img src={log} alt="icon" className="me-2" />
              OUR CLOUD SERVICE
            </span>
            <br /> <br />
            <h1>Cloud Hosting Services Tailored <br /> for Your Success</h1>
          </div>
        </div>

       <div className="container mt-5">
      <div className="row g-4">
        {features.map((item, index) => (
          <div className="col-lg-4 col-md-6" key={index}>
            <Link to={item.path} className="text-decoration-none"> 
              <div className="card h-100 border-0 shadow-sm p-4 text-center feature-card">
                <div className="icon-wrapper mb-3">
                  <div className="icon-circle mx-auto">
                    <img src={item.icon} alt={item.title} width="40" />
                  </div>
                </div>
                <h5 className="fw-bold text-dark">{item.title}</h5>
                <p className="text-muted small">{item.desc}</p>
                
                <span className="text-success fw-bold small">Learn More →</span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
            
        </div>
      </div>
 
  );
};

export default Hero;