const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("Server is Connect to DB");
        })
        .catch(err => {
            console.log("Error to connect DB");
            process.exit(1);
        })
}

module.exports = connectDB;