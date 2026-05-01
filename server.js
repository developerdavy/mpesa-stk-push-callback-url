// server.js
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("M-Pesa callback server is running");
});

app.post("/mpesa/callback", (req, res) => {
  console.log("M-Pesa callback:", JSON.stringify(req.body, null, 2));

  res.json({
    ResultCode: 0,
    ResultDesc: "Callback received successfully"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Callback server running on port ${PORT}`);
});
