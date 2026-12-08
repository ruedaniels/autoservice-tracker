"use strict";

const express = require("express");
const app = express();
const pool = require("./db");
const PORT = 4000;

// Read JSON from forms into req.body
app.use(express.json());

// Serve the pages in the public folder
app.use(express.static("public"));

// READ: all vehicles
app.get("/api/vehicles", async (req, res) => {
    const result = await pool.query("SELECT * FROM vehicles ORDER BY id");
    res.json(result.rows);
});

// READ: one vehicle, 404 if missing
app.get("/api/vehicles/:id", async (req, res) => {
    const id = Number(req.params.id);
    const result = await pool.query("SELECT * FROM vehicles WHERE id = $1", [id]);

    if (result.rows.length === 0) {
        return res.status(404).json({ message: "Vehicle Not Found" });
    }

    res.json(result.rows[0]);
});

// CREATE: validate, then insert ($1 stops SQL injection)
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

// UPDATE: same checks, then update by id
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

// DELETE: remove a vehicle (its records go too)
app.delete("/api/vehicles/:id", async (req, res) => {
    const id = Number(req.params.id);
    const result = await pool.query("DELETE FROM vehicles WHERE id = $1 RETURNING *", [id]);

    if (result.rows.length === 0) {
        return res.status(404).json({ message: "Vehicle Not Found" });
    }

    res.json(result.rows[0]);
});


// READ: one vehicle's service records
app.get("/api/vehicles/:id/service-records", async (req, res) => {
    const vehicleId = Number(req.params.id);
    const result = await pool.query(
        "SELECT * FROM service_records WHERE vehicle_id = $1 ORDER BY service_date",
        [vehicleId]
    );
    res.json(result.rows);
});

// CREATE: service record, vehicle must exist
app.post("/api/vehicles/:id/service-records", async (req, res) => {
    const vehicleId = Number(req.params.id);
    const type = req.body.type;
    const description = req.body.description;
    const serviceDate = req.body.service_date;
    const mileage = req.body.mileage;
    const cost = req.body.cost;

    if (type !== "Maintenance" && type !== "Repair" && type !== "Modification") {
        return res.status(400).json({ message: "Type must be maintenance, repair or modification" });
    }

    if (!description || !serviceDate) {
        return res.status(400).json({ message: "Description and date are required" });
    }

    if (mileage === undefined || cost === undefined) {
        return res.status(400).json({ message: "Mileage and cost are required" });
    }

    if (mileage < 0 || cost < 0) {
        return res.status(400).json({ message: "Mileage and cost cannot be negative" });
    }

    const vehicle = await pool.query("SELECT * FROM vehicles WHERE id = $1", [vehicleId]);

    if (vehicle.rows.length === 0) {
        return res.status(404).json({ message: "Vehicle Not Found" });
    }

    const result = await pool.query(
        "INSERT INTO service_records (vehicle_id, type, description, service_date, mileage, cost) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
        [vehicleId, type, description, serviceDate, mileage, cost]
    );

    res.status(201).json(result.rows[0]);
});


// UPDATE: one service record
app.put("/api/service-records/:id", async (req, res) => {
    const id = Number(req.params.id);
    const type = req.body.type;
    const description = req.body.description;
    const serviceDate = req.body.service_date;
    const mileage = req.body.mileage;
    const cost = req.body.cost;

    if (type !== "Maintenance" && type !== "Repair" && type !== "Modification") {
        return res.status(400).json({ message: "Type must be maintenance, repair or modification" });
    }

    if (!description || !serviceDate) {
        return res.status(400).json({ message: "Description and date are required" });
    }

    if (mileage === undefined || cost === undefined) {
        return res.status(400).json({ message: "Mileage and cost are required" });
    }

    if (mileage < 0 || cost < 0) {
        return res.status(400).json({ message: "Mileage and cost cannot be negative" });
    }

    const result = await pool.query(
        "UPDATE service_records SET type = $1, description = $2, service_date = $3, mileage = $4, cost = $5 WHERE id = $6 RETURNING *",
        [type, description, serviceDate, mileage, cost, id]
    );

    if (result.rows.length === 0) {
        return res.status(404).json({ message: "Service Record Not Found" });
    }

    res.json(result.rows[0]);
});

// DELETE: one service record
app.delete("/api/service-records/:id", async (req, res) => {
    const id = Number(req.params.id);
    const result = await pool.query("DELETE FROM service_records WHERE id = $1 RETURNING *", [id]);

    if (result.rows.length === 0) {
        return res.status(404).json({ message: "Service Record Not Found" });
    }

    res.json(result.rows[0]);
});

// If something goes wrong with the database, send an error message
app.use((err, req, res, next) => {
    console.log(err.message);
    res.status(500).json({ message: "Something went wrong" });
});

// Home page is the default
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/HomePage.html");
});

app.get("/api/service-records/:id", async (req, res) => {
    const id = Number(req.params.id);
    const result = await pool.query(
        "SELECT * FROM service_records WHERE vehicle_id = $1",
        [id]
    );
    res.json(result.rows);
});

// Start the server on port 4000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});