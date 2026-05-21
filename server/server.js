const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const lostRoutes = require("./routes/lostRoutes");
const foundRoutes = require("./routes/foundRoutes");
const matchRoutes = require("./routes/matchRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(
  path.join(__dirname, "uploads")
));
const path = require("path");

// serve React build
app.use(express.static(path.join(__dirname, "../client/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/build/index.html"));
});

// test route
app.get("/", (req, res) => {
    res.send("🚀 Lost & Found Backend Running Successfully");
});
//auth routes
app.use("/api/auth", authRoutes);
//lost routes
app.use("/api/lost", lostRoutes);
//found routes
app.use("/api/found", foundRoutes);
//match routes
app.use("/api/match", matchRoutes);
// server start
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});