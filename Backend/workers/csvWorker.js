const fs = require("fs");
const csv = require("csv-parser");
const Job = require("../models/Job");
const Report = require("../models/Report");

module.exports = function (filePath, jobId) {
  let total = 0;

  fs.createReadStream(filePath)
    .pipe(csv())
    .on("data", async (row) => {
      total++;
      try {
        await Report.create({
          ngoId: row.ngoId,
          month: row.month,
          peopleHelped: Number(row.peopleHelped),
          eventsConducted: Number(row.eventsConducted),
          fundsUtilized: Number(row.fundsUtilized)
        });
        await Job.updateOne({ jobId }, { $inc: { processedRows: 1 } });
      } catch {
        await Job.updateOne({ jobId }, { $inc: { failedRows: 1 } });
      }
    })
    .on("end", async () => {
      await Job.updateOne(
        { jobId },
        { totalRows: total, status: "completed" }
      );
    });
};

