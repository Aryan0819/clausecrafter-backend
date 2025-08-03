const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("ClauseCrafter Backend is running.");
});

// ✅ Webhook endpoint
app.post("/webhook", (req, res) => {
  console.log("📩 Webhook received:", req.body);
  res.status(200).json({ message: "Webhook received successfully!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
 
