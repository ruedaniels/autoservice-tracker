"use strict";

const { Pool } = require("pg");

// Read the password from the .env file
process.loadEnvFile();

const pool = new Pool({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: process.env.POSTGRES_PASSWORD,
    database: "postgres"
});

module.exports = pool;