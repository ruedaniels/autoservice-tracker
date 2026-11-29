# AutoService Tracker

AutoService Tracker is a full-stack web app that helps drivers keep their vehicle information in one place. It's built for everyday drivers, first-time car owners and car enthusiasts who want to stop relying on paper receipts and memory.

## Features

- Save vehicles to a personal garage
- Track current mileage and mileage at the last oil change
- Keep service records for maintenance, repairs and modifications
- Look up safety recalls for a vehicle
- Run a simulated scheduled maintenance check that warns you when maintenance is due

## Tech Stack

- **Frontend:** HTML, Tailwind CSS, vanilla JavaScript
- **Backend:** Node.js, Express
- **Database:** TBD (to be confirmed with the course instructor)

## External APIs

This project uses two free NHTSA APIs. Neither needs an API key.

- [vPIC API](https://vpic.nhtsa.dot.gov/api/) decodes a VIN into make, model, year and engine.
- [NHTSA Recalls API](https://www.nhtsa.gov/nhtsa-datasets-and-apis) finds safety recalls for a given make, model and year.

## How to Run

```bash
git clone [https://github.com/ruedaniels/autoservice-tracker.git](https://github.com/ruedaniels/autoservice-tracker.git)
cd autoservice-tracker
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser. The port may change once the server is set up.

## Authors

- Rue Daniels
- Dexter Jones

Gannon University, Fall 2026
