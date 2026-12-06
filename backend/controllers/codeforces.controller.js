
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");

const {
    getUserProfile,
    getContestHistory,
    getUserSubmissions
} = require("../services/codeforces.service");

// GET /api/codeforces/:handle
const getProfile = asyncHandler(async (req, res) => {
    const handle = req.params.handle.trim();

    const user = await getUserProfile(handle);

    res.status(200).json(
        new ApiResponse(
            200,
            user,
            "Profile fetched successfully"
        )
    );
});

// GET /api/codeforces/:handle/contests
const getContests = asyncHandler(async (req, res) => {
    const handle = req.params.handle.trim();

    const contests = await getContestHistory(handle);

    res.status(200).json(
        new ApiResponse(
            200,
            {
                handle,
                totalContests: contests.length,
                contests
            },
            "Contest history fetched successfully"
        )
    );
});

// GET /api/codeforces/:handle/submissions
const getSubmissions = asyncHandler(async (req, res) => {
    const handle = req.params.handle.trim();

    const submissions = await getUserSubmissions(handle);

    res.status(200).json(
        new ApiResponse(
            200,
            {
                handle,
                ...submissions
            },
            "Submissions fetched successfully"
        )
    );
});

module.exports = {
    getProfile,
    getContests,
    getSubmissions
};
