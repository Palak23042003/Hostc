
import React from "react";
import "../index.css";
import { Link } from "react-router-dom"; 
import MyIcon from "../assets/images/header-logo6.png";

function Footer() {
  const quickLinks = [
    { name: "About Us", path: "/about" },
    { name: "Support Center", path: "/support" },
    { name: "Domain Search", path: "/domain" },
    { name: "My Account", path: "/account" },
    { name: "Contact Us", path: "/contact" },
  ];

  const usefulLinks = [
    { name: "Cloud Hosting", path: "/cloud-hosting" },
    { name: "VPS Hosting", path: "/vps-hosting" },
    { name: "Shared Hosting", path: "/shared-hosting" },
    { name: "WP Hosting", path: "/wp-hosting" },
    { name: "Web Hosting", path: "/web-hosting" },
  ];

  return (
    <footer>
      <div className="container-fluid footer py-5">
        <div className="row">
          
        
          <div className="col-lg-3">
            <div className="navbar-brand">
              <img src={MyIcon} alt="HOSTC" className="logo-img" />
            </div>
            <p className="mt-3 text-muted">
              Take control of your online presence with top-tier web hosting
              solutions. Whether you're launching your first.
            </p>
          </div>

          <div className="col-lg-2">
            <h5>Quick Links</h5>
            <ul className="list-unstyled mt-3">
              {quickLinks.map((item, index) => (
                <li key={index} className="mb-2">
                  <Link to={item.path} className="text-decoration-none text-dark">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-2">
            <h5>Useful Links</h5>
            <ul className="list-unstyled mt-3">
              {usefulLinks.map((item, index) => (
                <li key={index} className="mb-2">
                  <Link to={item.path} className="text-decoration-none text-dark">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
         
          <div className="col-lg-5">
            <h5>Newsletter</h5>
            <p>Subscribe Our Newsletter</p>
            <div className="newsletter-box d-flex align-items-center justify-content-between p-2 shadow-sm" >
              <input
                type="email"
                placeholder="nhf@gmail.com"
                className="border-0 bg-transparent w-100 px-2"
                style={{ outline: 'none' }}
              />
              <button className="btn btn-success px-0 py-2" >
                Subscribe ↗
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;