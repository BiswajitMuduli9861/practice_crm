const express = require("express");
const {
  registerUser,
  loginUser,
  getCurrentUser
} = require("../controllers/authController");
const requireAuthentication = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", requireAuthentication, getCurrentUser);

module.exports = router;
