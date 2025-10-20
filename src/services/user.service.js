import { User } from "../models/user.model.js";

export const getAllUsers = async () => {
  return await User.findAll();
};

export const createUser = async (data) => {
  const exist = await User.findOne({ where: { username: data.username } });

  if (exist) {
    throw new Error("Username already exists");
  }

  return await User.create(data);
};

export const updateUser = async (id, data) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error("User not found");
  }

  return await user.update(data);
};


export const deleterUser = async (id) =>{
    const user = await User.findByPk(id);
    if (!user) {
      throw new Error("User not found");
    }
    await user.destroy();
    return;
}
