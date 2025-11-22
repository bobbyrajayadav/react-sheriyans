import React from "react";

// const Navbar = ()=>
const Navbar = ()=> {
  return (
    <nav className="navbar">
      {/* Left Section - Logo */}
      <div className="navbar-left">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135673.png"
          alt="JobPortal Logo"
          className="logo"
        />
        <h2 className="brand-name">TechHire</h2>
      </div>

      {/* Middle Section - Nav Links */}
      <ul className="nav-links">
        <li>Home</li>
        <li>Jobs</li>
        <li>Companies</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      {/* Right Section - Buttons */}
      <div className="navbar-right">
        <button className="btn login-btn">Login</button>
        <button className="btn signup-btn">Sign Up</button>
      </div>
    </nav>
  );
}

export default Navbar
