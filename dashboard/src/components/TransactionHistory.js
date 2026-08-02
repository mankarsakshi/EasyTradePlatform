// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./TransactionHistory.css";


// const TransactionHistory = () => {


//   const [transactions, setTransactions] = useState([]);



//   const getTransactions = async () => {

//     try {


//       const token = localStorage.getItem("token");


//       const response = await axios.get(

//         "http://localhost:3002/api/funds/history",

//         {
//           headers:{
//             Authorization:`Bearer ${token}`
//           }
//         }

//       );


//       console.log(response.data);


//       setTransactions(response.data.history || []);



//     } catch(error) {


//       console.log(error);

//       setTransactions([]);


//     }

//   };




//   useEffect(() => {


//     getTransactions();


//   }, []);





//   return (


//     <div className="mt-3">


//       <div className="table-responsive">


//         <table className="transaction-table">


//           <thead>


//             <tr>

//               <th>
//                 Date
//               </th>


//               <th>
//                 Type
//               </th>


//               <th>
//                 Amount
//               </th>


//               <th>
//                 Balance
//               </th>


//             </tr>


//           </thead>





//           <tbody>



//           {

//             transactions.length > 0 ?


//             transactions.map((transaction)=>(


//               <tr key={transaction._id}>


//                 <td>

//                   {
//                     new Date(
//                       transaction.createdAt
//                     ).toLocaleDateString()
//                   }

//                 </td>




//                 <td>


//                   <span

//                     className={

//                       transaction.type === "ADD" ||
//                       transaction.type === "DEPOSIT"

//                       ?

//                       "text-success"

//                       :

//                       "text-danger"

//                     }

//                   >

//                     {transaction.type}


//                   </span>


//                 </td>





//                 <td>

//                   ₹ {transaction.amount}

//                 </td>





//                 <td>

//                   ₹ {transaction.balanceAfterTransaction}

//                 </td>




//               </tr>



//             ))



//             :



//             <tr>


//               <td colSpan="4" className="text-center">

//                 No Transactions Found

//               </td>


//             </tr>


//           }



//           </tbody>



//         </table>



//       </div>



//     </div>


//   );

// };


// export default TransactionHistory;
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TransactionHistory.css";


const TransactionHistory = () => {


  const [transactions, setTransactions] = useState([]);



  const getTransactions = async () => {

    try {

      const token = localStorage.getItem("token");


      const response = await axios.get(

        "http://localhost:3002/api/funds/history",

        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }

      );


      setTransactions(response.data.history || []);


    } catch(error) {

      console.log(error);

      setTransactions([]);

    }

  };





  // ==========================
  // Clear Transaction History
  // ==========================

  const clearHistory = async()=>{

    const confirmDelete = window.confirm(
      "Are you sure you want to clear transaction history?"
    );


    if(!confirmDelete) return;


    try{


      const token = localStorage.getItem("token");


      await axios.delete(

        "http://localhost:3002/api/funds/clear-history",

        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }

      );


      setTransactions([]);


      alert("Transaction history cleared successfully");


    }catch(error){

      console.log(error);

      alert("Failed to clear history");

    }

  };






  // ==========================
  // Download History CSV
  // ==========================

  const downloadHistory = ()=>{


    if(transactions.length === 0){

      alert("No transactions available");

      return;

    }



    const headers = [
      "Date",
      "Type",
      "Amount",
      "Balance"
    ];



    const rows = transactions.map(transaction=>[

      new Date(transaction.createdAt)
      .toLocaleDateString(),

      transaction.type,

      transaction.amount,

      transaction.balanceAfterTransaction

    ]);




    const csvContent = [

      headers,

      ...rows

    ]

    .map(row=>row.join(","))

    .join("\n");





    const blob = new Blob(

      [csvContent],

      {
        type:"text/csv"
      }

    );



    const url = window.URL.createObjectURL(blob);



    const link = document.createElement("a");


    link.href=url;


    link.download="transaction_history.csv";


    link.click();



    window.URL.revokeObjectURL(url);


  };






  useEffect(()=>{

    getTransactions();

  },[]);







  return (

    <div className="mt-3">


      {/* Buttons */}

      <div className="history-actions">


        <button

          className="download-btn"

          onClick={downloadHistory}

        >

          Download History

        </button>




        <button

          className="clear-btn"

          onClick={clearHistory}

        >

          Clear History

        </button>



      </div>





      <div className="table-responsive">


        <table className="transaction-table">


          <thead>


            <tr>

              <th>Date</th>

              <th>Type</th>

              <th>Amount</th>

              <th>Balance</th>

            </tr>


          </thead>





          <tbody>


          {


          transactions.length > 0 ?


          transactions.map((transaction)=>(


            <tr key={transaction._id}>


              <td>

                {
                new Date(
                  transaction.createdAt
                ).toLocaleDateString()
                }

              </td>



              <td>


                <span

                className={

                transaction.type === "ADD" ||
                transaction.type === "DEPOSIT"

                ?

                "text-success"

                :

                "text-danger"

                }

                >

                {transaction.type}

                </span>


              </td>



              <td>

                ₹ {transaction.amount}

              </td>



              <td>

                ₹ {transaction.balanceAfterTransaction}

              </td>


            </tr>


          ))



          :



          <tr>

            <td colSpan="4" className="text-center">

              No Transactions Found

            </td>

          </tr>



          }


          </tbody>



        </table>



      </div>



    </div>


  );

};


export default TransactionHistory;