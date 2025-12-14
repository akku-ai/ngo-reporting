const express = require("express");
const Report = require("../models/Report");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    await Report.create(req.body);
    res.json({ message: "Report submitted" });
  } catch {
    res.status(400).json({ error: "Duplicate NGO + Month" });
  }
});

module.exports = router;

