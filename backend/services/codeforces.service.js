import ApiError from "../utils/apiError.js";

// Reusable function to call Codeforces API
const fetchCodeforces = async (url) => {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok || data.status !== "OK") {
        const message =
            data.comment || "Codeforces API request failed";

        if (message.toLowerCase().includes("not found")) {
            throw new ApiError(404, message);
        }

        throw new ApiError(502, message);
    }

    return data.result;
};

// 1. Fetch user profile
const getUserProfile = async (handle) => {
    const url = `https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`;

    const result = await fetchCodeforces(url);
    const user = result[0];

    return {
        handle: user.handle,
        rating: user.rating ?? null,
        rank: user.rank ?? "Unrated",
        maxRating: user.maxRating ?? null,
        maxRank: user.maxRank ?? "Unrated",
        avatar: user.avatar,
        country: user.country ?? null,
        contribution: user.contribution
    };
};

// 2. Fetch contest history
const getContestHistory = async (handle) => {
    const url = `https://codeforces.com/api/user.rating?handle=${encodeURIComponent(handle)}`;

    const result = await fetchCodeforces(url);

    return result.map((contest) => ({
        contestId: contest.contestId,
        contestName: contest.contestName,
        rank: contest.rank,
        oldRating: contest.oldRating,
        newRating: contest.newRating,
        ratingChange: contest.newRating - contest.oldRating,
        date: new Date(
            contest.ratingUpdateTimeSeconds * 1000
        )
    }));
};

// 3. Fetch user submissions
const getUserSubmissions = async (handle) => {
    const url = `https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}&from=1&count=1000`;

    const submissions = await fetchCodeforces(url);

    const acceptedSubmissions = submissions.filter(
        (submission) => submission.verdict === "OK"
    );

    const solvedProblemsMap = new Map();

    acceptedSubmissions.forEach((submission) => {
        const problem = submission.problem;

        const problemId =
            `${problem.contestId ?? "unknown"}-${problem.index ?? problem.name}`;

        if (!solvedProblemsMap.has(problemId)) {
            solvedProblemsMap.set(problemId, {
                problemId,
                name: problem.name,
                contestId: problem.contestId ?? null,
                index: problem.index ?? null,
                rating: problem.rating ?? null,
                tags: problem.tags || [],
                solvedAt: new Date(
                    submission.creationTimeSeconds * 1000
                )
            });
        }
    });

    const recentSubmissions = submissions.slice(0, 20).map(
        (submission) => ({
            id: submission.id,
            problemName: submission.problem.name,
            rating: submission.problem.rating ?? null,
            tags: submission.problem.tags || [],
            verdict: submission.verdict,
            language: submission.programmingLanguage,
            date: new Date(
                submission.creationTimeSeconds * 1000
            )
        })
    );

    return {
        totalSubmissions: submissions.length,
        acceptedSubmissions: acceptedSubmissions.length,
        uniqueSolvedProblems: solvedProblemsMap.size,
        solvedProblems: Array.from(solvedProblemsMap.values()),
        recentSubmissions
    };
};

export {
    getUserProfile,
    getContestHistory,
    getUserSubmissions
};