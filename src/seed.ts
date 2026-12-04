import "dotenv/config";
import bcrypt from "bcryptjs";
import { db } from "./config/db.js";
async function main() {
  const password = process.env.OWNER_PASSWORD;
  if (!password || password.length < 12 || Buffer.byteLength(password) > 72)
    throw Error(
      "OWNER_PASSWORD must be at least 12 characters and at most 72 bytes",
    );
  const username = process.env.OWNER_USERNAME || "owner";
  const name = process.env.OWNER_NAME || "Business Owner";
  const hash = await bcrypt.hash(password, 12);
  await db.$transaction(async (tx) => {
    await tx.$executeRaw`LOCK TABLE users IN SHARE ROW EXCLUSIVE MODE`;
    const existing = await tx.$queryRaw<
      { id: string }[]
    >`SELECT id FROM users LIMIT 1`;
    if (existing.length) throw Error("Bootstrap refused: users already exist");
    const roles = await tx.$queryRaw<
      { id: string }[]
    >`SELECT id FROM roles WHERE code='OWNER' AND is_active`;
    if (!roles.length) throw Error("Run schema.sql first");
    const users = await tx.$queryRaw<
      { id: string }[]
    >`INSERT INTO users(name,username,password_hash) VALUES(${name},${username},${hash}) RETURNING id`;
    await tx.$executeRaw`INSERT INTO user_roles(user_id,role_id) VALUES(${users[0].id}::uuid,${roles[0].id}::uuid)`;
  });
  console.log("Owner created");
}
main()
  .catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
