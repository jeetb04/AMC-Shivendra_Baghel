const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/contacts.json");

exports.submitContact = (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and Email required" });
  }

  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  data.push({
    name,
    email,
    phone,
    message,
    date: new Date()
  });

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ message: "Contact saved successfully" });
};
