const express = require("express");
const multer = require("multer");
const { v4: uuid } = require("uuid");
const Job = require("../models/Job");
const processCsv = require("../workers/csvWorker");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), async (req, res) => {
  const jobId = uuid();

  await Job.create({
    jobId,
    totalRows: 0,
    status: "processing"
  });

  processCsv(req.file.path, jobId);
  res.json({ jobId });
});

router.get("/job-status/:jobId", async (req, res) => {
  const job = await Job.findOne({ jobId: req.params.jobId });
  res.json(job);
});

module.exports = router;

