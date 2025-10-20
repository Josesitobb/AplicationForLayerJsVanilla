import {
  getAllUsers,
  createUser,
  updateUser,
  deleterUser,
} from "../services/user.service.js";

import { validateUser } from "../dto/user.validator.js";
import { validateEditUser } from "../dto/user.edit.validato.js";

export const allUsers = async (req, res) => {
  try {
    const users = await getAllUsers();

    res.status(200).json({
      status: true,
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Error retrieving users",
      error: error.message,
    });
  }
};

export const newUser = async (req, res) => {
  try {
    console.log(req.body);
    const dataValidated = validateUser(req.body);
    if (!dataValidated) {
      throw new Error("Invalid user data");
    }

    const newUser = await createUser(req.body);

    return res.status(201).json({
      status: true,
      message: "User created successfully",
      data: newUser,
    });


  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};


export const editUser = async (req, res) => {
    try {
        const dataValidated = validateEditUser(req.body);
        if (!dataValidated) {
            throw new Error("Invalid user data");
        }

        const updatedUser = await updateUser(req.params.id, req.body);

        return res.status(200).json({
            status: true,
            message: "User updated successfully",
            data: updatedUser,
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
        });
    }
}
