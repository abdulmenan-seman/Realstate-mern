import bcrypt from "bcryptjs";
import User from "../models/User.model.js";

/**
 * Creates or updates the initial administrator account.
 * When forceUpdate is false, it only creates an admin if none exists yet.
 */
export async function ensureAdminUser({
    email,
    username,
    password,
    fullName = "System Administrator",
    forceUpdate = false,
} = {}) {
    if (!email || !password) {
        return { skipped: true, reason: "Missing admin email or password" };
    }

    const normalizedEmail = email.trim().toLowerCase();
    const trimmedUsername = (username || normalizedEmail.split("@")[0]).trim();

    if (!forceUpdate) {
        const existingAdminCount = await User.countDocuments({ role: "admin" });
        if (existingAdminCount > 0) {
            return { skipped: true, reason: "Admin account already exists" };
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let admin = await User.findOne({ email: normalizedEmail });
    if (admin) {
        admin.role = "admin";
        admin.accountStatus = "active";
        admin.password = hashedPassword;
        admin.username = trimmedUsername;
        admin.fullName = fullName;
        await admin.save();
        return { action: "updated", email: normalizedEmail, username: trimmedUsername };
    }

    const existingUsername = await User.findOne({ username: trimmedUsername });
    if (existingUsername) {
        existingUsername.role = "admin";
        existingUsername.accountStatus = "active";
        existingUsername.password = hashedPassword;
        existingUsername.email = normalizedEmail;
        await existingUsername.save();
        return { action: "elevated", email: normalizedEmail, username: trimmedUsername };
    }

    admin = new User({
        username: trimmedUsername,
        fullName,
        email: normalizedEmail,
        password: hashedPassword,
        role: "admin",
        accountStatus: "active",
        phone: "+1234567890",
    });
    await admin.save();
    return { action: "created", email: normalizedEmail, username: trimmedUsername };
}
