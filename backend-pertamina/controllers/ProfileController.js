import Profiles from "../models/ProfileModel.js";
import Users from "../models/UserModel.js";
import Roles from "../models/RoleModel.js";

/* CREATE */
export const createProfile = async (req, res) => {
    try {
        await Profiles.create({
            user_id: req.body.user_id,
            department: req.body.department,
            position: req.body.position,
            phone: req.body.phone
        });
        res.status(201).json({ msg: "Profile berhasil ditambahkan" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
};

/* READ ALL */
export const getProfiles = async (req, res) => {
    try {
        const profiles = await Profiles.findAll({
            include: {
                model: Users,
                include: Roles
            }
        });
        res.json(profiles);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};

/* READ BY ID */
export const getProfileById = async (req, res) => {
    try {
        const profile = await Profiles.findOne({
            where: { id: req.params.id },
            include: Users
        });
        res.json(profile);
    } catch (error) {
        res.status(404).json({ msg: error.message });
    }
};

/* UPDATE */
export const updateProfile = async (req, res) => {
    try {
        await Profiles.update(req.body, {
            where: { id: req.params.id }
        });
        res.json({ msg: "Profile berhasil diupdate" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
};

/* DELETE */
export const deleteProfile = async (req, res) => {
    try {
        await Profiles.destroy({
            where: { id: req.params.id }
        });
        res.json({ msg: "Profile berhasil dihapus" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
};
