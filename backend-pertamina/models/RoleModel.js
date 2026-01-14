import { DataTypes } from "sequelize";
import db from "../config/DataBase.js";

const Roles = db.define("roles", {
    role_name: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    freezeTableName: true,
    timestamps: false
});

export default Roles;
