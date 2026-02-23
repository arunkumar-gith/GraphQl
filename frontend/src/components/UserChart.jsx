import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const UserChart = ({ data }) => {
  const formattedData = data.map((user) => ({
    name: user.name,
    age: user.age || 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={formattedData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="age" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default UserChart;

