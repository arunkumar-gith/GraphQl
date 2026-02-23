import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const AgeChart = ({ users }) => {
  const data = users.map(u => ({
    name: u.name,
    age: u.age || 0
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="name" hide />
        <YAxis />
        <Tooltip />
        <Bar dataKey="age" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default AgeChart;