const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");
require("dotenv").config();

const app = express();

// Set static folder
app.use("/static", express.static(path.join(__dirname, "static")));

// Set view engine to EJS
app.set("views", path.join(__dirname, "templates"));
app.set("view engine", "ejs");

app.get("/", async (req, res) => {
  try {
    // Connect to database
    const connection = await mysql.createConnection({
      host: process.env.DATABASE_HOST,
      user: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME || "company",
      port: process.env.DATABASE_PORT || 3306
    });

    const tableName = process.env.DATABASE_TABLE || "employees";
    const [rows] = await connection.execute(`SELECT * FROM \`${tableName}\``);
    await connection.end();

    res.render("index", {
      students: rows,
      hostname: process.env.HOSTNAME || "Unknown Host",
      version: process.env.APP_VERSION || "1.0.0"
    });

  } catch (err) {
    console.error("Database error:", err);
    res.status(500).send("<h3>Database Connection Error</h3><p>Please try again later.</p>");
  }
});

const PORT = process.env.FLASK_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

