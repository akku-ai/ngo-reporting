const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  ngoId: { type: String, required: true },
  month: { type: String, required: true },
  peopleHelped: Number,
  eventsConducted: Number,
  fundsUtilized: Number
});

reportSchema.index({ ngoId: 1, month: 1 }, { unique: true });

module.exports = mongoose.model("Report", reportSchema);
