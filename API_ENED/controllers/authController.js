const User = require("../models/User.js");
const jwt = require('jsonwebtoken');
const bcrypt = require("bcrypt");
const fs = require('fs');
const path = require('path');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    })
}

// =========================
// REGISTER
// =========================
exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username) return res.status(400).json({ err: "Nome não definido" });
        if (!email) return res.status(400).json({ err: "Email não definido" });
        if (!password || password.length <= 6) return res.status(400).json({ err: "Senha inválida" });

        const userExists1 = await User.findOne({ email });
        const userExists2 = await User.findOne({ name: username });

        if (userExists1) return res.status(400).json({ message: 'Email já em uso' });
        if (userExists2) return res.status(400).json({ message: 'Nome já em uso' });

        const salt = await bcrypt.genSalt(12);
        const hashed_password = await bcrypt.hash(password, salt);

        let profilePicUrl = null;

        if (req.file) {
            profilePicUrl = `/uploads/profiles/${req.file.filename}`;
        }

        const newUser = new User({
            name: username,
            password: hashed_password,
            email,
            profilePic: profilePicUrl,
            createdAt: new Date(),
            role: "aluno"
        });

        await newUser.save();

        const token = generateToken(newUser._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
        }).status(201).json({
            success: true,
            user: {
                id: newUser._id,
                profilePic: newUser.profilePic,
                name: newUser.name,
                role: newUser.role
            }
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ err: "Erro no servidor" });
    }
};

// =========================
// LOGIN
// =========================
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ err: "Usuario não encontrado" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ err: "Senha inválida" });

        const token = generateToken(user._id);

        return res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
        }).status(200).json({
            success: true,
            user: {
                id: user._id,
                profilePic: user.profilePic,
                name: user.name,
                role: user.role
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ err: "Erro no servidor" });
    }
};

// =========================
// EDIT USER (SEM FOTO)
// =========================
exports.editUser = async (req, res) => {
    const { password, newPassword, name, email } = req.body;

    try {
        const user = await User.findById(req.user.id);

        if (!user) return res.status(400).json({ err: "Usuario não encontrado" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ err: "Senha inválida" });

        user.name = name;
        user.email = email;

        if (newPassword) {
            const salt = await bcrypt.genSalt(12);
            user.password = await bcrypt.hash(newPassword, salt);
        }

        await user.save();

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                profilePic: user.profilePic,
                role: user.role,
                email: user.email
            }
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ err: "Erro no servidor" });
    }
};

// =========================
// EDIT USER COM FOTO
// =========================
exports.editUserWP = async (req, res) => {
    const { password, newPassword, name, email } = req.body;

    try {
        const user = await User.findById(req.user.id);

        if (!user) return res.status(400).json({ err: "Usuario não encontrado" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ err: "Senha inválida" });

        user.name = name;
        user.email = email;

        if (newPassword) {
            const salt = await bcrypt.genSalt(12);
            user.password = await bcrypt.hash(newPassword, salt);
        }

        if (req.file) {
            const originalName = req.file.originalname;
            const ext = path.extname(originalName);
            const nameWithoutExt = path.basename(originalName, ext);
            const truncatedName = nameWithoutExt.slice(0, 28);

            const uniqueSuffix = Date.now() + '-' + Math.random().toString(36).substring(2, 9);
            const newFilename = `${truncatedName}-${uniqueSuffix}${ext}`;

            const oldPath = req.file.path;
            const newPath = path.join(path.dirname(oldPath), newFilename);

            fs.renameSync(oldPath, newPath);

            // deletar imagem antiga
            if (
                user.profilePic &&
                user.profilePic !== '/uploads/profiles/default.jpg' &&
                !user.profilePic.startsWith('data:image')
            ) {
                const oldFilePath = path.join(__dirname, '..', user.profilePic);
                fs.unlink(oldFilePath, () => {});
            }

            user.profilePic = `/uploads/profiles/${newFilename}`;
        }

        await user.save();

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                profilePic: user.profilePic,
                role: user.role,
                email: user.email
            }
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ err: "Erro no servidor" });
    }
};

// =========================
// DELETE USER 🔥
// =========================
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) return res.status(404).json({ err: "Usuario não encontrado" });

        // deletar foto
        if (
            user.profilePic &&
            user.profilePic !== '/uploads/profiles/default.jpg' &&
            !user.profilePic.startsWith('data:image')
        ) {
            const filePath = path.join(__dirname, '..', user.profilePic);
            fs.unlink(filePath, () => {});
        }

        await User.findByIdAndDelete(req.user.id);

        res.clearCookie("token", {
            httpOnly: true,
            sameSite: "Lax",
            secure: false
        });

        return res.status(200).json({
            success: true,
            message: "Usuário deletado"
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ err: "Erro no servidor" });
    }
};

// =========================
// LOGOUT
// =========================
exports.logout = async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "Lax",
        secure: false
    });

    return res.status(200).json({ message: "Usuario deslogado" });
};

exports.getUserlevel = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        const role = user.role

        return res.status(200).json({
            success: true,
            message: "Usuário encontrado",
            role: user.role
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ err: "Erro no servidor" });
    }
};