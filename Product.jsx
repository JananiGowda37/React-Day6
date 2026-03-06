import React from "react";
import ProductCard from "./ProductCard";

function Product() {
  const products = [
    { name: "Face Wash", price: 299, image: "https://tse1.mm.bing.net/th/id/OIP.7ARDPwBm8V-oa5rEbFNmYAHaFS?pid=Api&P=0&h=180" },
    { name: "Moisturizer", price: 499, image: "https://i.pinimg.com/736x/66/68/55/6668559cf5e9440196c9282cc37e912f.jpg" },
    { name: "Sunscreen", price: 399, image: "https://tse1.mm.bing.net/th/id/OIP.72rIYe4IOP_UNs22pzFNdgHaE8?pid=Api&P=0&h=180" },
    { name: "Serum", price: 599, image: "https://tse1.mm.bing.net/th/id/OIP.4MzNf6n4Z1olZqgQ3GKVhwHaNK?pid=Api&P=0&h=180" }
  ];

  return (
    <div className="container mt-5">
      <h2 style={{ textAlign: "center", color: "#c94f7c", marginBottom: "30px" }}>Our Products</h2>
      <div className="row">
        {products.map((p, index) => (
          <ProductCard 
          key={index} 
          name={p.name} 
          price={p.price} 
          image={p.image} 
          />
        ))}
      </div>
    </div>
  );
}

export default Product;