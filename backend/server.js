

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const contactRouter = require("./routes/contact");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://127.0.0.1:5500"
}));

app.use(express.json({ limit: "10kb" }));

// Rate limit API requests
app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
}));

// Contact form endpoint
app.use("/api/contact", contactRouter);

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Lumière Atelier backend is running!"
  });
});

app.listen(PORT, () => {
  console.log(
    `Lumière Atelier backend running at http://localhost:${PORT}`
  );
});
