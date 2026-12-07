import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { userModel } from "../src/database/model/user.model.js";

dotenv.config({ path: "./config/.env" });

const superAdminPassword = process.env.LOCAL_SEED_SUPERADMIN_PASSWORD;
const adminPassword = process.env.LOCAL_SEED_ADMIN_PASSWORD;
const customerPassword = process.env.LOCAL_SEED_CUSTOMER_PASSWORD;

if (!superAdminPassword || !adminPassword || !customerPassword) {
  throw new Error(
    "Set LOCAL_SEED_SUPERADMIN_PASSWORD, LOCAL_SEED_ADMIN_PASSWORD, and LOCAL_SEED_CUSTOMER_PASSWORD in config/.env before seeding.",
  );
}

const accounts = [
  {
    name: "Super Admin",
    email: "superadmin@local.com",
    password: superAdminPassword,
    role: "superAdmin" as const,
  },
  {
    name: "Admin",
    email: "admin@local.com",
    password: adminPassword,
    role: "admin" as const,
  },
  {
    name: "Customer",
    email: "customer@local.com",
    password: customerPassword,
    role: "user" as const,
  },
];

await mongoose.connect(
  process.env.MONGODB_URI || "mongodb://localhost:27017/e-commerce",
);

await userModel.deleteMany({
  email: {
    $in: [
      "superadmin@local.test",
      "admin@local.test",
      "customer@local.test",
      "superadmin@local.com",
      "admin@local.com",
      "customer@local.com",
    ],
  },
});

for (const account of accounts) {
  const password = await bcrypt.hash(account.password, 10);
  await userModel.updateOne(
    { email: account.email },
    {
      $set: {
        name: account.name,
        email: account.email,
        password,
        role: account.role,
        isActive: true,
        isBlocked: false,
      },
    },
    { upsert: true },
  );
  console.log(`${account.role}: ${account.email}`);
}

await mongoose.disconnect();
