// import React from "react";
// import { Link } from "react-router-dom";

// const Funds = () => {
//   return (
//     <>
//       <div className="funds">
//         <p>Instant, zero-cost fund transfers with UPI </p>
//         <Link className="btn btn-green">Add funds</Link>
//         <Link className="btn btn-blue">Withdraw</Link>
//       </div>

//       <div className="row">
//         <div className="col">
//           <span>
//             <p>Equity</p>
//           </span>

//           <div className="table">
//             <div className="data">
//               <p>Available margin</p>
//               <p className="imp colored">4,043.10</p>
//             </div>
//             <div className="data">
//               <p>Used margin</p>
//               <p className="imp">3,757.30</p>
//             </div>
//             <div className="data">
//               <p>Available cash</p>
//               <p className="imp">4,043.10</p>
//             </div>
//             <hr />
//             <div className="data">
//               <p>Opening Balance</p>
//               <p>4,043.10</p>
//             </div>
//             <div className="data">
//               <p>Opening Balance</p>
//               <p>3736.40</p>
//             </div>
//             <div className="data">
//               <p>Payin</p>
//               <p>4064.00</p>
//             </div>
//             <div className="data">
//               <p>SPAN</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Delivery margin</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Exposure</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Options premium</p>
//               <p>0.00</p>
//             </div>
//             <hr />
//             <div className="data">
//               <p>Collateral (Liquid funds)</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Collateral (Equity)</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Total Collateral</p>
//               <p>0.00</p>
//             </div>
//           </div>
//         </div>

//         <div className="col">
//           <div className="commodity">
//             <p>You don't have a commodity account</p>
//             <Link className="btn btn-blue">Open Account</Link>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Funds;

import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import TransactionHistory from "./TransactionHistory";

const Funds = () => {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [showHistory, setShowHistory] = useState(false);

  // ======================
  // Add Funds
  // ======================

  const handleAddFunds = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first");
        return;
      }

      if (!amount || Number(amount) <= 0) {
        setMessage("Please enter a valid amount");
        return;
      }

      const response = await axios.post(
        "http://localhost:3002/api/funds/add",
        {
          amount: Number(amount),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);
      setAmount("");
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // ======================
  // Withdraw Funds
  // ======================

  const handleWithdrawFunds = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first");
        return;
      }

      if (!amount || Number(amount) <= 0) {
        setMessage("Please enter a valid amount");
        return;
      }

      const response = await axios.post(
        "http://localhost:3002/api/funds/withdraw",
        {
          amount: Number(amount),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);
      setAmount("");
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>

        <input
          type="number"
          placeholder="Enter amount"
          className="form-control mb-3"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ width: "250px" }}
        />

        <div className="d-flex gap-2 align-items-center">
          <button
            className="btn btn-green"
            onClick={handleAddFunds}
          >
            Add Funds
          </button>

          <button
            className="btn btn-blue"
            onClick={handleWithdrawFunds}
          >
            Withdraw
          </button>

          <button
            className="btn btn-primary"
            onClick={() => setShowHistory(!showHistory)}
          >
            {showHistory ? "Hide History" : "Show History"}
          </button>
        </div>

        {message && (
          <div className="mt-3">
            <p className="text-success fw-bold">{message}</p>
          </div>
        )}
      </div>

      {showHistory && (
        <div className="mt-4">
          <TransactionHistory />
        </div>
      )}

      <div className="row mt-4">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">4,043.10</p>
            </div>

            <div className="data">
              <p>Used margin</p>
              <p className="imp">3,757.30</p>
            </div>

            <div className="data">
              <p>Available cash</p>
              <p className="imp">4,043.10</p>
            </div>

            <hr />

            <div className="data">
              <p>Opening Balance</p>
              <p>4,043.10</p>
            </div>

            <div className="data">
              <p>Payin</p>
              <p>4064.00</p>
            </div>

            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>

            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>

            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>

            <hr />

            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>

            <Link className="btn btn-blue">
              Open Account
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;