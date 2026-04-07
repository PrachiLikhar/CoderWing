import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products").then((res) => setProducts(res.data));
  }, []);

  const addToCart = async (id) => {
    await API.post("/cart/add", {
      userId: localStorage.getItem("userId"),
      productId: id,
    });
    alert("Added to cart");
  };

  return (
    <>
      <Navbar />

      {/* 🔥 Top Banner */}
      <div className="bg-black text-white text-center py-2 text-sm">
        Summer Sale For All Items — Free Express Delivery 🚚
      </div>

      <div className="flex">
        {/* 🔹 Sidebar */}
        <div className="w-1/5 p-5 border-r">
          <ul className="space-y-3 text-gray-700">
            <li>📱 Electronics</li>
            <li>👕 Fashion</li>
            <li>🏠 Home & Lifestyle</li>
            <li>💊 Medicine</li>
            <li>⚽ Sports</li>
            <li>🍼 Baby Products</li>
            <li>🍔 Groceries</li>
          </ul>
        </div>

        {/* 🔹 Main Content */}
        <div className="w-4/5 p-5">
          {/* 🔥 Hero Section */}
          <div className="bg-black text-white p-10 rounded-xl flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold mb-3">Up to 10% off Voucher</h2>
              <button className="bg-white text-black px-4 py-2 rounded">
                Shop Now
              </button>
            </div>

            <img
              src="https://via.placeholder.com/250"
              alt="banner"
              className="rounded"
            />
          </div>

          {/* 🔥 Flash Sales */}
          <div className="mt-10">
            <h2 className="text-xl font-bold mb-5 text-red-500">
              🔥 Flash Sales
            </h2>

            <div className="grid grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  addToCart={addToCart}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
