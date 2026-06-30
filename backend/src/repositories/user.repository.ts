import User from "../models/user.model";

class UserRepository {
  async getAllUsers() {
    return await User.find();
  }
}

export default new UserRepository();