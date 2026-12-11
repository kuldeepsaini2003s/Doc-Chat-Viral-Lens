import { app } from "./app.js";
import connectDB from "./platform/persistence/prisma.js";
import { runStartupChecks } from "./platform/config/startupCheck.js";
import { logger } from "./platform/logger.js";
import { env } from "./platform/config/env.js";

connectDB()
  .then(runStartupChecks)
  .then(() => {
    app.listen(env.port, () => {
      logger.info(`Server is running on port ${env.port}`);
    });
  })
  .catch((error) => {
    logger.error("Error while starting server", error);
    process.exit(1);
  });
