import dotenv from "dotenv";
import dns from "dns";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "../config/db.js";
import { ensureAdminUser } from "../utils/seedAdminHelper.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config();

const seedAdmin = async () => {
    try {
        const remoteUri = process.env.MONGO || process.env.MONGODB_URI;
        const isRemoteSrv = Boolean(remoteUri && remoteUri.startsWith("mongodb+srv://"));

        try {
            await connectDB({ allowLocalFallback: !isRemoteSrv });
        } catch (err) {
            if (isRemoteSrv && err.message?.includes("querySrv")) {
                console.warn("DNS SRV lookup failed with local DNS; retrying using public DNS (8.8.8.8, 1.1.1.1)...");
                dns.setServers(["8.8.8.8", "1.1.1.1"]);
                await connectDB({ allowLocalFallback: false });
            } else {
                throw err;
            }
        }

        const adminEmail = process.env.ADMIN_EMAIL || "admin@realestatehub.com";
        const adminUsername = process.env.ADMIN_USERNAME || "superadmin";
        const adminPassword = process.env.ADMIN_PASSWORD || "Admin123456!";

        const result = await ensureAdminUser({
            email: adminEmail,
            username: adminUsername,
            password: adminPassword,
            forceUpdate: true,
        });

        const banner =
            result.action === "updated"
                ? "       EXISTING ADMIN CREDENTIALS UPDATED         "
                : result.action === "elevated"
                ? "       EXISTING USER ELEVATED TO ADMIN            "
                : "        NEW ADMIN ACCOUNT CREATED SUCCESSFULLY    ";

        console.log("\n==================================================");
        console.log(banner);
        console.log("==================================================");
        console.log(`\nEmail:    ${result.email}`);
        console.log(`Username: ${result.username}`);
        console.log(`Password: ${adminPassword}`);
        console.log(`Role:     admin`);
        console.log(`Status:   active`);
        console.log("\n==================================================\n");

        process.exit(0);
    } catch (err) {
        console.error("Failed to seed admin:", err.message);
        process.exit(1);
    }
};

seedAdmin();
