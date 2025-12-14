const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  jobId: String,
  totalRows: Number,
  processedRows: { type: Number, default: 0 },
  failedRows: { type: Number, default: 0 },
  status: String
});

module.exports = mongoose.model("Job", jobSchema);

