
function TopicPerformance() {

  // Sample data (we will replace this with real data later)
  const topics = [
    { name: "Arrays", solved: 45, total: 60 },
    { name: "Dynamic Programming", solved: 20, total: 50 },
    { name: "Graphs", solved: 15, total: 40 },
    { name: "Greedy", solved: 30, total: 40 },
    { name: "Binary Search", solved: 25, total: 30 },
    { name: "Strings", solved: 18, total: 30 }
  ];

  return (
    <div className="topic-performance">

      <div className="section-header">
        <h2>Topic-wise Performance</h2>
        <p>Your problem-solving progress across DSA topics</p>
      </div>

      <div className="topics-list">

        {topics.map((topic) => {

          const percentage = Math.round(
            (topic.solved / topic.total) * 100
          );

          return (
            <div className="topic-item" key={topic.name}>

              <div className="topic-info">

                <span className="topic-name">
                  {topic.name}
                </span>

                <span className="topic-count">
                  {topic.solved} / {topic.total}
                </span>

              </div>

              <div className="progress-bar">

                <div
                  className="progress-fill"
                  style={{ width: `${percentage}%` }}
                ></div>

              </div>

              <span className="topic-percentage">
                {percentage}% completed
              </span>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default TopicPerformance;
