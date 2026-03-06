import React from "react";
import "../styles/About.css";
const About = () => {
  return (
    <div 
      style={{
        background: "#fff0f3",
        minHeight: "80vh",      
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px 20px",
        textAlign: "center"
      }}
    >
      <div style={{ maxWidth: "700px" }}>
        <h2 style={{ color: "#c94f7c", fontWeight: "bold", marginBottom: "20px" }}>
          About GlowSkin Essentials
        </h2>

        <p style={{ fontSize: "18px", lineHeight: "1.8" }}>
          GlowSkin Essentials provides natural and gentle skincare products
          designed to nourish and protect your skin. Our mission is to help
          everyone achieve healthy and glowing skin using safe and effective
          ingredients.
        </p>
      </div>
    </div>
  );
};

export default About;