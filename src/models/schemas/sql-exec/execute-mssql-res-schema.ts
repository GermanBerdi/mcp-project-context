import { z } from "zod";

const engine = z.literal("mssql").describe("Identifies the driver that produced the result.");

const recordset = z
  .unknown()
  .describe("Rows returned by the first result set of the query. Undefined when the query returns no result set.");

const recordsets = z
  .unknown()
  .describe("All result sets returned by the query, e.g., when a stored procedure returns several SELECTs.");

const rowsAffected = z.array(z.number()).describe("Number of rows affected by each statement executed in the query.");

const output = z
  .unknown()
  .describe("Values of output parameters, keyed by parameter name. Empty when the query has no output parameters.");

export const executeMssqlResSchema = z
  .object({
    engine,
    recordset,
    recordsets,
    rowsAffected,
    output,
  })
  .describe("Raw result returned by the mssql driver. Used for mssql connections.");
