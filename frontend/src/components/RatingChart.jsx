import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function RatingChart() {

  // Sample Codeforces rating history
  const ratingData = [
    { contest: "Contest 1", rating: 900 },
    { contest: "Contest 2", rating: 980 },
    { contest: "Contest 3", rating: 1050 },
    { contest: "Contest 4", rating: 1120 },
    { contest: "Contest 5", rating: 1250 },
    { contest: "Contest 6", rating: 1450 },
    { contest: "Contest 7", rating: 1380 },
    { contest: "Contest 8", rating: 1550 },
    { contest: "Contest 9", rating: 1650 }
  ];

  return (
    <div className="rating-chart">

      <div className="section-header">
        <h2>Rating Progress</h2>
        <p>Your Codeforces rating history</p>
      </div>

      <div className="chart-container">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart
            data={ratingData}
            margin={{
              top: 10,
              right: 20,
              left: 0,
              bottom: 5
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="contest"
              tick={{ fill: "#64748b", fontSize: 12 }}
            />

            <YAxis
              domain={["dataMin - 100", "dataMax + 100"]}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="rating"
              stroke="#4f46e5"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: "#4f46e5"
              }}
              activeDot={{ r: 7 }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default RatingChart;
