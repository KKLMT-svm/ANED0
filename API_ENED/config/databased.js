const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/ENEDdatabase");

        console.log("connected to the DB")
    } catch (err) {
        console.log(err)
    }
}

module.exports = connectDB;