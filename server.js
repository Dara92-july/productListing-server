require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require("express-session");
const path = require("path");
const connectDB = require('./config/db');

const productsRoute = require('./routes/products');
const authRoute = require('./routes/auth');

const app = express();
app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: "supersecretkey",
  resave: false,
  saveUninitialized: true,
}));

app.use('/uploads', express.static(path.join(__dirname, "uploads")));

app.use('/api/auth', authRoute);
app.use('/api/products', productsRoute);

connectDB(process.env.MONGO_URI).then(() => {
  app.listen(process.env.PORT || 5000, () =>
    console.log("Server running...")
  );
});
