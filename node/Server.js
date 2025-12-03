const express = require('express');
const app = express();

require('dotenv').config();
const dbConnect = require('./Model/DbConnect');
dbConnect();

const cors = require('cors');
app.use(cors({
  origin: "*",
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve uploads folder
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routers
const Router = require('./Router/UserRouter');
app.use('/', Router);

const cartRouter = require("./Router/CartRouter");
app.use('/cart', cartRouter);

const AdminRouter = require('./Router/AdminRouter');
app.use('/admin', AdminRouter);

// ----------------------------
// 👉 SERVE FRONTEND (React Build) IN PRODUCTION
// ----------------------------
const frontendPath = path.join(__dirname, "../react/dist");

app.use(express.static(frontendPath));

app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// ----------------------------
// 👉 START SERVER (PORT FIXED FOR DEPLOYMENT)
// ----------------------------
const PORT = process.env.PORT || 9000;

app.listen(PORT, () => {
  console.log(`Server running successfully @ http://localhost:${PORT}`);
});
