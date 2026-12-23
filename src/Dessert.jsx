
import React from "react";
import "./Dessert.css";

import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const desserts = [
  { id: 1, name: "Chocolate Cake", quantity: "500 g", price: 180, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
  { id: 2, name: "Strawberry Cake", quantity: "500 g", price: 220, image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500" },
  { id: 3, name: "Chocolate Brownie", quantity: "250 g", price: 150, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
  { id: 4, name: "Vanilla Ice Cream", quantity: "500 ml", price: 120, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
  { id: 5, name: "Chocolate Donuts", quantity: "2 pcs", price: 100, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
  { id: 6, name: "Macarons", quantity: "6 pcs", price: 180, image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500" },
  { id: 7, name: "Belgian Waffles", quantity: "2 pcs", price: 160, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500" },
  { id: 8, name: "Pancakes", quantity: "3 pcs", price: 140, image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500" },
  { id: 9, name: "Cupcakes", quantity: "2 pcs", price: 100, image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" },
  { id: 10, name: "Tiramisu", quantity: "250 g", price: 200, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500" },
  { id: 11, name: "Fruit Tart", quantity: "250 g", price: 170, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
  { id: 12, name: "Red Velvet Cake", quantity: "500 g", price: 250, image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=500" },
  { id: 13, name: "Churros", quantity: "5 pcs", price: 130, image: "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=500" },
  { id: 14, name: "Gulab Jamun", quantity: "6 pcs", price: 90, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUrJ5KI1M5mYtEof4PK8Zi5vLS-_vYtsBlWXChoO7Bdw&s=10" },
  { id: 15, name: "Rasmalai", quantity: "4 pcs", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU9nSQ9tcJidJz-ZOFF_fvBfU3jhLsuXG9GJfCye2dEg&s=10" },
  { id: 16, name: "Chocolate Pudding", quantity: "200 g", price: 110, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
  { id: 17, name: "Chocolate Mousse", quantity: "200 g", price: 160, image: "https://www.recipetineats.com/tachyon/2018/09/Chocolate-Mousse_9.jpg?resize=900%2C1125&zoom=0.72" },
  { id: 18, name: "Apple Pie", quantity: "300 g", price: 180, image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=500" },
  { id: 19, name: "Ice Cream Sundae", quantity: "250 ml", price: 150, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500" },
  { id: 20, name: "Fruit Salad", quantity: "300 g", price: 120, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500" }
];

function Dessert() {

  // Connect to Redux Store
  const dispatch = useDispatch();

  // Get cart items from the main Redux cart
  const cartItems = useSelector(
    globalState => globalState.cart
  );

  // Add Dessert to Cart
  const handleAddToCart = (dessert) => {

    dispatch(addToCart(dessert));

    toast.success(
      `${dessert.name} added to cart successfully!`
    );

  };

  // Calculate total cart quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.count || 1),
    0
  );

  return (
    <div className="dessert-container">

      {/* Toast Notification */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
      />

      {/* Dessert Header */}
      <div className="dessert-top">

        <div>
          <h1>Fresh Desserts 🍰</h1>

          <p>
            Delicious sweets and desserts delivered to your doorstep
          </p>
        </div>

        {/* Cart Count */}
        <div className="dessert-cart">
          🛒 Cart: {cartCount} items
        </div>

      </div>

      {/* Dessert Products */}
      <div className="dessert-grid">

        {desserts.map((dessert) => (

          <div className="dessert-card" key={dessert.id}>

            <img
              src={dessert.image}
              alt={dessert.name}
            />

            <h2>{dessert.name}</h2>

            <p className="dessert-quantity">
              {dessert.quantity}
            </p>

            <div className="dessert-bottom">

              <strong>₹{dessert.price}</strong>

              <button
                onClick={() => handleAddToCart(dessert)}
              >
                ADD
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dessert;
