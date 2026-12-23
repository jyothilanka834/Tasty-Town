
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-hero-content">
          <h4>WELCOME TO OUR FOOD STORE</h4>
          <h1>
            Delicious Food <br />
            Delivered With <span>Love!</span>
          </h1>
          <p>
            We bring fresh vegetables, delicious non-veg products
            and quality food items directly to your doorstep.
            Enjoy shopping with us!
          </p>
          <button>Explore Our Products</button>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious food"
          />
        </div>
      </div>

      {/* About Story */}
      <div className="about-story">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800"
            alt="Fresh food"
          />
        </div>

        <div className="about-story-content">
          <h4>ABOUT OUR COMPANY</h4>
          <h2>Your Favorite Food Shopping Destination</h2>
          <p>
            We are an online food shopping platform created
            to make your daily food shopping simple and easy.
            We provide fresh vegetables, quality meat, seafood
            and other food products.
          </p>
          <p>
            Our goal is to provide quality products at
            affordable prices with a smooth shopping experience.
            We believe that good food makes everyone happy.
          </p>
        </div>
      </div>

      {/* Mission Vision */}
      <div className="about-mission">
        <div className="about-box">
          <div className="about-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To deliver fresh, healthy and quality food products
            to every customer at affordable prices.
          </p>
        </div>

        <div className="about-box">
          <div className="about-icon">🚀</div>
          <h2>Our Vision</h2>
          <p>
            To become a trusted online food shopping platform
            for every family.
          </p>
        </div>

        <div className="about-box">
          <div className="about-icon">❤️</div>
          <h2>Our Values</h2>
          <p>
            Customer satisfaction, freshness, quality and trust
            are our biggest priorities.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="about-stats">
        <h2>Why Customers Love Us</h2>

        <div className="about-stats-grid">
          <div>
            <h1>500+</h1>
            <p>Food Products</p>
          </div>

          <div>
            <h1>1000+</h1>
            <p>Happy Customers</p>
          </div>

          <div>
            <h1>100+</h1>
            <p>Daily Orders</p>
          </div>

          <div>
            <h1>24/7</h1>
            <p>Customer Support</p>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="about-services">
        <h4>OUR SERVICES</h4>
        <h2>Why Choose Us?</h2>

        <div className="about-service-grid">

          <div className="about-service-card">
            <span>🥦</span>
            <h3>Fresh Vegetables</h3>
            <p>
              Fresh and healthy vegetables for your daily needs.
            </p>
          </div>

          <div className="about-service-card">
            <span>🍗</span>
            <h3>Quality Non-Veg</h3>
            <p>
              Quality chicken, mutton, fish and seafood products.
            </p>
          </div>

          <div className="about-service-card">
            <span>🚚</span>
            <h3>Fast Delivery</h3>
            <p>
              Convenient delivery directly to your doorstep.
            </p>
          </div>

          <div className="about-service-card">
            <span>💰</span>
            <h3>Affordable Prices</h3>
            <p>
              Quality food products at reasonable prices.
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Banner */}
      <div className="about-banner">
        <h1>Fresh Food, Happy Life!</h1>
        <p>
          Shop fresh vegetables and quality non-veg products
          with us today.
        </p>
        <button>Start Shopping</button>
      </div>

    </div>
  );
}

export default AboutUs;
