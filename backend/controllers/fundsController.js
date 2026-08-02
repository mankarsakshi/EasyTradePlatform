// const UserModel = require("../model/UserModel");
// const TransactionModel = require("../model/TransactionModel");


// // ======================
// // Add Funds
// // ======================

// exports.addFunds = async (req, res) => {
//   try {

//     if (!req.user || !req.user.id) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized User",
//       });
//     }


//     const userId = req.user.id;
//     const { amount } = req.body;


//     const parsedAmount = Number(amount);


//     if (isNaN(parsedAmount) || parsedAmount <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Please enter a valid amount",
//       });
//     }



//     const user = await UserModel.findById(userId);


//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }



//     user.walletBalance = (user.walletBalance || 0) + parsedAmount;


//     await user.save();



//     await TransactionModel.create({
//       userId,
//       type: "ADD",
//       amount: parsedAmount,
//       balanceAfterTransaction: user.walletBalance,
//       description: "Wallet recharge",
//     });



//     return res.status(200).json({
//       success: true,
//       message: "Funds Added Successfully",
//       walletBalance: user.walletBalance,
//     });



//   } catch (error) {

//     console.log(error);


//     return res.status(500).json({
//       success:false,
//       message:"Internal Server Error",
//     });

//   }
// };




// // ======================
// // Withdraw Funds
// // ======================

// exports.withdrawFunds = async (req,res)=>{

//   try{


//     if(!req.user || !req.user.id){
//       return res.status(401).json({
//         success:false,
//         message:"Unauthorized User",
//       });
//     }


//     const userId = req.user.id;
//     const {amount}=req.body;


//     const parsedAmount = Number(amount);



//     if(isNaN(parsedAmount) || parsedAmount<=0){

//       return res.status(400).json({
//         success:false,
//         message:"Please enter a valid amount",
//       });

//     }



//     const user = await UserModel.findById(userId);



//     if(!user){

//       return res.status(404).json({
//         success:false,
//         message:"User not found",
//       });

//     }



//     if((user.walletBalance || 0) < parsedAmount){

//       return res.status(400).json({
//         success:false,
//         message:"Insufficient Balance",
//       });

//     }



//     user.walletBalance -= parsedAmount;


//     await user.save();



//     await TransactionModel.create({

//       userId,
//       type:"WITHDRAW",
//       amount:parsedAmount,
//       balanceAfterTransaction:user.walletBalance,
//       description:"Wallet withdrawal",

//     });



//     return res.status(200).json({

//       success:true,
//       message:"Withdrawal Successful",
//       walletBalance:user.walletBalance,

//     });



//   }catch(error){


//     console.log(error);


//     return res.status(500).json({

//       success:false,
//       message:"Internal Server Error",

//     });


//   }

// };




// // ======================
// // Get Wallet Balance
// // ======================

// exports.getBalance = async(req,res)=>{

//  try{


//   if(!req.user || !req.user.id){

//     return res.status(401).json({
//       success:false,
//       message:"Unauthorized User",
//     });

//   }


//   const user = await UserModel.findById(req.user.id);



//   if(!user){

//     return res.status(404).json({
//       success:false,
//       message:"User not found",
//     });

//   }



//   return res.status(200).json({

//     success:true,
//     walletBalance:user.walletBalance || 0,

//   });



//  }catch(error){


//   console.log(error);


//   return res.status(500).json({

//     success:false,
//     message:"Internal Server Error",

//   });


//  }

// };




// // ======================
// // Transaction History
// // ======================

// exports.getTransactionHistory = async(req,res)=>{

//  try{


//   if(!req.user || !req.user.id){

//     return res.status(401).json({
//       success:false,
//       message:"Unauthorized User",
//     });

//   }



//   const history = await TransactionModel.find({
//     userId:req.user.id
//   })
//   .sort({
//     createdAt:-1
//   });



//   return res.status(200).json({

//     success:true,
//     history,

//   });



//  }catch(error){


//   console.log(error);


//   return res.status(500).json({

//     success:false,
//     message:"Internal Server Error",

//   });


//  }

// };


const UserModel = require("../model/UserModel");
const TransactionModel = require("../model/TransactionModel");


// ======================
// Add Funds
// ======================

exports.addFunds = async (req, res) => {
  try {

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized User",
      });
    }


    const userId = req.user.id;
    const { amount } = req.body;


    const parsedAmount = Number(amount);


    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid amount",
      });
    }


    const user = await UserModel.findById(userId);


    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }


    user.walletBalance = (user.walletBalance || 0) + parsedAmount;


    await user.save();



    await TransactionModel.create({

      userId,

      type: "ADD",

      amount: parsedAmount,

      balanceAfterTransaction: user.walletBalance,

      description: "Wallet recharge",

    });



    return res.status(200).json({

      success: true,

      message: "Funds Added Successfully",

      walletBalance: user.walletBalance,

    });


  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success:false,

      message:"Internal Server Error",

    });

  }
};







// ======================
// Withdraw Funds
// ======================

exports.withdrawFunds = async(req,res)=>{

  try{


    if(!req.user || !req.user.id){

      return res.status(401).json({

        success:false,

        message:"Unauthorized User",

      });

    }


    const userId = req.user.id;

    const {amount}=req.body;


    const parsedAmount = Number(amount);



    if(isNaN(parsedAmount) || parsedAmount<=0){

      return res.status(400).json({

        success:false,

        message:"Please enter a valid amount",

      });

    }



    const user = await UserModel.findById(userId);



    if(!user){

      return res.status(404).json({

        success:false,

        message:"User not found",

      });

    }




    if((user.walletBalance || 0) < parsedAmount){

      return res.status(400).json({

        success:false,

        message:"Insufficient Balance",

      });

    }



    user.walletBalance -= parsedAmount;


    await user.save();



    await TransactionModel.create({

      userId,

      type:"WITHDRAW",

      amount:parsedAmount,

      balanceAfterTransaction:user.walletBalance,

      description:"Wallet withdrawal",

    });



    return res.status(200).json({

      success:true,

      message:"Withdrawal Successful",

      walletBalance:user.walletBalance,

    });



  }catch(error){


    console.log(error);


    return res.status(500).json({

      success:false,

      message:"Internal Server Error",

    });


  }

};








// ======================
// Get Wallet Balance
// ======================

exports.getBalance = async(req,res)=>{

 try{


  if(!req.user || !req.user.id){

    return res.status(401).json({

      success:false,

      message:"Unauthorized User",

    });

  }



  const user = await UserModel.findById(req.user.id);



  if(!user){

    return res.status(404).json({

      success:false,

      message:"User not found",

    });

  }



  return res.status(200).json({

    success:true,

    walletBalance:user.walletBalance || 0,

  });



 }catch(error){


  console.log(error);



  return res.status(500).json({

    success:false,

    message:"Internal Server Error",

  });


 }

};










// ======================
// Transaction History
// ======================

exports.getTransactionHistory = async(req,res)=>{

 try{


  if(!req.user || !req.user.id){

    return res.status(401).json({

      success:false,

      message:"Unauthorized User",

    });

  }



  const history = await TransactionModel.find({

    userId:req.user.id

  })

  .sort({

    createdAt:-1

  });



  return res.status(200).json({

    success:true,

    history,

  });



 }catch(error){


  console.log(error);



  return res.status(500).json({

    success:false,

    message:"Internal Server Error",

  });


 }

};










// ======================
// Clear Transaction History
// ======================

exports.clearTransactionHistory = async(req,res)=>{

  try{


    if(!req.user || !req.user.id){

      return res.status(401).json({

        success:false,

        message:"Unauthorized User",

      });

    }



    const userId = req.user.id;



    await TransactionModel.deleteMany({

      userId:userId

    });



    return res.status(200).json({

      success:true,

      message:"Transaction history cleared successfully",

    });



  }catch(error){


    console.log(error);



    return res.status(500).json({

      success:false,

      message:"Internal Server Error",

    });


  }

};