import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

const [open,setOpen] = useState(false);

  return (
    <nav className="navbar custom-navbar">
      <div className="container navbar-container">

        <h3 className="logo">GlowSkin</h3>

        <div className="nav-right">

          <Link to="/">Home</Link>
          <Link to="/product">Products</Link>
          <Link to="/about">About</Link>

          <input
            type="text"
            placeholder="Search products..."
            className="search-box"
          />

      
          <div className="profile-menu">
            <i
              className="bi bi-person-circle profile-icon"
              onClick={()=>setOpen(!open)}
            ></i>

            {open && (
              <div className="dropdown-menu show">

                <Link to="/orders" className="dropdown-item">
                Your Orders
                </Link>

                <Link to="/wishlist" className="dropdown-item">
                Wishlist
                </Link>

                <Link to="/feedback" className="dropdown-item">
                Feedback
                </Link>

              </div>
            )}

          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;