
import React from "react";

import {
  BrowserRouter,
  NavLink,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Dessert from "./Dessert";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import Register from "./Register";
import Login from "./Login";

import { useSelector } from "react-redux";
import "./App.css";

function App() {

  const cartItems = useSelector(
    globalState => globalState.cart
  );

  let user = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  let logoutLogics = () => {

    // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();

  };

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* Main Header */}

        <header className="app-header">

          <NavLink to="/home" className="brand">

            <h1>
              Tasty<span>Town</span> 🍽️
            </h1>

            <p>YOUR FOOD, YOUR HAPPINESS</p>

          </NavLink>

          <div className="delivery-location">

            <span className="location-icon">📍</span>

            {user && (
              <>
                <span>Welcome {user.email}</span>

                <button onClick={logoutLogics}>
                  Logout
                </button>
              </>
            )}

            <div>

              <small>DELIVERING TO</small>

              <strong>Hyderabad, Telangana</strong>

            </div>

            <span>⌄</span>

          </div>

          <NavLink to="/cart" className="header-cart">

            🛒

            <span>{cartItems.length}</span>

          </NavLink>

        </header>


        {/* Top Navigation */}

        <nav className="top-navigation">

          <NavLink to="/home" className="top-link">
            Home
          </NavLink>

          <NavLink to="/veg" className="top-link">
            🥗 Veg
          </NavLink>

          <NavLink to="/nonveg" className="top-link">
            🍗 Non-Veg
          </NavLink>

          <NavLink to="/dessert" className="top-link">
            🍰 Desserts
          </NavLink>

          <NavLink to="/register" className="top-link">
            Register
          </NavLink>

          {/* Login beside Register */}

          <NavLink to="/login" className="top-link">
            Login
          </NavLink>

          <NavLink to="/cart" className="top-link">
            🛒 Cart ({cartItems.length})
          </NavLink>

          <NavLink to="/aboutus" className="top-link">
            About
          </NavLink>

        </nav>


        {/* Page Content */}

        <main className="main-content">

          <Routes>

            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route
              path="/home"
              element={<Home />}
            />

            <Route
              path="/veg"
              element={<Veg />}
            />

            <Route
              path="/nonveg"
              element={<NonVeg />}
            />

            <Route
              path="/dessert"
              element={<Dessert />}
            />

            <Route
              path="/aboutus"
              element={<AboutUs />}
            />

            <Route
              path="/cart"
              element={<Cart />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
