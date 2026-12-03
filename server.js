"use strict";

const express = require("express");
const app = express();
const pool = require("./db");
const PORT = 4000;

app.use(express.json());

app.get("/api/vehicles", async (req, res) => {
    const result = await pool.query("SELECT * FROM vehicles ORDER BY id");
    res.json(result.rows);
});

app.get("/api/vehicles/:id", async (req, res) => {
    const id = Number(req.params.id);
    const result = await pool.query("SELECT * FROM vehicles WHERE id = $1", [id]);

    if (result.rows.length === 0) {
        return res.status(404).json({ message: "Vehicle Not Found" });
    }

    res.json(result.rows[0]);
});

app.post("/api/vehicles", async (req, res) => {
    const nickname = req.body.nickname;
    const make = req.body.make;
    const model = req.body.model;
    const year = req.body.year;
    const vin = req.body.vin;
    const engine = req.body.engine;
    const currentMileage = req.body.current_mileage;
    const lastOilChangeMileage = req.body.last_oil_change_mileage;

    if (!make || !model) {
        return res.status(400).json({ message: "Make and model are required" });
    }

    if (!year || year < 1000 || year > 9999) {
        return res.status(400).json({ message: "Year must be four digits" });
    }

    if (currentMileage === undefined || lastOilChangeMileage === undefined) {
        return res.status(400).json({ message: "Mileage is required" });
    }

    if (currentMileage < 0 || lastOilChangeMileage < 0) {
        return res.status(400).json({ message: "Mileage cannot be negative" });
    }

    const result = await pool.query(
        "INSERT INTO vehicles (nickname, make, model, year, vin, engine, current_mileage, last_oil_change_mileage) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *",
        [nickname, make, model, year, vin, engine, currentMileage, lastOilChangeMileage]
    );

    res.status(201).json(result.rows[0]);
});

app.put("/api/vehicles/:id", async (req, res) => {
    const id = Number(req.params.id);
    const nickname = req.body.nickname;
    const make = req.body.make;
    const model = req.body.model;
    const year = req.body.year;
    const vin = req.body.vin;
    const engine = req.body.engine;
    const currentMileage = req.body.current_mileage;
    const lastOilChangeMileage = req.body.last_oil_change_mileage;

    if (!make || !model) {
        return res.status(400).json({ message: "Make and model are required" });
    }

    if (!year || year < 1000 || year > 9999) {
        return res.status(400).json({ message: "Year must be four digits" });
    }

    if (currentMileage === undefined || lastOilChangeMileage === undefined) {
        return res.status(400).json({ message: "Mileage is required" });
    }

    if (currentMileage < 0 || lastOilChangeMileage < 0) {
        return res.status(400).json({ message: "Mileage cannot be negative" });
    }

    const result = await pool.query(
        "UPDATE vehicles SET nickname = $1, make = $2, model = $3, year = $4, vin = $5, engine = $6, current_mileage = $7, last_oil_change_mileage = $8 WHERE id = $9 RETURNING *",
        [nickname, make, model, year, vin, engine, currentMileage, lastOilChangeMileage, id]
    );

    if (result.rows.length === 0) {
        return res.status(404).json({ message: "Vehicle Not Found" });
    }

    res.json(result.rows[0]);
});

app.delete("/api/vehicles/:id", async (req, res) => {
    const id = Number(req.params.id);
    const result = await pool.query("DELETE FROM vehicles WHERE id = $1 RETURNING *", [id]);

    if (result.rows.length === 0) {
        return res.status(404).json({ message: "Vehicle Not Found" });
    }

    res.json(result.rows[0]);
});

// If something goes wrong with the database, send a simple message
app.use((err, req, res, next) => {
    console.log(err.message);
    res.status(500).json({ message: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});