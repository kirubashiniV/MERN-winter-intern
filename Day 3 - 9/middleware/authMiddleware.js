import jwt from "jsonwebtoken";
import User from "../model/UserModel.js";

const COOKIE_NAME = "auth_token";

async function authenticateUser(req, res, next) {
    const cookie = req.headers.cookie
        ?.split(";")
        .map((part) => part.trim())
        .find((part) => part.startsWith(`${COOKIE_NAME}=`));
    const token = cookie?.slice(COOKIE_NAME.length + 1);

    if (!token) {
        return res.status(401).json({ message: "Please log in to continue." });
    }

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        return res.status(401).json({ message: "Your login has expired. Please log in again." });
    }

    if (!payload || typeof payload !== "object" || typeof payload.sub !== "string") {
        return res.status(401).json({ message: "Invalid login. Please log in again." });
    }

    const user = await User.findById(payload.sub).select("_id name email role");
    if (!user) {
        return res.status(401).json({ message: "User account was not found." });
    }

    req.user = {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
    };

    return next();
}

export default authenticateUser;
