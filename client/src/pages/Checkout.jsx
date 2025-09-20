import { useState } from "react";
import axios from "axios";

function Checkout() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const handleOrder = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    axios.post("http://localhost:5000/api/orders", {
      user: { name, email: `${name}@mail.com`, address },
      products: cart.map(item => ({ product: item._id, quantity: item.quantity })),
      totalPrice
    })
    .then(() => {
      alert("Order placed successfully!");
      localStorage.removeItem("cart");
    })
    .catch(err => console.log(err));
  };

  return (
    <div className="checkout">
      <h2 className="page-title">Checkout</h2>
      <input 
        type="text" 
        placeholder="Name" 
        value={name} 
        onChange={e => setName(e.target.value)} 
      />
      <input 
        type="text" 
        placeholder="Address" 
        value={address} 
        onChange={e => setAddress(e.target.value)} 
      />
      <button className="btn" onClick={handleOrder}>Place Order</button>
    </div>
  );
}

export default Checkout;
