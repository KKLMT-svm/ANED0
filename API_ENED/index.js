const express = require("express");
const fs = require("fs-extra");
const mongoose = require("mongoose");
const connectDB = require("./config/databased");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser")

const userRoutes = require("./routes/UserRoutes");
const postsRoutes = require("./routes/PostRoutes")
const courseRoutes = require("./routes/CourseRoutes")

require("dotenv").config();

const app = express();
const PORT = 8000;

connectDB();

app.use(cors({
  origin: "http://192.168.1.8:5173", // SEU FRONTEND
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());;
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use('/uploads', express.static('uploads'));


const uploadDir = 'uploads';
const profilesDir = 'uploads/profiles';

[uploadDir, profilesDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }
});

app.use("/api/user/", userRoutes);
app.use("/api/posts/", postsRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  
  if (err.message === 'Only image files are allowed!') {
    return res.status(400).json({ message: err.message });
  }
  
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'File too large. Max size is 5MB' });
  }
  
  res.status(500).json({ message: 'Something went wrong!' });
});

app.listen(8000, "0.0.0.0" , (err) => {
    try{
        console.log("server running on port: "+PORT)
    }catch{
        console.log(err)
    }
})