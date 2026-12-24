import mysql from "mysql2/promise";

export function mysqlOptions(env = process.env) {
  const connectionString = env.DATABASE_URL;
  if (connectionString) {
    let url;
    try {
      url = new URL(connectionString);
    } catch {
      throw new Error("DATABASE_URL must be a valid MySQL connection URL.");
    }
    if (url.protocol !== "mysql:" && url.protocol !== "mysql2:") {
      throw new Error("DATABASE_URL must use the mysql:// scheme.");
    }
    const database = decodeURIComponent(url.pathname.replace(/^\//, ""));
    if (!url.hostname || !database || !url.username) {
      throw new Error("DATABASE_URL must include a host, database, and username.");
    }
    const options = {
      host: url.hostname,
      port: Number(url.port || 3306),
      database,
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      charset: "utf8mb4",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 10000,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
    };
    if (url.searchParams.get("ssl") === "true" || url.searchParams.get("ssl-mode") === "REQUIRED") {
      options.ssl = { minVersion: "TLSv1.2" };
    }
    return options;
  }

  return {
    host: env.DB_HOST || "127.0.0.1",
    port: Number(env.DB_PORT || 3306),
    database: env.DB_NAME || "landcart_db",
    user: env.DB_USER || "root",
    password: env.DB_PASSWORD || "",
    charset: "utf8mb4",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 10000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
  };
}

export function createPool(env = process.env) {
  return mysql.createPool(mysqlOptions(env));
}

export function createConnection(env = process.env) {
  return mysql.createConnection(mysqlOptions(env));
}
