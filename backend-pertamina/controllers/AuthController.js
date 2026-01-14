import Users from "../models/UserModel.js";
import Roles from "../models/RoleModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/* REGISTER */
export const Register = async (req, res) => {
    const { name, email, password, confPassword, role_id } = req.body;

    if (password !== confPassword) {
        return res.status(400).json({ msg: "Password dan Confirm Password tidak sama" });
    }

    try {
        const salt = await bcrypt.genSalt();
        const hashPassword = await bcrypt.hash(password, salt);

        await Users.create({
            name,
            email,
            password: hashPassword,
            role_id
        });

        res.status(201).json({ msg: "Register berhasil" });
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};

/* LOGIN */
export const Login = async (req, res) => {
    try {
        const user = await Users.findOne({
            where: { email: req.body.email },
            include: Roles
        });

        if (!user) {
            return res.status(404).json({ msg: "User tidak ditemukan" });
        }

        const match = await bcrypt.compare(req.body.password, user.password);
        if (!match) {
            return res.status(400).json({ msg: "Password salah" });
        }

        const token = jwt.sign(
            { userId: user.id, role: user.role.role_name },
            "SECRET_PERTAMINA",
            { expiresIn: "1d" }
        );

        res.json({
            token,
            role: user.role.role_name,
            name: user.name
        });

    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};
