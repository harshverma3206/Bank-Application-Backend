require("dotenv").config(); //import and allow dotenv
const app = require("./src/app");
const connectDB = require("./src/config/db");

app.listen(3000, () => {
    console.log("Server is running...");
    connectDB();
})
