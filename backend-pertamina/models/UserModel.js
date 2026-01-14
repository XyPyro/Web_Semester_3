import { DataTypes } from "sequelize";
import db from "../config/DataBase.js";
import Roles from "./RoleModel.js";

const Users = db.define("users", {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    freezeTableName: true,
    timestamps: false
});

/* RELASI */
Users.belongsTo(Roles, { foreignKey: "role_id" });
Roles.hasMany(Users, { foreignKey: "role_id" });

export default Users;
