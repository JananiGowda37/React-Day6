import React from "react";

function ProductCard({ name, price, image }) {
  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card">
        <img src={image} className="card-img-top" alt={name} />
        <div className="card-body text-center">
          <h5>{name}</h5>
          <p>₹{price}</p>
          <button className="btn btn-primary btn-sm">Buy Now</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;