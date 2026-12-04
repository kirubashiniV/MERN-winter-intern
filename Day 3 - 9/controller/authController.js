import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/UserModel.js";

const COOKIE_NAME = "auth_token";
const TOKEN_AGE_SECONDS = 24 * 60 * 60;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function createToken(userId) {
    return jwt.sign(
        { sub: userId },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
}

function setAuthCookie(res, token) {
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    res.setHeader(
        "Set-Cookie",
        `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${TOKEN_AGE_SECONDS}${secure}`
    );
}

function clearAuthCookie(res) {
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    res.setHeader(
        "Set-Cookie",
        `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT${secure}`
    );
}

function publicUser(user) {
    return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
    };
}

export async function register(req, res) {
    const { name, email, password } = req.body ?? {};

    if (
        typeof name !== "string" ||
        name.trim() === "" ||
        typeof email !== "string" ||
        !EMAIL_PATTERN.test(email.trim()) ||
        typeof password !== "string" ||
        password.length < 8
    ) {
        return res.status(400).json({
            message: "Enter a name, a valid email, and a password with at least 8 characters."
        });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
        return res.status(409).json({ message: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    let user;

    try {
        user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash
        });
    } catch (error) {
        if (error?.code === 11000) {
            return res.status(409).json({ message: "An account with this email already exists." });
        }
        throw error;
    }

    return res.status(201).json({
        message: "Account created successfully.",
        user: publicUser(user)
    });
}

export async function login(req, res) {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({ message: "Enter your email and password." });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() })
        .select("+passwordHash");

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).json({ message: "Invalid email or password." });
    }

    setAuthCookie(res, createToken(user._id.toString()));
    return res.status(200).json({
        message: "Login successful.",
        user: publicUser(user)
    });
}

export function logout(req, res) {
    clearAuthCookie(res);
    return res.status(200).json({ message: "Logged out successfully." });
}
