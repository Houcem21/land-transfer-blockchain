require("dotenv").config();
const express = require("express");
const cors = require("cors");

const propertyRoutes = require("./routes/property");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/property", propertyRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log("Backend listening on port " + PORT);
});
