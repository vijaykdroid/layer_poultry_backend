import { app } from "./app.js";
import { env } from "./config/env.js";
import { db } from "./config/db.js";
await db.$connect();
const server = app.listen(env.PORT, () =>
  console.log(`Layer Poultry API on ${env.PORT}`),
);
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () =>
    server.close(() => {
      void db.$disconnect().finally(() => process.exit(0));
    }),
  );
