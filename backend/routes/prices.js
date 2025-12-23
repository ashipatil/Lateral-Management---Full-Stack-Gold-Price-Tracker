const express = require("express");
const axios = require("axios");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/prices", authMiddleware, async (req, res) => {
  try {
    const goldResponse = await axios.get("https://www.goldapi.io/api/XAU/USD",
      {
        headers: {
          "x-access-token": process.env.GOLD_API_KEY
        }
      }
    );

    const goldPriceUSD = goldResponse.data.price;
    console.log("Gold USD price:", goldPriceUSD);

    const rateResponse = await axios.get("https://open.er-api.com/v6/latest/USD");

    const usdToInrRate = rateResponse.data.rates.INR;
    console.log("USD to INR rate:", usdToInrRate);

    const goldPriceINR = goldPriceUSD * usdToInrRate;

    res.json({
      price: goldPriceINR.toFixed(2),
      currency: "INR"
    });

  } catch (error) {
    console.error("API ERROR:", error.response?.data || error.message);
    res.status(500).json({ message: "API error" });
  }
});

module.exports = router;
