import { z } from "zod";

import { executeMssqlResSchema } from "./execute-mssql-res-schema.js";
import { executeMysqlResSchema } from "./execute-mysql-res-schema.js";

export const executeResSchema = z
  .discriminatedUnion("engine", [executeMssqlResSchema, executeMysqlResSchema])
  .describe("Result of the executed SQL query, in the native shape of the driver identified by 'engine'.");
