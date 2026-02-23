import { Box } from "@mui/material";

const DashboardLayout = ({ children }) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f5f7fa",
        padding: 10,
      }}
    >
      {children}
    </Box>
  );
};

export default DashboardLayout;                                                        