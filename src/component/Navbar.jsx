import React from "react";
import MyIcon from "../assets/images/header-logo6.png";
import "../index.css";

const Navbar = () => {
  const navItems = [
  {
    title: "Home",
    links: ["Main Home", "Modern Home", "Classic Home"]
  },
  {
    title: "Pages",
    links: ["About Us", "Our Team", "Pricing", "FAQ"]
  },
  {
    title: "Services",
    links: ["Cloud Hosting", "Domain Names", "Security"]
  },
  {
    title: "Blogs",
    links: ["Latest News", "Tech Trends"]
  },
  {
    title: "Contact",
    links: ["Support", "Sales"]
  }
];

  return (
    <nav className="navbar navbar-expand-lg custom-nav py-3">
      <div className="container">
       
        <div className="navbar-brand">
          <img src={MyIcon} alt="HOSTC" className="logo-img" />
        </div>

       <ul className="navbar-nav ms-auto me-5 gap-4"> 
  {navItems.map((item, index) => (
    <li className="nav-item dropdown" key={index}>
      <a
        className="nav-link dropdown-toggle nav-text"
        href="#"
        data-bs-toggle="dropdown"
      >
        {item.title} 
      </a>
      
      <ul className="dropdown-menu border-0 shadow-sm custom-dropdown">
  
        {item.links.map((link, linkIndex) => (
          <li key={linkIndex}>
            <a className="dropdown-item" href="#">{link}</a>
          </li>
        ))}
      </ul>
    </li>
  ))}
</ul>

         <div className="ms-auto d-none d-lg-block">
  <button className="btn-get-started-large but1">
    Get Started Now <span className="custom-arrow">↗</span>
  </button>
</div>
        </div>
     
    </nav>
 
  );
};

export default Navbar;