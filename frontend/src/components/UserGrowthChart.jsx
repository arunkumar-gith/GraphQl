import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const UserGrowthChart = ({ users }) => {
  const grouped = {};

  users.forEach(u => {
    const date = new Date(u.createdAt).toLocaleDateString();
    grouped[date] = (grouped[date] || 0) + 1;
  });

  const data = Object.entries(grouped).map(([date, count]) => ({
    date,
    count
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="count" />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default UserGrowthChart;