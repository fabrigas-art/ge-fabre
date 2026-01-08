const mysql = require("mysql2");

const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

if (!DB_HOST || !DB_USER || !DB_NAME) {
  console.error("\nDatabase configuration missing. Please create a .env file with DB_HOST, DB_USER, DB_PASSWORD, DB_NAME (see .env.example).\n");
  // Export a stub that returns a helpful error when used so routes respond clearly
  module.exports = {
    query: function () {
      const args = Array.from(arguments);
      const cb = args[args.length - 1];
      const err = new Error("Database not configured. Set DB_HOST, DB_USER, DB_PASSWORD, DB_NAME in .env");
      if (typeof cb === 'function') return cb(err);
      // If no callback, return a rejected Promise for promise-style usage
      return Promise.reject(err);
    }
  };
} else {
  const db = mysql.createPool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME
  });

  module.exports = db;
}