import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      {/* 🔥 TOP BLACK BAR */}
      <div className="bg-black text-white text-center py-2 text-sm">
        Summer Sale For All Items — Free Express Delivery 🚚
      </div>

      {/* 🔹 MAIN NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-md">
        {/* Logo */}
        <h1
          className="text-2xl font-bold cursor-pointer"
          onClick={() => navigate("/")}
        >
          ElectroMart ⚡
        </h1>

        {/* Menu Links */}
        <div className="flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-black">
            Home
          </Link>
          <Link to="/" className="hover:text-black">
            Contact
          </Link>
          <Link to="/" className="hover:text-black">
            About
          </Link>
          <Link to="/add-product" className="hover:text-black">
            Add Product
          </Link>
          <Link to="/register" className="hover:text-black">
            Sign Up
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5">
          {/* 🔍 Search Box */}
          <input
            type="text"
            placeholder="What are you looking for?"
            className="border px-4 py-1 rounded-md text-sm outline-none"
          />

          {/* ❤️ Wishlist */}
          <span className="text-xl cursor-pointer">❤️</span>

          {/* 🛒 Cart */}
          <span
            className="text-xl cursor-pointer"
            onClick={() => navigate("/cart")}
          >
            🛒
          </span>

          {/* 👤 User */}
          <button
            onClick={logout}
            className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
