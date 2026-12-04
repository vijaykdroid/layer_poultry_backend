import { Router } from "express";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { db } from "../../config/db.js";
import {
  authenticate,
  permit,
  has,
  globalAccess,
  User,
} from "../../middleware/auth.js";
export const dashboard = Router();
dashboard.use(authenticate, permit("dashboard.read"));
const date = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((s) => {
    const d = new Date(s + "T00:00:00Z");
    return !isNaN(+d) && d.toISOString().slice(0, 10) === s;
  });
const today = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
dashboard.get("/overview", async (req, res, next) => {
  try {
    const q = z
      .object({
        farmId: z.string().uuid().optional(),
        startDate: date.optional(),
        endDate: date.optional(),
      })
      .parse(req.query);
    const start = q.startDate ?? today(),
      end = q.endDate ?? today();
    if (start > end || (+new Date(end) - +new Date(start)) / 86400000 > 366) {
      res.status(400).json({ message: "Choose a valid range up to 367 days" });
      return;
    }
    const u: User = res.locals.user;
    const global = globalAccess(u);
    const scope = global
      ? Prisma.sql`TRUE`
      : Prisma.sql`(EXISTS(SELECT 1 FROM employee_shed_assignments a WHERE a.employee_id=${u.employee_id}::uuid AND a.shed_id=s.id AND a.assigned_from<=CURRENT_DATE AND (a.assigned_to IS NULL OR a.assigned_to>=CURRENT_DATE)) OR (${u.roles.includes("FARM_MANAGER")} AND EXISTS(SELECT 1 FROM employee_farm_assignments a WHERE a.employee_id=${u.employee_id}::uuid AND a.farm_id=s.farm_id AND a.assigned_from<=CURRENT_DATE AND (a.assigned_to IS NULL OR a.assigned_to>=CURRENT_DATE))))`;
    const filter = q.farmId
      ? Prisma.sql`AND s.farm_id=${q.farmId}::uuid`
      : Prisma.empty;
    const cte = Prisma.sql`WITH allowed AS (SELECT s.id,s.farm_id,s.capacity FROM sheds s WHERE s.is_active AND ${scope} ${filter})`;
    const rows = await db.$queryRaw<any[]>(
      Prisma.sql`${cte} SELECT f.id,f.name,count(DISTINCT a.id)::int sheds,coalesce(sum(a.capacity),0)::float8 capacity,coalesce(sum(b.live_birds),0)::float8 birds FROM allowed a JOIN farms f ON f.id=a.farm_id LEFT JOIN vw_shed_occupancy b ON b.shed_id=a.id GROUP BY f.id ORDER BY f.name`,
    );
    const farms = global
      ? await db.$queryRaw<
          any[]
        >`SELECT id,name FROM farms WHERE is_active ORDER BY name`
      : await db.$queryRaw<any[]>(
          Prisma.sql`WITH allowed AS (SELECT s.farm_id FROM sheds s WHERE s.is_active AND ${scope}) SELECT DISTINCT f.id,f.name FROM farms f JOIN allowed a ON a.farm_id=f.id ORDER BY f.name`,
        );
    const canProd = has(u, "egg_production.read"),
      canFeed = has(u, "feed.read"),
      canMort = has(u, "mortality.read");
    const production = canProd
      ? await db.$queryRaw<any[]>(
          Prisma.sql`${cte} SELECT e.production_date::text date,sum(e.total_eggs)::float8 eggs FROM egg_productions e JOIN allowed a ON a.id=e.shed_id WHERE e.status='APPROVED' AND e.production_date BETWEEN ${start}::date AND ${end}::date GROUP BY 1 ORDER BY 1`,
        )
      : [];
    const feed = canFeed
      ? await db.$queryRaw<any[]>(
          Prisma.sql`${cte} SELECT coalesce(sum(e.quantity_kg),0)::float8 value FROM feed_consumptions e JOIN allowed a ON a.id=e.shed_id WHERE e.status='APPROVED' AND e.consumption_date BETWEEN ${start}::date AND ${end}::date`,
        )
      : [];
    const mortality = canMort
      ? await db.$queryRaw<any[]>(
          Prisma.sql`${cte} SELECT coalesce(sum(t.quantity),0)::float8 value FROM flock_bird_transactions t JOIN allowed a ON a.id=t.shed_id WHERE t.transaction_type='MORTALITY' AND t.transaction_date BETWEEN ${start}::date AND ${end}::date`,
        )
      : [];
    const finance =
      global && has(u, "dashboard.financial")
        ? await db.$queryRaw<
            any[]
          >`SELECT (SELECT coalesce(sum(total_amount),0)::float8 FROM sales WHERE status='POSTED' AND sale_date BETWEEN ${start}::date AND ${end}::date AND (${q.farmId ?? null}::uuid IS NULL OR farm_id=${q.farmId ?? null}::uuid)) sales,(SELECT coalesce(sum(total_amount),0)::float8 FROM purchases WHERE status='POSTED' AND purchase_date BETWEEN ${start}::date AND ${end}::date AND (${q.farmId ?? null}::uuid IS NULL OR farm_id=${q.farmId ?? null}::uuid)) purchases,(SELECT coalesce(sum(total_amount),0)::float8 FROM expenses WHERE status='POSTED' AND expense_date BETWEEN ${start}::date AND ${end}::date AND (${q.farmId ?? null}::uuid IS NULL OR farm_id=${q.farmId ?? null}::uuid)) expenses`
        : [];
    const inventory =
      global && has(u, "inventory.stock.read")
        ? await db.$queryRaw<
            any[]
          >`SELECT count(DISTINCT item_id)::int low FROM vw_low_stock_items v JOIN warehouses w ON w.id=v.warehouse_id WHERE (${q.farmId ?? null}::uuid IS NULL OR w.farm_id=${q.farmId ?? null}::uuid)`
        : [];
    res.json({
      farms,
      performance: rows,
      overview: {
        farms: farms.filter((f) => !q.farmId || f.id === q.farmId).length,
        sheds: rows.reduce((n, r) => n + r.sheds, 0),
        birds: rows.reduce((n, r) => n + r.birds, 0),
        capacity: rows.reduce((n, r) => n + r.capacity, 0),
        eggs: canProd ? production.reduce((n, r) => n + r.eggs, 0) : null,
        feed: feed[0]?.value ?? null,
        mortality: mortality[0]?.value ?? null,
      },
      production,
      financial: finance[0] ?? null,
      inventory: inventory[0] ?? null,
    });
  } catch (e) {
    next(e);
  }
});
