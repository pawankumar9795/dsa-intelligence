
const express = require("express");

const router = express.Router();

const {
    getProfile,
    getContests,
    getSubmissions
} = require("../controllers/codeforces.controller");

// Codeforces API routes
router.get("/:handle", getProfile);

router.get("/:handle/contests", getContests);

router.get("/:handle/submissions", getSubmissions);

module.exports = router;
