const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/amc_requests.json");

exports.submitAMC = (req, res) => {
  let data = [];

  try {
    const fileContent = fs.readFileSync(filePath, "utf-8");
    data = fileContent ? JSON.parse(fileContent) : [];
  } catch (err) {
    data = [];
  }

  data.push({
    ...req.body,
    date: new Date()
  });

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  res.json({ message: "AMC request saved successfully" });
};
