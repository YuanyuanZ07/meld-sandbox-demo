const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5050;
const MELD_API_KEY = process.env.MELD_API_KEY;
const MELD_VERSION = process.env.MELD_VERSION || "2026-02-03";
const MELD_BASE_URL = "https://api-sb.meld.io";

const meldApi = axios.create({
  baseURL: MELD_BASE_URL,
  headers: {
    Authorization: `BASIC ${MELD_API_KEY}`,
    "Meld-Version": MELD_VERSION,
    "Content-Type": "application/json"
  }
});

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    message: "Server is running",
  });
});

app.post("/api/quote", async (req, res) => {
  const payload = req.body;

  try {
    const response = await meldApi.post("/payments/crypto/quote", payload);
    res.json(response.data);
  } catch (err) {
    console.error("Meld quote error:", err.response?.data || err.message);

    res.status(err.response?.status || 500).json({
      error: true,
      message: "Quote request failed.",
      providerMessage: err.response?.data || null
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});