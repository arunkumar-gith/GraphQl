import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA66CC"];

const DepartmentPieChart = ({ users }) => {
  const data = Object.values(
    users.reduce((acc, u) => {
      const department = u.department || "Unknown";
      acc[department] = acc[department] || { name: department, value: 0 };
      acc[department].value++;
      return acc;
    }, {})
  );

  return (
    <PieChart width={400} height={400}>
      <Pie data={data} dataKey="value" nameKey="name" outerRadius={150}>
        {data.map((_, i) => (
          <Cell key={i} fill={COLORS[i % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
};

export default DepartmentPieChart;
