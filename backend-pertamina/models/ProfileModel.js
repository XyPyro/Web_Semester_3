import { DataTypes } from "sequelize";
import db from "../config/DataBase.js";
import Users from "./UserModel.js";

const Profiles = db.define("profiles", {
    phone: {
        type: DataTypes.STRING
    },
    address: {
        type: DataTypes.TEXT
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    freezeTableName: true,
    timestamps: false
});

/* RELASI */
Profiles.belongsTo(Users, { foreignKey: "user_id" });
Users.hasOne(Profiles, { foreignKey: "user_id" });

export default Profiles;
