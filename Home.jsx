import React from "react";
import "../styles/Home.css";

function Home() {
  return (
    <div>
      <section className="home-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="home-title">
                Natural Skin Care Products
              </h1>

              <p className="home-text">
                Discover gentle and effective skincare essentials that keep
                your skin healthy, glowing, and naturally beautiful.
              </p>

              <button className="btn btn-danger home-btn">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="container mt-5">

        <h2 className="section-title">Shop By Category</h2>

        <div className="row text-center">

          <div className="col-md-3">
            <div className="category-card">
              Face Wash
            </div>
          </div>

          <div className="col-md-3">
            <div className="category-card">
              Moisturizer
            </div>
          </div>

          <div className="col-md-3">
            <div className="category-card">
              Sunscreen
            </div>
          </div>

          <div className="col-md-3">
            <div className="category-card">
              Serums
            </div>
          </div>

        </div>
      </section>

<section className="container mt-5">

<h2 className="section-title">Best Sellers</h2>

<div className="best-seller-row">

<div className="col-md-3">
<div className="card product-card">
<img
src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
className="card-img-top"
alt="product"
/>
<div className="card-body text-center">
<h6>Hydrating Face Cream</h6>
<p className="price">₹599</p>
<button className="btn btn-outline-danger">Add to Cart</button>
</div>
</div>
</div>

<div className="col-md-3">
<div className="card product-card">
<img
src="https://images.unsplash.com/photo-1556228578-8c89e6adf883"
className="card-img-top"
alt="product"
/>
<div className="card-body text-center">
<h6>Vitamin C Serum</h6>
<p className="price">₹499</p>
<button className="btn btn-outline-danger">Add to Cart</button>
</div>
</div>
</div>

<div className="col-md-3">
<div className="card product-card">
<img
src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc"
className="card-img-top"
alt="product"
/>
<div className="card-body text-center">
<h6>Gentle Face Wash</h6>
<p className="price">₹299</p>
<button className="btn btn-outline-danger">Add to Cart</button>
</div>
</div>
</div>

<div className="col-md-3">
<div className="card product-card">
<img
src="https://images.unsplash.com/photo-1596462502278-27bfdc403348"
className="card-img-top"
alt="product"
/>
<div className="card-body text-center">
<h6>SPF 50 Sunscreen</h6>
<p className="price">₹399</p>
<button className="btn btn-outline-danger">Add to Cart</button>
</div>
</div>
</div>
</div>
</section>

    </div>
  );
}
export default Home;