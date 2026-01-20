const express = require("express");
const router = express.Router();
const { submitAMC } = require("../controllers/amcController");

router.post("/", submitAMC);

module.exports = router;
