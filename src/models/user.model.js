import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { Task } from "./task.mode.js";

export const User = sequelize.define("User", {
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

// Relación 1:N (un usuario tiene muchas tareas)
User.hasMany(Task, { foreignKey: "userId" });
Task.belongsTo(User, { foreignKey: "userId" });