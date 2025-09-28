import React from "react";
import { Routes, Route } from "react-router-dom";
import Success from "./pages/success";
import Cancel from "./pages/cancel";

import ProductCard from "./components/ProductCard"; // Make sure this file exists

const App = () => {
  const products = [
    {
      name: "React T-Shirt",
      image:
        "https://thinkgis.in/cdn/shop/files/mockup-of-a-t-shirt-hanging-against-a-solid-background-26878_1_7feecd71-bbab-4621-ba33-1398f4bd8c26.png?v=1753192122",
      price: 20,
    },
    {
      name: "Node.js T-Shirt",
      image:
        "https://merchshop.in/wp-content/uploads/2019/10/NodeJS-Javascript-t-shirt-black.jpg",
      price: 25,
    },
    {
      name: "Dynamic Programming T-Shirt",
      image:
        "https://www.dudeme.in/cdn/shop/products/Programmer-life-BLACK.jpg?v=1661840058&width=600",
      price: 30,
    },
    {
      name: "Python T-Shirt",
      image:
        "https://merchshop.in/wp-content/uploads/2019/06/Computer-Programming-Language-Python-t-shirt-maroon.jpg",
      price: 22,
    },
    {
      name: "JavaScript Tee",
      image:
        "https://merchshop.in/wp-content/uploads/2019/06/javascript-developer-t-shirt-royal-blue.jpg",
      price: 18,
    },
    {
      name: "CSS Art Shirt",
      image:
        "https://m.media-amazon.com/images/I/81PvZws-RGL._UY350_.jpg",
      price: 28,
    },
  ];

  return (
    <Routes>
      {/* Home Route with Product Listing */}
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-gray-100 flex flex-col items-center py-12">
            <header className="w-full flex justify-center mb-10">
              <div className="max-w-6xl w-full px-6">
                <h1 className="text-5xl font-extrabold text-gray-900 text-center store-title">
                  Stripe Store
                </h1>
                <p className="text-center text-gray-600 mt-2">
                  Hand-picked developer merch — smooth checkout with Stripe.
                </p>
              </div>
            </header>

            <div className="max-w-6xl w-full px-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product, index) => (
                  <ProductCard key={index} product={product} />
                ))}
              </div>
            </div>
          </div>
        }
      />

      {/* Success and Cancel Routes */}
      <Route path="/success" element={<Success />} />
      <Route path="/cancel" element={<Cancel />} />
    </Routes>
  );
};

export default App;
