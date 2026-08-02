const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");


const {
    addFunds,
    withdrawFunds,
    getBalance,
    getTransactionHistory,
    clearTransactionHistory
} = require("../controllers/fundsController");




// ======================
// Add Funds
// ======================

router.post(
    "/add",
    authMiddleware,
    addFunds
);




// ======================
// Withdraw Funds
// ======================

router.post(
    "/withdraw",
    authMiddleware,
    withdrawFunds
);




// ======================
// Get Wallet Balance
// ======================

router.get(
    "/balance",
    authMiddleware,
    getBalance
);




// ======================
// Transaction History
// ======================

router.get(
    "/history",
    authMiddleware,
    getTransactionHistory
);




// ======================
// Clear Transaction History
// ======================

router.delete(
    "/clear-history",
    authMiddleware,
    clearTransactionHistory
);




module.exports = router;