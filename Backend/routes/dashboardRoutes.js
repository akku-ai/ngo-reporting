const express = require("express");
const Report = require("../models/Report");
const router = express.Router();

router.get("/", async (req, res) => {
  const month = req.query.month;

  const result = await Report.aggregate([
    { $match: { month } },
    {
      $group: {
        _id: null,
        ngos: { $addToSet: "$ngoId" },
        people: { $sum: "$peopleHelped" },
        events: { $sum: "$eventsConducted" },
        funds: { $sum: "$fundsUtilized" }
      }
    }
  ]);

  if (!result.length) return res.json({});

  res.json({
    totalNgos: result[0].ngos.length,
    totalPeopleHelped: result[0].people,
    totalEventsConducted: result[0].events,
    totalFundsUtilized: result[0].funds
  });
});

module.exports = router;

