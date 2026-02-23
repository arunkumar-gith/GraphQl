const User = require("../models/user");

const resolvers = {
  Query: {
    getUsers: async () => await User.find(),

    getUserById: async (_, { id }) => await User.findById(id),

    getUsersByDepartment: async (_, { department }) =>
      await User.find({ department }),
  },

  Mutation: {
    createUser: async (_, { input }) => {
      const user = new User(input);
      return await user.save();
    },

    updateUser: async (_, { id, input }) =>
      await User.findByIdAndUpdate(id, input, { new: true }),

    deleteUser: async (_, { id }) => {
      await User.findByIdAndDelete(id);
      return true;
    },
  },
};

module.exports = resolvers;
