import { Sequelize } from "sequelize";

const db = new Sequelize("pertamina_db", "root", "", {
    host: "localhost",
    dialect: "mysql"
});

export default db;
