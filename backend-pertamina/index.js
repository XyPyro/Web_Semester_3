import express from "express";
import db from "./config/DataBase.js";
import Roles from "./models/RoleModel.js";
import Users from "./models/UserModel.js";
import Profiles from "./models/ProfileModel.js";
import router from "./routes/index.js";

const app = express();

try {
    await db.authenticate();
    console.log("Database connected");

    await Roles.sync();
    await Users.sync();
    await Profiles.sync();
} catch (error) {
    console.error(error);
}

app.use(express.json());
app.use(router);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
