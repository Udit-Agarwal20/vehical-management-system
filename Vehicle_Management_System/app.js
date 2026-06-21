const express = require("express");
const path = require("path"); 

const connectDB = require("./config/db");
const logger = require("./middleware/logger");
const vehicleRoutes = require("./routes/vehicleRoutes");

const app = express();

connectDB();

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(express.static(path.join(__dirname, "public")));

app.use(logger);

app.set("view engine", "ejs");

// Routes
app.use("/", vehicleRoutes);

app.listen(3000, () => {
  console.log("Server Started! Open http://localhost:3000");
});