const express = require("express");
const { getDashboardSummary } = require("../controllers/dashboardController");
const requireAuthentication = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/summary", requireAuthentication, getDashboardSummary);

module.exports = router;
