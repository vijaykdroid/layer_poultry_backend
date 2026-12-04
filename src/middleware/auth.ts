import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { db } from "../config/db.js";
import { env } from "../config/env.js";
export type User = {
  id: string;
  name: string;
  username: string;
  employee_id: string | null;
  roles: string[];
  permissions: string[];
};
export async function loadUser(id: string): Promise<User | null> {
  const rows = await db.$queryRaw<
    User[]
  >`SELECT u.id,u.name,u.username,u.employee_id,ARRAY(SELECT DISTINCT r.code FROM user_roles ur JOIN roles r ON r.id=ur.role_id WHERE ur.user_id=u.id AND r.is_active) roles,ARRAY(SELECT DISTINCT p.code FROM user_roles ur JOIN roles r ON r.id=ur.role_id JOIN role_permissions rp ON rp.role_id=r.id JOIN permissions p ON p.id=rp.permission_id WHERE ur.user_id=u.id AND r.is_active) permissions FROM users u WHERE u.id=${id}::uuid AND u.is_active`;
  return rows[0] ?? null;
}
export const has = (u: User, p: string) => u.permissions.includes(p);
export const globalAccess = (u: User) =>
  u.roles.some((r) => ["OWNER", "ADMIN", "ACCOUNTANT"].includes(r));
export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) throw Error();
    const claims = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ["HS256"],
      audience: "layer-poultry",
    }) as jwt.JwtPayload;
    if (!claims.sub || claims.type !== "access") throw Error();
    const u = await loadUser(claims.sub);
    if (!u) throw Error();
    res.locals.user = u;
    next();
  } catch {
    res.status(401).json({ message: "Authentication required" });
  }
}
export const permit =
  (p: string) => (_req: Request, res: Response, next: NextFunction) => {
    if (!has(res.locals.user, p)) {
      res.status(403).json({ message: "Permission denied" });
      return;
    }
    next();
  };
