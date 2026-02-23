import { Radar, RadarChart, PolarGrid, PolarAngleAxis, Tooltip } from "recharts";

const TechRadarChart = ({ users }) => {
  const count = {};

  users.forEach((u) => {
    (u.tech || []).forEach((t) => {
      count[t] = (count[t] || 0) + 1;
    });
  });

  const data = Object.entries(count).map(([tech, value]) => ({
    tech,
    value
  }));

  return (
    <RadarChart width={500} height={500} data={data}>
      <PolarGrid />
      <PolarAngleAxis dataKey="tech" />
      <Radar dataKey="value" />
      <Tooltip />
    </RadarChart>
  );
};

export default TechRadarChart;
