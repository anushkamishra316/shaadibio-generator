const express = require("express");
const cors = require("cors");
require("./db");

const adminRoutes = require("./routes/admin"); 
const authRoutes = require("./routes/auth");
const biodataRoutes = require("./routes/biodata");
const premiumRoutes = require("./routes/premium");
const pdfRoutes = require("./routes/pdf");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/biodata", biodataRoutes);
app.use("/api/premium", premiumRoutes);
app.use("/api/pdf", pdfRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("ShaadiBio Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});


