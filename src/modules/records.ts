import { Router, Request, Response, NextFunction } from "express";
import { db } from "../config/db.js";
import { authenticate } from "../middleware/auth.js";
import { catalog } from "./catalog.js";
export const records = Router();
records.use(authenticate, (req, res, next) => {
  if (!res.locals.user.roles.includes("OWNER")) {
    res
      .status(403)
      .json({ message: "This preview workspace is restricted to the owner." });
    return;
  }
  next();
});
const wrap =
  (fn: (req: Request, res: Response) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) => {
    fn(req, res).catch(next);
  };
function config(t: string) {
  return Object.prototype.hasOwnProperty.call(catalog, t)
    ? catalog[t as keyof typeof catalog]
    : null;
}
function ident(t: string) {
  return '"' + t + '"';
}
function source(t: string) {
  return "public." + ident(t);
}
function projection(t: string) {
  return t === "users"
    ? "id,name,username,email,phone,is_active,last_login_at,created_at"
    : "*";
}
records.get(
  "/:table",
  wrap(async (req, res) => {
    const t = req.params.table,
      c = config(t);
    if (!c) {
      res.sendStatus(404);
      return;
    }
    const page = Math.max(1, Math.min(100000, Number(req.query.page) || 1));
    const search = String(req.query.search || "").slice(0, 200);
    const base = `SELECT ${projection(t)} FROM ${source(t)}`;
    const rows = (await db.$queryRawUnsafe(
      `SELECT to_jsonb(x) AS row FROM (${base}) x WHERE to_jsonb(x)::text ILIKE $1 ORDER BY to_jsonb(x)::text LIMIT 25 OFFSET $2::int`,
      `%${search}%`,
      (page - 1) * 25,
    )) as { row: unknown }[];
    const count = (await db.$queryRawUnsafe(
      `SELECT count(*)::int AS total FROM (${base}) x WHERE to_jsonb(x)::text ILIKE $1`,
      `%${search}%`,
    )) as { total: number }[];
    res.json({
      rows: rows.map((r) => r.row),
      total: count[0].total,
      config: c,
    });
  }),
);
function values(t: string, body: Record<string, unknown>) {
  const c = config(t)!;
  const fields = c.fields.filter((f) =>
    Object.prototype.hasOwnProperty.call(body, f.name),
  );
  if (Object.keys(body).some((k) => !fields.some((f) => f.name === k)))
    throw Error("Unknown field");
  return fields.map((f) => {
    const v = body[f.name];
    if (
      v !== null &&
      typeof v !== "string" &&
      typeof v !== "boolean" &&
      typeof v !== "number"
    )
      throw Error("Invalid value");
    return { name: f.name, type: f.type, value: v === null ? null : String(v) };
  });
}
records.post(
  "/:table",
  wrap(async (req, res) => {
    const t = req.params.table,
      c = config(t);
    if (!c || c.mode === "read") {
      res.sendStatus(403);
      return;
    }
    try {
      const v = values(t, req.body);
      if (!v.length) {
        res.status(400).json({ message: "Enter fields" });
        return;
      }
      const rows = await db.$transaction(async (tx) => {
        const r = (await tx.$queryRawUnsafe(
          `INSERT INTO ${source(t)} (${v.map((f) => ident(f.name)).join(",")}) VALUES (${v.map((f, i) => `$${i + 1}::${f.type}`).join(",")}) RETURNING id`,
          ...v.map((f) => f.value),
        )) as { id: string }[];
        await tx.$executeRaw`INSERT INTO audit_logs(user_id,module,action,entity_type,entity_id) VALUES (${res.locals.user.id}::uuid,${t},'CREATE',${t},${r[0].id}::uuid)`;
        return r;
      });
      res.status(201).json(rows[0]);
    } catch (e) {
      console.error(e);
      res.status(400).json({
        message:
          "Unable to save. Check required fields, unique codes and references.",
      });
    }
  }),
);
records.patch(
  "/:table/:id",
  wrap(async (req, res) => {
    const t = req.params.table,
      c = config(t);
    if (!c || c.mode === "read") {
      res.sendStatus(403);
      return;
    }
    try {
      const v = values(t, req.body);
      if (!v.length) {
        res.sendStatus(400);
        return;
      }
      const guard =
        c.mode === "draft" ? " AND status IN ('DRAFT','PENDING')" : "";
      const n = await db.$transaction(async (tx) => {
        const count = await tx.$executeRawUnsafe(
          `UPDATE ${source(t)} SET ${v.map((f, i) => `${ident(f.name)}=$${i + 1}::${f.type}`).join(",")} WHERE id=$${v.length + 1}::uuid${guard}`,
          ...v.map((f) => f.value),
          req.params.id,
        );
        if (count)
          await tx.$executeRaw`INSERT INTO audit_logs(user_id,module,action,entity_type,entity_id) VALUES (${res.locals.user.id}::uuid,${t},'UPDATE',${t},${req.params.id}::uuid)`;
        return count;
      });
      res
        .status(n ? 200 : 409)
        .json({ message: n ? "Saved" : "Record not editable" });
    } catch (e) {
      console.error(e);
      res
        .status(400)
        .json({ message: "Unable to update. Check values and references." });
    }
  }),
);
