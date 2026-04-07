import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    category: "",
  });

  const handleAddProduct = async () => {
    try {
      await API.post("/products/add", product);
      alert("Product Added ✅");
      navigate("/");
    } catch (err) {
      alert("Error adding product ❌");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* Card */}
      <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Add New Product</h2>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Product Name"
            className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
            onChange={(e) => setProduct({ ...product, name: e.target.value })}
          />

          <input
            type="number"
            placeholder="Price"
            className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
            onChange={(e) => setProduct({ ...product, price: e.target.value })}
          />

          <input
            type="text"
            placeholder="Image URL"
            className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
            onChange={(e) => setProduct({ ...product, image: e.target.value })}
          />

          <input
            type="text"
            placeholder="Category"
            className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
            onChange={(e) =>
              setProduct({ ...product, category: e.target.value })
            }
          />
        </div>

        <button
          onClick={handleAddProduct}
          className="w-full bg-black text-white py-2 rounded-lg mt-6 hover:bg-gray-800"
        >
          Add Product
        </button>
      </div>
    </div>
  );
};

export default AddProduct;
