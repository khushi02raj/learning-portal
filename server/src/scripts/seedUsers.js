const bcrypt = require("bcryptjs");
const env = require("../config/env");
const { connectDb } = require("../config/db");
const User = require("../modules/users/user.model");

const seedUser = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Skipping ${role} (${email}) - already exists.`);
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashedPassword, role });
  console.log(`Created ${role} user: ${email}`);
};

const run = async () => {
  await connectDb(env.mongoUri);

  await seedUser({
    name: process.env.SEED_MANAGER_NAME || "Manager",
    email: process.env.SEED_MANAGER_EMAIL || "manager@mmp.local",
    password: process.env.SEED_MANAGER_PASSWORD || "manager123",
    role: "manager",
  });

  await seedUser({
    name: process.env.SEED_SUPER_ADMIN_NAME || "Super Admin",
    email: process.env.SEED_SUPER_ADMIN_EMAIL || "superadmin@mmp.local",
    password: process.env.SEED_SUPER_ADMIN_PASSWORD || "superadmin123",
    role: "super_admin",
  });

  console.log("User seed completed.");
  process.exit(0);
};

run().catch((error) => {
  console.error("User seed failed", error);
  process.exit(1);
});
