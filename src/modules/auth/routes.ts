import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomBytes, createHash } from "node:crypto";
import { z } from "zod";
import { rateLimit } from "express-rate-limit";
import { db } from "../../config/db.js";
import { env } from "../../config/env.js";
import { authenticate, loadUser, User } from "../../middleware/auth.js";
export const auth = Router();
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const cookie = {
  httpOnly: true,
  secure: env.COOKIE_SECURE === "true",
  sameSite: "lax" as const,
  path: "/api/v1/auth",
};
const access = (u: User) =>
  jwt.sign({ type: "access" }, env.JWT_SECRET, {
    subject: u.id,
    audience: "layer-poultry",
    expiresIn: "15m",
    algorithm: "HS256",
  });
function origin(req: Request, res: Response, next: () => void) {
  if (req.headers.origin && req.headers.origin !== env.FRONTEND_URL) {
    res.status(403).json({ message: "Invalid origin" });
    return;
  }
  next();
}
auth.use(origin);
auth.post(
  "/login",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }),
  async (req, res, next) => {
    try {
      const { username, password } = z
        .object({
          username: z.string().trim().min(1).max(100),
          password: z.string().min(1).max(200),
        })
        .parse(req.body);
      const rows = await db.$queryRaw<
        { id: string; password_hash: string }[]
      >`SELECT id,password_hash FROM users WHERE username=${username} AND is_active`;
      const row = rows[0];
      if (!row || !(await bcrypt.compare(password, row.password_hash))) {
        res.status(401).json({ message: "Invalid credentials" });
        return;
      }
      const u = await loadUser(row.id);
      if (!u) {
        res.sendStatus(401);
        return;
      }
      const token = randomBytes(48).toString("hex");
      await db.$transaction([
        db.$executeRaw`INSERT INTO refresh_sessions(user_id,token_hash,expires_at) VALUES(${u.id}::uuid,${hash(token)},now()+interval '7 days')`,
        db.$executeRaw`UPDATE users SET last_login_at=now() WHERE id=${u.id}::uuid`,
      ]);
      res
        .cookie("refresh", token, { ...cookie, maxAge: 604800000 })
        .json({ user: u, accessToken: access(u) });
    } catch (e) {
      next(e);
    }
  },
);
auth.post("/refresh", async (req, res, next) => {
  try {
    const old = req.cookies.refresh;
    if (typeof old !== "string") {
      res.sendStatus(401);
      return;
    }
    const token = randomBytes(48).toString("hex");
    const id = await db.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<
        { user_id: string }[]
      >`UPDATE refresh_sessions SET revoked_at=now() WHERE token_hash=${hash(old)} AND revoked_at IS NULL AND expires_at>now() RETURNING user_id`;
      if (!rows[0]) return null;
      await tx.$executeRaw`INSERT INTO refresh_sessions(user_id,token_hash,expires_at) VALUES(${rows[0].user_id}::uuid,${hash(token)},now()+interval '7 days')`;
      return rows[0].user_id;
    });
    const u = id ? await loadUser(id) : null;
    if (!u) {
      res.clearCookie("refresh", cookie).sendStatus(401);
      return;
    }
    res
      .cookie("refresh", token, { ...cookie, maxAge: 604800000 })
      .json({ user: u, accessToken: access(u) });
  } catch (e) {
    next(e);
  }
});
auth.post("/logout", async (req, res, next) => {
  try {
    if (typeof req.cookies.refresh === "string")
      await db.$executeRaw`UPDATE refresh_sessions SET revoked_at=now() WHERE token_hash=${hash(req.cookies.refresh)}`;
    res.clearCookie("refresh", cookie).sendStatus(204);
  } catch (e) {
    next(e);
  }
});
auth.get("/me", authenticate, (_req, res) => res.json(res.locals.user));
