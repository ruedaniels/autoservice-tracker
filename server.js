"use strict";

const express = require("express");
const app = express();
const PORT = 4000;

app.use(express.json());

let vehicles = [
    { id: 1, nickname: "Strawberry Turbo", make: "Honda", model: "Civic", year: 2018, vin: "", currentMileage: 64800, lastOilChangeMileage: 60500 },
    { id: 2, nickname: "Gumdrop GT", make: "Hyundai", model: "Elantra GT", year: 2015, vin: "", currentMileage: 96400, lastOilChangeMileage: 91200 },
    { id: 3, nickname: "Candy Kart", make: "Subaru", model: "Crosstrek", year: 2020, vin: "", currentMileage: 41300, lastOilChangeMileage: 37800 },
];

let nextID = 4;

app.get("/api/vehicles", (req, res) => {
    res.json(vehicles);
});

app.get("/api/vehicles/:id", (req, res) => {
    const id = Number(req.params.id);
    const vehicle = vehicles.find((item) => item.id === id);

    if (!vehicle) {
        return res.status(404).json({ message: "Vehicle Not Found" });
    }

    res.json(vehicle);
});

app.post("/api/vehicles", (req, res) => {
    const nickname = req.body.nickname;
    const make = req.body.make;
    const model = req.body.model;
    const year = req.body.year;
    const vin = req.body.vin;
    const currentMileage = req.body.currentMileage;
    const lastOilChangeMileage = req.body.lastOilChangeMileage;

    if (!nickname || !make || !model) {
        return res.status(400).json({ message: "Nickname, make and model are required" });
    }

    if (year < 1000 || year > 9999) {
        return res.status(400).json({ message: "Year must be four digits" });
    }

    if (currentMileage < 0 || lastOilChangeMileage < 0) {
        return res.status(400).json({ message: "Mileage cannot be negative" });
    }

    const vehicle = {
        id: nextID++,
        nickname: nickname,
        make: make,
        model: model,
        year: year,
        vin: vin || "",
        currentMileage: currentMileage,
        lastOilChangeMileage: lastOilChangeMileage
    };

    vehicles.push(vehicle);

    res.status(201).json(vehicle);
});

app.delete("/api/vehicles/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = vehicles.findIndex((item) => item.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Vehicle Not Found" });
    }

    const deleted = vehicles.splice(index, 1);
    res.json(deleted[0]);
});

app.put("/api/vehicles/:id", (req, res) => {
    const id = Number(req.params.id);
    const vehicle = vehicles.find((item) => item.id === id);

    if (!vehicle) {
        return res.status(404).json({ message: "Vehicle Not Found" });
    }

    const nickname = req.body.nickname;
    const make = req.body.make;
    const model = req.body.model;
    const year = req.body.year;
    const vin = req.body.vin;
    const currentMileage = req.body.currentMileage;
    const lastOilChangeMileage = req.body.lastOilChangeMileage;

    if (!nickname || !make || !model) {
        return res.status(400).json({ message: "Nickname, make and model are required" });
    }

    if (year < 1000 || year > 9999) {
        return res.status(400).json({ message: "Year must be four digits" });
    }

    if (currentMileage < 0 || lastOilChangeMileage < 0) {
        return res.status(400).json({ message: "Mileage cannot be negative" });
    }

    vehicle.nickname = nickname;
    vehicle.make = make;
    vehicle.model = model;
    vehicle.year = year;
    vehicle.vin = vin || "";
    vehicle.currentMileage = currentMileage;
    vehicle.lastOilChangeMileage = lastOilChangeMileage;

    res.json(vehicle);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});