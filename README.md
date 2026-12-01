# AutoService Tracker

AutoService Tracker is a full-stack web app that helps drivers keep their vehicle information in one place. It's built for everyday drivers, first-time car owners and car enthusiasts who want to stop relying on paper receipts and memory.

## Project Status

This project is in progress. The first versions of the Home, Explore, My Garage and Add Vehicle page layouts are built. The Vehicle Details page, vehicle search, saving vehicles and service records, the scheduled maintenance check, the backend and the database still need to be built.

## Planned Features

- Save vehicles to a personal garage
- Track current mileage and mileage at the last oil change
- Keep service records for maintenance, repairs and modifications
- Look up safety recalls for a vehicle
- Run a simulated scheduled maintenance check that warns you when maintenance is due

## Pages

| Page | File | Status |
|---|---|---|
| Home | `HomePage.html` | Layout started |
| Explore | `ExplorePage.html` | Layout started |
| My Garage | `MyGaragePage.html` | Layout started, with example data |
| Add/Edit Vehicle | `AddVehiclePage.html` | Add Vehicle layout started |
| Vehicle Details | Not created yet | Planned |

## Tech Stack

- **Frontend:** HTML and Tailwind CSS, with vanilla JavaScript planned
- **Backend (planned):** Node.js and Express
- **Database (planned):** PostgreSQL in Docker

## External APIs

This project will use two free NHTSA APIs. Neither needs an API key.

- [vPIC API](https://vpic.nhtsa.dot.gov/api/) decodes a VIN into make, model, year and engine.
- [NHTSA Recalls API](https://www.nhtsa.gov/nhtsa-datasets-and-apis) finds safety recalls for a given make, model and year.

## How to View the Pages

You'll need Git, Visual Studio Code, the Live Server extension and an internet connection. Tailwind CSS loads from the internet.

1. Open a terminal and download the project:

   ```bash
   git clone https://github.com/ruedaniels/autoservice-tracker.git
   ```

2. Open the `autoservice-tracker` folder in Visual Studio Code.
3. Open `HomePage.html`.
4. Click **Go Live** in the bottom-right corner.
5. Use the links at the top to visit the other pages.

If the page doesn't open, go to `http://127.0.0.1:5500/HomePage.html`. If Live Server shows a different port number, use that instead of `5500`.

These steps will change when the Express backend and database are added.

## Authors

- Rue Daniels
- Dexter Jones

Gannon University, Fall 2026