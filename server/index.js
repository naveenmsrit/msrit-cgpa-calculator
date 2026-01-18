const express = require("express");
const cors = require("cors");

const gpaRoutes = require("./Routes/gpaRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/gpa", gpaRoutes);

app.get("/", (req, res) => {
  res.send("MSRIT GPA Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
