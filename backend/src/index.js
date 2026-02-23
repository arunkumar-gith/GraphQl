const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");

const connectDB = require("./config/db");
const typeDefs = require("./schema/userSchema");
const resolvers = require("./resolver/userResolver");

async function startServer() {
  connectDB();

  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
  });

  console.log(`🚀 Server ready at ${url}`);
}

startServer();