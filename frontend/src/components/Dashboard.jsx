import { useQuery } from "@apollo/client/react";
import { Grid, Typography } from "@mui/material";
import { GET_USERS } from "../graphql/queries";
import StatsCard from "./StatsCard";
import UserChart from "./UserChart";
import DepartmentPieChart from "./DepartmentPieChart";
import AgeChart from "./AgeChart";
import UserGrowthChart from "./UserGrowthChart";
import TechRadarChart from "./TechRadarChart";
const Dashboard = () => {
  const { data, loading, error } = useQuery(GET_USERS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading data</p>;

  const users = data.getUsers;

  return (
    <>
      <Typography variant="h4" mb={4} fontWeight="bold">
        User Dashboard
      </Typography>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <StatsCard title="Total Users" value={users.length} />
        </Grid>

        <Grid item xs={12} md={4}>
          <StatsCard
            title="Average Age"
            value={
              Math.round(
                users.reduce((acc, user) => acc + (user.age || 0), 0) /
                  users.length,
              ) || 0
            }
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <StatsCard
            title="Users With Age Data"
            value={users.filter((u) => u.age).length}
          />
        </Grid>
      </Grid>

      <UserChart data={users} />
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <DepartmentPieChart users={users} />
        </Grid>
        <Grid item xs={12} md={4}>
          <TechRadarChart users={users} />
        </Grid>
      </Grid>

      {/* <AgeChart users={users} /> */}
      {/* <UserGrowthChart users={users} /> */}
    </>
  );
};

export default Dashboard;
