import sql from "mssql";

import * as models from "../../models/models.js";

export const executeMssql = async (
  connection: models.types.databaseConnections.Row,
  query: models.types.sqlExec.Query,
  params: models.types.sqlExec.Params,
): Promise<models.types.sqlExec.ExecuteMssqlRes> => {
  const pool = new sql.ConnectionPool({
    server: connection.host,
    port: connection.port,
    database: connection.database_name,
    user: connection.username,
    password: connection.password,
    options: connection.extra_config ?? {},
  });

  try {
    await pool.connect();
    const request = pool.request();
    const safeParams = params ?? [];
    safeParams.forEach((value, index) => request.input(`p${index + 1}`, value));
    const { recordset, recordsets, rowsAffected, output } = await request.query(query);
    return { engine: "mssql", recordset, recordsets, rowsAffected, output };
  } finally {
    await pool.close();
  }
};
