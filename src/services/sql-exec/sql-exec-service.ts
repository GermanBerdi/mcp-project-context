import * as errors from "../../errors/errors.js";

import { service as databaseConnectionsService } from "../database-connections/database-connections-service.js";
import { executeMssql } from "./execute-mssql-service.js";
import { executeMysql } from "./execute-mysql-service.js";

import * as models from "../../models/models.js";

const execute = async (executeReq: models.types.sqlExec.ExecuteReq): Promise<models.types.sqlExec.ExecuteRes> => {
  const { connection_id, query, params } = executeReq;
  try {
    const connection = await databaseConnectionsService.getById(connection_id);

    switch (connection.connection_type) {
      case "mariadb":
      case "mysql":
        return await executeMysql(connection, query, params);
      case "mssql":
        return await executeMssql(connection, query, params);
      default:
        throw new errors.Service(`Connection type '${connection.connection_type}' is not supported by execute_sql`);
    }
  } catch (error) {
    const errorMessage = `Error in execute at sql-exec service: ${String(error)}`;
    console.error(errorMessage);
    throw new errors.Service(errorMessage);
  }
};

export const service = {
  execute,
};
