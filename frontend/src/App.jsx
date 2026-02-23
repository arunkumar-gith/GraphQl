import { ApolloProvider } from "@apollo/client/react";
import client from "./appolo/client";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <ApolloProvider client={client}>
      <DashboardLayout>
        <Dashboard />
      </DashboardLayout>
    </ApolloProvider>
  );
}

export default App;