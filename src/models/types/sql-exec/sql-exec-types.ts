import { z } from "zod";

import { executeMssqlResSchema } from "../../schemas/sql-exec/execute-mssql-res-schema.js";
import { executeMysqlResSchema } from "../../schemas/sql-exec/execute-mysql-res-schema.js";
import { executeReqSchema } from "../../schemas/sql-exec/execute-req-schema.js";
import { executeResSchema } from "../../schemas/sql-exec/execute-res-schema.js";

export type ExecuteMssqlRes = z.infer<typeof executeMssqlResSchema>;
export type ExecuteMysqlRes = z.infer<typeof executeMysqlResSchema>;
export type ExecuteReq = z.infer<typeof executeReqSchema>;
export type ExecuteRes = z.infer<typeof executeResSchema>;
export type Params = z.infer<typeof executeReqSchema.shape.params>;
export type Query = z.infer<typeof executeReqSchema.shape.query>;
