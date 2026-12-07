import express from "express";

import {
    getProfile,
    getContests,
    getSubmissions
} from "../controllers/codeforces.controller.js";

const router = express.Router();

router.get("/:handle", getProfile);

router.get("/:handle/contests", getContests);

router.get("/:handle/submissions", getSubmissions);

export default router;