//File made for all configurations like uses of middleware and apis create server.

const express = require("express");
const app = express(); //creare server instance

const cookieParser = require("cookie-parser");

//routes required
const authRouter = require("./routes/auth.routes");
const accountRouter = require("./routes/account.routes");
const transactionRoutes = require("./routes/transaction.routes");


//
app.get("/",(req,res)=>{
    res.send("Ledger Server is Running Up");
})

//predefine middlewares
app.use(express.json());
app.use(cookieParser());

//api prefix
app.use("/api/auth", authRouter);
app.use("/api/accounts", accountRouter);
app.use("/api/transactions", transactionRoutes);

module.exports = app;