import React from "react";

function Footer() {
  return (
    <footer style={{background:"#222",color:"white",padding:"40px 0",marginTop:"50px"}}>

      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h4 style={{color:"#ff4d94"}}>GlowSkin</h4>
            <p>
              Discover premium skincare products designed to
              nourish, protect, and enhance your natural beauty.
            </p>
          </div>

          <div className="col-md-4">
            <h5>Follow Us</h5>

            <i className="bi bi-facebook" style={{fontSize:"20px",marginRight:"10px"}}></i>
            <i className="bi bi-instagram" style={{fontSize:"20px",marginRight:"10px"}}></i>
            <i className="bi bi-twitter" style={{fontSize:"20px"}}></i>

            <p style={{marginTop:"15px"}}>© 2026 GlowSkin Essentials</p>

          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;