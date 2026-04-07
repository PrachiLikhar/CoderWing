import React, { useEffect, useState } from "react";
import API from "../services/api";

const Cart = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    API.get(`/cart/${localStorage.getItem("userId")}`).then((res) =>
      setItems(res.data)
    );
  }, []);

  return (
    <div>
      <h2>My Cart</h2>

      {items.map((item) => (
        <div key={item._id}>
          <p>Product ID: {item.productId}</p>
        </div>
      ))}
    </div>
  );
};

export default Cart;
