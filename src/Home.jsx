
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [search, setSearch] = useState("");

  const categories = [
    {
      name: "Veg Dishes",
      description: "Delicious vegetarian food",
      icon: "🥗",
      path: "/veg",
      color: "#e7f6e8"
    },
    {
      name: "Non-Veg",
      description: "Tasty non-veg specials",
      icon: "🍗",
      path: "/nonveg",
      color: "#fff0e6"
    },
    {
      name: "Desserts",
      description: "Sweet treats for you",
      icon: "🍰",
      path: "/dessert",
      color: "#fff1f5"
    },
    {
      name: "My Cart",
      description: "Your selected items",
      icon: "🛒",
      path: "/cart",
      color: "#eaf1ff"
    }
  ];

  const popularItems = [
    {
      name: "Paneer Butter Masala",
      category: "Veg Dishes",
      price: "₹180",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500",
      path: "/veg"
    },
    {
      name: "Veg Biryani",
      category: "Veg Dishes",
      price: "₹150",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ9hsCts-SApRbK11UnJozGMMmzr0z3EVwNUE0fbVDZg&s=10",
      path: "/veg"
    },
    {
      name: "Chicken Biryani",
      category: "Non-Veg",
      price: "₹220",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAGb4GlhonJ7KfUeJ_xEd2nEx9BJwmtQVeXysB-9weBg&s=10",
      path: "/nonveg"
    },
    {
      name: "Chocolate Cake",
      category: "Desserts",
      price: "₹120",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
      path: "/dessert"
    }
  ];

  const filteredCategories = categories.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredItems = popularItems.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-page">

      {/* Welcome */}
      <section className="welcome-section">
        <h2>Hello, Food Lover! 👋</h2>
        <p>What would you like to eat today?</p>
      </section>

      {/* Search */}
      <div className="home-search">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search for dishes, categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button onClick={() => setSearch("")}>
            ✕
          </button>
        )}
      </div>

      {/* Banner */}
      <section className="offer-banner">

        <div className="offer-content">

          <span className="offer-tag">
            WELCOME TO TASTYTOWN
          </span>

          <h1>
            Delicious Food
            <span>Delivered With Love! ❤️</span>
          </h1>

          <p>
            Explore amazing flavours, delicious meals
            and your favourite dishes delivered
            straight to your doorstep.
          </p>

          <Link to="/veg" className="offer-button">
            Explore Our Products →
          </Link>

        </div>

        <div className="offer-emoji">
          🍱
        </div>

      </section>

      {/* Categories */}
      <section className="category-section">

        <div className="section-heading">
          <div>
            <h2>Explore Categories</h2>
            <p>Choose your favourite food</p>
          </div>
        </div>

        <div className="category-grid">

          {filteredCategories.map((item) => (
            <Link
              to={item.path}
              className="category-card"
              key={item.name}
              style={{ backgroundColor: item.color }}
            >
              <div className="category-icon">
                {item.icon}
              </div>

              <h3>{item.name}</h3>
              <p>{item.description}</p>

              <span className="category-arrow">→</span>
            </Link>
          ))}

        </div>

      </section>

      {/* Popular Dishes */}
      <section className="popular-section">

        <div className="section-heading">
          <div>
            <h2>Popular Dishes ❤️</h2>
            <p>Customer favourites just for you</p>
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className="popular-grid">

            {filteredItems.map((item) => (
              <Link
                to={item.path}
                className="popular-card"
                key={item.name}
              >

                <div className="popular-image">
                  <img src={item.image} alt={item.name} />

                  <span className="popular-label">
                    Popular
                  </span>
                </div>

                <div className="popular-details">
                  <small>{item.category}</small>
                  <h3>{item.name}</h3>

                  <div className="popular-footer">
                    <strong>{item.price}</strong>
                    <span>Explore →</span>
                  </div>
                </div>

              </Link>
            ))}

          </div>
        ) : (
          <p className="no-results">
            No matching dishes found.
          </p>
        )}

      </section>

      {/* Bottom Message */}
      <section className="fresh-message">
        <h2>Welcome to TastyTown ❤️</h2>
        <p>
          Delicious food, amazing flavours and happy moments
          with TastyTown.
        </p>
      </section>

    </div>
  );
}

export default Home;
