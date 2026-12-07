# AutoService Tracker

AutoService Tracker is a full-stack web app that helps drivers keep their vehicle information in one place. It's built for everyday drivers, first-time car owners and car enthusiasts who want to stop relying on paper receipts and memory.

## Project Status

This project is complete. Users can add, view, edit and delete vehicles, add, edit and delete service records, and run the scheduled maintenance check on My Garage. The Explore page decodes a VIN, finds safety recalls and can save a decoded vehicle to My Garage. Clicking a vehicle's nickname on My Garage opens its Vehicle Details page.         

## Features

- Save vehicles to a personal garage
- Track current mileage and mileage at the last oil change
- Keep service records for maintenance, repairs and modifications
- Look up vehicle details and safety recalls with the NHTSA APIs
- Run a scheduled maintenance check that adds mileage on a timer and warns you when an oil change is due

## Scheduled Maintenance Check

The maintenance check simulates how embedded systems in cars run tasks on a schedule. On My Garage, **Start Driving** starts a JavaScript timer that "ticks" once per second. Each tick adds 100 miles to every vehicle, saves the new mileage to the database and checks whether an oil change is due (every 5,000 miles). **Stop** pauses the timer.

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `HomePage.html` | Welcome page with links to every page |
| Explore | `ExplorePage.html` | Decodes a VIN, finds safety recalls and saves a decoded vehicle to My Garage |
| My Garage | `MyGaragePage.html` | Lists vehicles with oil change status, has View, Edit and Delete buttons, shows and edits service records, and runs the maintenance check |
| Vehicle Details | `VehicleDetailsPage.html` | Shows one vehicle's info, oil change status and service records |
| Add Vehicle | `AddVehiclePage.html` | Adds a new vehicle and adds service records to a vehicle by nickname |

## Tech Stack

- **Frontend:** HTML, Tailwind CSS and vanilla JavaScript
- **Backend:** Node.js and Express
- **Database:** PostgreSQL in Docker

## External APIs

This project uses two free NHTSA APIs. Neither needs an API key.

- [vPIC API](https://vpic.nhtsa.dot.gov/api/) decodes a VIN into make, model, year and engine.
- [NHTSA Recalls API](https://www.nhtsa.gov/nhtsa-datasets-and-apis) finds safety recalls for a given make, model and year.

## API Routes

| Method | Route | What it does |
|---|---|---|
| GET | `/api/vehicles` | List all vehicles |
| GET | `/api/vehicles/:id` | Get one vehicle |
| POST | `/api/vehicles` | Add a vehicle |
| PUT | `/api/vehicles/:id` | Update a vehicle |
| DELETE | `/api/vehicles/:id` | Delete a vehicle |
| GET | `/api/vehicles/:id/service-records` | List a vehicle's service records |
| POST | `/api/vehicles/:id/service-records` | Add a service record |
| PUT | `/api/service-records/:id` | Update a service record |
| DELETE | `/api/service-records/:id` | Delete a service record |

## How to Run It

You will need Git, Node.js, Docker Desktop and an internet connection.

1. Download the project and install its packages:

   ```bash
   git clone https://github.com/ruedaniels/autoservice-tracker.git
   cd autoservice-tracker
   npm install
   ```

2. Create a file named `.env` in the project folder with a password of your choice:

   ```
   POSTGRES_PASSWORD=your-password-here
   ```

   The `.env` file is not uploaded to GitHub, so each person makes their own.

3. Open Docker Desktop, then start PostgreSQL (use the same password as your `.env` file):

   ```bash
   docker run --name autoservice-db -e POSTGRES_PASSWORD=your-password-here -p 5432:5432 -d postgres:15
   ```

4. Create the tables and sample vehicles:

   ```bash
   docker exec -i autoservice-db psql -U postgres < schema.sql
   ```

5. Start the server:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:4000/HomePage.html` in your browser.

## Authors

- Rue Daniels
- Dexter Jones

Gannon University, Fall 2026