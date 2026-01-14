import Roles from "../models/RoleModel.js";

/* CREATE ROLE */
export const createRole = async (req, res) => {
    try {
        if (!req.body.role_name) {
            return res.status(400).json({ msg: "role_name wajib diisi" });
        }

        await Roles.create({
            role_name: req.body.role_name
        });

        res.status(201).json({ msg: "Role berhasil ditambahkan" });
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};

/* READ ROLE */
export const getRoles = async (req, res) => {
    try {
        const roles = await Roles.findAll();
        res.json(roles);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};
