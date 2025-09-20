import { useEffect, useState } from "react";
import axios from "axios";

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h2 className="page-title">Your Orders</h2>

      {orders.length === 0 ? (
        <p className="empty-text">No orders found.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <h4>Order #{order._id.slice(-6)}</h4>
                <span className="order-date">
                  {new Date(order.createdAt).toLocaleString()}
                </span>
              </div>

              <div className="order-details">
                <p><strong>Customer:</strong> {order.user.name}</p>
                <p><strong>Email:</strong> {order.user.email}</p>
                <p><strong>Address:</strong> {order.user.address}</p>
                <p><strong>Total:</strong> ₹{order.totalPrice}</p>
              </div>

              <div className="order-products">
                <h5>Products:</h5>
                <ul>
                  {order.products.map((item, idx) => (
                    <li key={idx}>
                      {item.product?.name || "Deleted Product"} — Qty: {item.quantity}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-footer">
                <span className="status delivered">Delivered</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderHistory;
