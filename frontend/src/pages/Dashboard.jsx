import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import TopicPerformance from "../components/TopicPerformance";
import RecentSubmissions from "../components/RecentSubmissions";
import RatingChart from "../components/RatingChart";

function Dashboard() {
  return (
    <div>
      <Navbar />

      <div className="dashboard-layout">

        <Sidebar />

        <main className="dashboard-content">

          <h1>Dashboard</h1>
          <p>Welcome to your DSA Intelligence dashboard!</p>

          <div className="stats-container">

            <StatCard
              title="Problems Solved"
              value="250"
              description="Total problems solved"
            />

            <StatCard
              title="Current Rating"
              value="1450"
              description="Codeforces rating"
            />

            <StatCard
              title="Contests"
              value="18"
              description="Contests participated"
            />

            <StatCard
              title="Current Rank"
              value="Specialist"
              description="Codeforces rank"
            />

          </div>

          {/* Topic-wise Performance */}
          <TopicPerformance />

          <RatingChart />

          {/* Recent Submissions */}
          <RecentSubmissions />

        </main>

      </div>
    </div>
  );
}

export default Dashboard;
