const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "leafcode",
  password: "6309744577",
  port: 5432,
});

module.exports = pool;
