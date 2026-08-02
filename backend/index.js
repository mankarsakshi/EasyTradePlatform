
// require("dotenv").config();

// const express = require("express");
// const mongoose = require("mongoose");
// const bodyParser = require("body-parser");
// const cors = require("cors");


// const app = express();

// const { HoldingsModel } = require("./model/HoldingsModel");
// const { PositionsModel } = require("./model/PositionsModel");
// const { OrdersModel } = require("./model/OrdersModel");

// // NEW
// const fundRoutes = require("./routes/fundRoutes");
// const authRoutes = require("./routes/authRoutes");

// const PORT = process.env.PORT || 3002;
// const uri = process.env.MONGO_URL;

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());

// // Register Fund Routes
// app.use("/api/funds", fundRoutes);
// // Authentication Routes
// app.use("/api/auth", authRoutes);




// // ========================================
// // Add Holdings
// // ========================================

// app.get("/addHoldings", async (req, res) => {

//     let tempHoldings = [
//         // Keep your existing holdings array here
//     ];

//     try {

//         await HoldingsModel.insertMany(tempHoldings);

//         res.send("Holdings Added Successfully");

//     } catch (err) {

//         console.log(err);

//         res.status(500).send("Error");

//     }

// });

// // ========================================
// // Add Positions
// // ========================================

// app.get("/addPositions", async (req, res) => {

//     let tempPositions = [
//         // Keep your existing positions array here
//     ];

//     try {

//         await PositionsModel.insertMany(tempPositions);

//         res.send("Positions Added Successfully");

//     } catch (err) {

//         console.log(err);

//         res.status(500).send("Error");

//     }

// });

// // ========================================
// // Get Holdings
// // ========================================

// app.get("/allHoldings", async (req, res) => {

//     try {

//         const allHoldings = await HoldingsModel.find({});

//         res.json(allHoldings);

//     } catch (err) {

//         res.status(500).json(err);

//     }

// });

// // ========================================
// // Get Positions
// // ========================================

// app.get("/allPositions", async (req, res) => {

//     try {

//         const allPositions = await PositionsModel.find({});

//         res.json(allPositions);

//     } catch (err) {

//         res.status(500).json(err);

//     }

// });

// // ========================================
// // Place New Order
// // ========================================

// app.post("/newOrder", async (req, res) => {

//     try {

//         const newOrder = new OrdersModel({

//             name: req.body.name,
//             qty: req.body.qty,
//             price: req.body.price,
//             mode: req.body.mode,

//         });

//         await newOrder.save();

//         res.status(201).json({

//             success: true,
//             message: "Order Saved Successfully",

//         });

//     } catch (err) {

//         console.log(err);

//         res.status(500).json({

//             success: false,
//             message: "Internal Server Error",

//         });

//     }

// });

// // ========================================
// // MongoDB Connection
// // ========================================

// mongoose
//     .connect(uri)
//     .then(() => {

//         console.log("MongoDB Connected");

//         app.listen(PORT, () => {

//             console.log(`Server Running on Port ${PORT}`);

//         });

//     })
//     .catch((err) => {

//         console.log(err);

//     });



require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();


// ===============================
// Models
// ===============================

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");


// ===============================
// Routes
// ===============================

const fundRoutes = require("./routes/fundRoutes");
const authRoutes = require("./routes/authRoutes");


// ===============================
// Config
// ===============================

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;


// ===============================
// Middleware
// ===============================

app.use(cors());
app.use(express.json());


// ===============================
// Routes
// ===============================

app.use("/api/funds", fundRoutes);
app.use("/api/auth", authRoutes);




// ===============================
// Add Holdings
// ===============================

app.get("/addHoldings", async (req, res) => {

    const tempHoldings = [

        {
            name:"INFY",
            qty:10,
            avg:1500,
            price:1550,
            net:"+50",
            day:"+20"
        },

        {
            name:"TCS",
            qty:5,
            avg:3000,
            price:3100,
            net:"+100",
            day:"+50"
        }

    ];


    try{

        await HoldingsModel.insertMany(tempHoldings);

        res.send("Holdings Added Successfully");

    }
    catch(err){

        console.log(err);

        res.status(500).send(err);

    }

});





// ===============================
// Add Positions
// ===============================

app.get("/addPositions", async(req,res)=>{


    const tempPositions=[

        {
            product:"CNC",
            name:"RELIANCE",
            qty:20,
            avg:2500,
            price:2550,
            net:"+50",
            day:"+20",
            isLoss:false
        }

    ];


    try{

        await PositionsModel.insertMany(tempPositions);

        res.send("Positions Added Successfully");

    }
    catch(err){

        console.log(err);

        res.status(500).send(err);

    }


});





// ===============================
// Get Holdings
// ===============================

app.get("/allHoldings", async(req,res)=>{


    try{

        const holdings = await HoldingsModel.find({});

        res.json(holdings);

    }
    catch(err){

        res.status(500).json(err);

    }


});





// ===============================
// Get Positions
// ===============================

app.get("/allPositions", async(req,res)=>{


    try{

        const positions = await PositionsModel.find({});

        res.json(positions);

    }
    catch(err){

        res.status(500).json(err);

    }


});





// ===============================
// Place Order
// ===============================


app.post("/newOrder", async(req,res)=>{


    try{


        const {
            name,
            qty,
            price,
            mode

        } = req.body;



        const quantity = Number(qty);
        const orderPrice = Number(price);



        // Save Order History

        const newOrder = new OrdersModel({

            name,
            qty:quantity,
            price:orderPrice,
            mode

        });


        await newOrder.save();





        // ===============================
        // BUY ORDER
        // ===============================


        if(mode === "BUY"){


            // Update Holdings

            let holding = await HoldingsModel.findOne({
                name
            });



            if(holding){


                const oldValue = holding.avg * holding.qty;

                const newValue = orderPrice * quantity;


                const totalQty = holding.qty + quantity;


                holding.avg =
                (oldValue + newValue) / totalQty;


                holding.qty = totalQty;

                holding.price = orderPrice;


                await holding.save();


            }
            else{


                await HoldingsModel.create({

                    name,
                    qty:quantity,
                    avg:orderPrice,
                    price:orderPrice,
                    net:"0",
                    day:"0"

                });


            }







            // Update Position


            let position = await PositionsModel.findOne({
                name
            });



            if(position){


                const totalQty = position.qty + quantity;


                position.avg =
                (
                    (position.avg * position.qty) +
                    (orderPrice * quantity)

                ) / totalQty;


                position.qty = totalQty;

                position.price = orderPrice;


                await position.save();


            }
            else{


                await PositionsModel.create({

                    product:"CNC",
                    name,
                    qty:quantity,
                    avg:orderPrice,
                    price:orderPrice,
                    net:"0",
                    day:"0",
                    isLoss:false

                });


            }


        }








        // ===============================
        // SELL ORDER
        // ===============================


        if(mode === "SELL"){


            // Remove from Holdings


            let holding = await HoldingsModel.findOne({
                name
            });



            if(holding){


                holding.qty -= quantity;



                if(holding.qty <= 0){


                    await HoldingsModel.deleteOne({
                        name
                    });


                }
                else{


                    await holding.save();


                }


            }







            // Remove from Position


            let position = await PositionsModel.findOne({
                name
            });



            if(position){


                position.qty -= quantity;



                if(position.qty <=0){


                    await PositionsModel.deleteOne({
                        name
                    });


                }
                else{


                    await position.save();


                }


            }



        }






        res.status(201).json({

            success:true,
            message:"Order Placed Successfully"

        });



    }
    catch(err){


        console.log(err);


        res.status(500).json({

            success:false,
            message:"Internal Server Error"

        });


    }


});



// ========================================
// Get All Orders
// ========================================

app.get("/allOrders", async (req, res) => {

    try {

        const allOrders = await OrdersModel.find({});

        res.json(allOrders);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success:false,
            message:"Failed to fetch orders"
        });

    }

});





// ===============================
// MongoDB Connection
// ===============================


mongoose
.connect(uri)

.then(()=>{


    console.log("MongoDB Connected");


    app.listen(PORT,()=>{


        console.log(`Server Running on Port ${PORT}`);


    });


})

.catch(err=>{


    console.log("MongoDB Connection Error:",err);


});