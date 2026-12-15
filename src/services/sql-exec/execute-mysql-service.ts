import mysql from "mysql2/promise";

import * as models from "../../models/models.js";

export const executeMysql = async (
  connection: models.types.databaseConnections.Row,
  query: models.types.sqlExec.Query,
  params: models.types.sqlExec.Params,
): Promise<models.types.sqlExec.ExecuteMysqlRes> => {
  const pool = mysql.createPool({
    host: connection.host,
    port: connection.port,
    database: connection.database_name,
    user: connection.username,
    password: connection.password,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    allowPublicKeyRetrieval: true,
  });

  try {
    const safeParams = params ?? [];
    const [queryResult, fieldPacket] = await pool.execute(query, safeParams);
    return { engine: "mysql", queryResult, fieldPacket };
  } finally {
    await pool.end();
  }
};
