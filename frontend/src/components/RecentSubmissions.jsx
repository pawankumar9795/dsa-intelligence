function RecentSubmissions() {

  // Dummy submission data
  const submissions = [
    {
      id: 1,
      problem: "Two Sum",
      rating: 800,
      topic: "Arrays",
      verdict: "Accepted",
      date: "Dec 04, 2026"
    },
    {
      id: 2,
      problem: "Binary Search",
      rating: 1000,
      topic: "Binary Search",
      verdict: "Accepted",
      date: "Dec 03, 2026"
    },
    {
      id: 3,
      problem: "Dijkstra",
      rating: 1600,
      topic: "Graphs",
      verdict: "Wrong Answer",
      date: "Dec 02, 2026"
    },
    {
      id: 4,
      problem: "Knapsack",
      rating: 1400,
      topic: "Dynamic Programming",
      verdict: "Accepted",
      date: "Dec 01, 2026"
    },
    {
      id: 5,
      problem: "Maximum Subarray",
      rating: 1200,
      topic: "Greedy",
      verdict: "Time Limit",
      date: "Nov 30, 2026"
    }
  ];

  return (
    <div className="recent-submissions">

      <div className="section-header">
        <h2>Recent Submissions</h2>
        <p>Your latest problem-solving activity</p>
      </div>

      <div className="table-container">

        <table className="submission-table">

          <thead>
            <tr>
              <th>Problem</th>
              <th>Rating</th>
              <th>Topic</th>
              <th>Verdict</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {submissions.map((submission) => (
              <tr key={submission.id}>

                <td className="problem-name">
                  {submission.problem}
                </td>

                <td>{submission.rating}</td>

                <td>{submission.topic}</td>

                <td>
                  <span
                    className={`verdict ${submission.verdict === "Accepted"
                      ? "accepted"
                      : submission.verdict === "Wrong Answer"
                      ? "wrong-answer"
                      : "time-limit"
                    }`}
                  >
                    {submission.verdict}
                  </span>
                </td>

                <td className="submission-date">
                  {submission.date}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default RecentSubmissions;
