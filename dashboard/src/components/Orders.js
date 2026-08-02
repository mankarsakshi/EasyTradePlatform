// import React from "react";
// import { Link } from "react-router-dom";

// const Orders = () => {
//   return (
//     <div className="orders">
//       <div className="no-orders">
//         <p>You haven't placed any orders today</p>

//         <Link to={"/"} className="btn">
//           Get started
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Orders;
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3002/allOrders"
      );

      setOrders(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="orders">
    

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>No Orders Found</p>
        </div>
      ) : (
        <table className="orders-table">

          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. Price</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {
              orders.map((order) => (
                <tr key={order._id}>

                  <td>{order.name}</td>

                  <td>{order.qty}</td>

                  <td>₹{order.price}</td>

                  <td className={order.mode === "BUY" ? "buy" : "sell"}>
                    {order.mode}
                  </td>

                </tr>
              ))
            }
          </tbody>

        </table>
      )}
    </div>
  );
};

export default Orders;