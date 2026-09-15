const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const userData = [
  {
    id: 101,
    name: "abc",
    email: "abc@gmail.com",
  },
];

app.get("/users", (req, res) => {
  res.status(200).json(userData);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});