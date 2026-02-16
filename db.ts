import mysql from "mysql2/promise";

export const connection = await mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "gu280209",
  database: "devbrain",
});

console.log("🔥 MySQL conectado");
