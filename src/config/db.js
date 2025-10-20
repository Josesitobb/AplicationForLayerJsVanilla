import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("sqldatos", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

try {
  await sequelize.authenticate();
  console.log("Conexion exitosa a la base de datos");
} catch (error) {
  console.error("Error al conectar a la base de datos:", error);
}
