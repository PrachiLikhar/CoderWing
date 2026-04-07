import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition">
      {/* Discount Badge */}
      <span className="bg-red-500 text-white px-2 py-1 text-xs rounded">
        -20%
      </span>

      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover mt-2"
      />

      <h2 className="mt-2 font-semibold">{product.name}</h2>

      <div className="flex items-center gap-2">
        <p className="text-red-500 font-bold">₹{product.price}</p>
        <p className="line-through text-gray-400">₹{product.price + 200}</p>
      </div>

      <button
        onClick={() => addToCart(product._id)}
        className="mt-3 w-full bg-black text-white py-2 rounded hover:bg-gray-800"
      >
        Add To Cart
      </button>
    </div>
  );
};

export default ProductCard;
