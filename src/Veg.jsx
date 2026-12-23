
import React from "react";
import "./Veg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function Veg() {

  const vegetables = [
    {
      id: 1,
      name: "Paneer Butter Masala",
      price: 180,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      id: 2,
      name: "Veg Biryani",
      price: 150,
      quantity: "1 Plate",
      image: "https://herkitchenstories.com/wp-content/uploads/2025/03/drivexmidjourney_Flavorful_Vegetable_Biryani_Recipe_Amateur_pho_8f9f303c-75d1-4b34-aea5-8a265cbaf5c3.webp"
    },
    {
      id: 3,
      name: "Masala Dosa",
      price: 80,
      quantity: "1 Plate",
      image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/masala-dosa-recipe.jpg"
    },
    {
      id: 4,
      name: "Veg Fried Rice",
      price: 130,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
      id: 5,
      name: "Chole Bhature",
      price: 120,
      quantity: "1 Plate",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-1_d0RDorLVeTEgDNTJnB-5BPkjSlvemo-SAfIgMfmfWxVGO-VSymL2H5&s=10"
    },
    {
      id: 6,
      name: "Veg Manchurian",
      price: 140,
      quantity: "1 Plate",
      image: "https://temptingtreat.com/wp-content/uploads/2025/02/manchurian-with-product-p1-2.jpg"
    },
    {
      id: 7,
      name: "Palak Paneer",
      price: 160,
      quantity: "1 Plate",
      image: "https://sarahsvegankitchen.com/wp-content/uploads/2025/01/Palak-Tofu-7.jpg"
    },
    {
      id: 8,
      name: "Aloo Paratha",
      price: 70,
      quantity: "2 Pieces",
      image: "https://organicmandya.com/cdn/shop/files/recipe-aloo-paratha-v1.jpg?crop=center&height=900&v=1794238138&width=1200"
    },
    {
      id: 9,
      name: "Pav Bhaji",
      price: 100,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500"
    },
    {
      id: 10,
      name: "Veg Noodles",
      price: 120,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500"
    },
    {
      id: 11,
      name: "Mushroom Masala",
      price: 170,
      quantity: "1 Plate",
      image: "https://myfoodstory.com/wp-content/uploads/2021/04/Matar-Mushroom-Masala-4-500x500.jpg"
    },
    {
      id: 12,
      name: "Idli Sambar",
      price: 60,
      quantity: "2 Pieces",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzpyO2cVBI1ONdMvYsXjk_N0Tct2RYvj7GjCy8xQWemQ&s"
    },
    {
      id: 13,
      name: "Veg Pulao",
      price: 130,
      quantity: "1 Plate",
      image: "data:image/jpeg;base64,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"
    },
    {
      id: 14,
      name: "Malai Kofta",
      price: 180,
      quantity: "1 Plate",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW6kOq18_bsrL3dOahot59RgjHETqXChyB9cMLnmxgaYXu88I3ZYISHHY&s=10"
    },
    {
      id: 15,
      name: "Veg Pizza",
      price: 200,
      quantity: "1 Pizza",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
      id: 16,
      name: "Hakka Noodles",
      price: 140,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500"
    },
    {
      id: 17,
      name: "Gobi Manchurian",
      price: 130,
      quantity: "1 Plate",
      image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/gobi-manchurian-cauliflower-manchurian.jpg"
    },
    {
      id: 18,
      name: "Dal Makhani",
      price: 150,
      quantity: "1 Plate",
      image: "https://www.funfoodfrolic.com/wp-content/uploads/2023/04/Dal-Makhani-Blog.jpg"
    },
    {
      id: 19,
      name: "Veg Sandwich",
      price: 90,
      quantity: "2 Pieces",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
      id: 20,
      name: "Paneer Tikka",
      price: 190,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500"
    }
  ];

  const dispatch = useDispatch();

  return (
    <div className="veg-container">

      <ToastContainer position="top-center" autoClose={3000} />

      <h1 className="veg-heading">Delicious Veg Dishes</h1>
      <p className="veg-subheading">
        Freshly prepared vegetarian favourites, just for you!
      </p>

      <div className="veg-grid">

        {vegetables.map((item) => (

          <div className="veg-card" key={item.id}>

            <div className="veg-image">
              <img src={item.image} alt={item.name} />
              <span className="fresh-badge">Veg</span>
            </div>

            <div className="veg-details">

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>

              <div className="veg-footer">

                <h3>₹{item.price}</h3>

                <button
                  onClick={() => {
                    dispatch(addToCart(item));
                    toast.success(
                      `${item.name} added to cart successfully!`
                    );
                  }}
                >
                  Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Veg;
