import { z } from "zod";

const engine = z.literal("mysql").describe("Identifies the driver that produced the result.");

const queryResult = z
  .unknown()
  .describe(
    "Result of the executed SQL query. This can be an array of rows (e.g., for SELECT queries) or an object with metadata (e.g., for INSERT, UPDATE, DELETE).",
  );

const fieldPacket = z
  .unknown()
  .describe("Array of metadata about the columns returned in the result set. Only available for SELECT queries.");

export const executeMysqlResSchema = z
  .object({
    engine,
    queryResult,
    fieldPacket,
  })
  .describe("Raw result returned by the mysql2 driver. Used for mysql and mariadb connections.");
