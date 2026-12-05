"use strict";

// VIN 1HGCM82633A004352

const vinInput = document.querySelector("#vin-input");
const decodeVinButton = document.querySelector("#decode-vin-button");

const makeDisplay = document.querySelector("#make");
const modelDisplay = document.querySelector("#model");
const yearDisplay = document.querySelector("#year");
const engineDisplay = document.querySelector("#engine");

const makeinput = document.querySelector("#make-input");
const modelinput = document.querySelector("#model-input");
const yearinput = document.querySelector("#year-input");

const searchByMakeModelYearButton = document.querySelector("#search-by-make-model-year-button");
const recallsMessage = document.querySelector("#recalls-message");
const recallCountDisplay = document.querySelector("#recall-count");
const recallIdDisplay = document.querySelector("#recall-id");

decodeVinButton.addEventListener("click", (event) => {
    event.preventDefault();

    const vin = vinInput.value.trim();

    if (vin.length !== 17) {
        alert("Please enter a valid 17-character VIN.");
        return;
    }

    fetchVehicle(vin);
});

searchByMakeModelYearButton.addEventListener("click", (event) => {
    event.preventDefault();

    const make = makeinput.value.trim();
    const model = modelinput.value.trim();
    const year = yearinput.value.trim();

    if (!make || !model || !year) {
        alert("Please fill in all fields.");
        return;
    }

    fetchVehicleByMakeModelYear(make, model, year);
});

function fetchVehicleByMakeModelYear(make, model, year) {
    fetch(
    `https://api.nhtsa.gov/recalls/recallsByVehicle?make=${make}&model=${model}&modelYear=${year}`
)
    .then(response => response.json())
    .then(data => {
        // if (!data.results || data.results.length === 0) {
        //     recallsMessage.classList.remove("default-hidden");
        //     recallsMessage.textContent = "No recalls found for this vehicle.";
        //     return;
        // }
       
        const recall = data.results;
        console.log(recall);

        displayRecallInfo(recall);
    })
    .catch(error => console.error(error));
}


function fetchVehicle(vin) {

    fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`)
        .then(response => response.json())
        .then(data => {

            if (!data.Results || data.Results.length === 0) {
                alert("Vehicle not found.");
                return;
            }

            const vehicle = data.Results[0];

            console.log(vehicle);

            displayVehicleInfo(vehicle);
        })
        .catch(error => {
            console.error("Error fetching VIN:", error);
        });
}

function displayVehicleInfo(vehicle) {

    makeDisplay.textContent = vehicle.Make || "-";
    modelDisplay.textContent = vehicle.Model || "-";
    yearDisplay.textContent = vehicle.ModelYear || "-";
    engineDisplay.textContent = vehicle.EngineModel || "-";

}

function displayRecallInfo(recalls) {

    const container = document.querySelector("#recalls-container");

    container.innerHTML = "";

    if (!recalls || recalls.length === 0) {
        recallsMessage.classList.remove("default-hidden");
        recallsMessage.textContent = "No recalls found for this vehicle.";
        return;
    }

      


   
    recalls.forEach(recall => {
    console.log(recall.NHTSACampaignNumber);
    console.log(recall.Component);
    console.log(recall.Summary);
    console.log(recall.Remedy);

    recallCountDisplay.textContent = recalls.length;

     recallIdDisplay.innerHTML = "";

    recalls.forEach(recall => {
        const card = document.createElement("div");
        card.className = "recall-card";

        card.innerHTML = `
            <h3>${recall.NHTSACampaignNumber}</h3>
        `;

        recallIdDisplay.appendChild(card);
    });

        container.innerHTML += `
            <div class="border border-gray-300 rounded-lg bg-white shadow-sm p-4">

                <h4 class="text-xl font-bold mb-3">
                    Recall ${recall.NHTSACampaignNumber}
                </h4>

                <div class="mb-3">
                    <strong>Component:</strong>
                    ${recall.Component}
                </div>

                <div class="mb-3">
                    <strong>Summary:</strong>
                    <p class="mt-1 text-gray-700">
                        ${recall.Summary}
                    </p>
                </div>

                <div>
                    <strong>Remedy:</strong>
                    <p class="mt-1 text-gray-700">
                        ${recall.Remedy}
                    </p>
                </div>
            </div>
        `;
    });
    return;
}

// Save the decoded vehicle to My Garage
const saveButton = document.querySelector("#save-button");
const saveMessage = document.querySelector("#save-message");

saveButton.addEventListener("click", async () => {
    if (makeDisplay.textContent.trim() === "-") {
        saveMessage.textContent = "Decode a VIN first.";
        return;
    }

    const newVehicle = {
        nickname: "",
        make: makeDisplay.textContent.trim(),
        model: modelDisplay.textContent.trim(),
        year: Number(yearDisplay.textContent.trim()),
        vin: vinInput.value.trim(),
        engine: engineDisplay.textContent.trim(),
        current_mileage: 0,
        last_oil_change_mileage: 0,
    };

    try {
        const response = await fetch("/api/vehicles", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newVehicle),
        });

        const data = await response.json();

        if (!response.ok) {
            saveMessage.textContent = data.message;
            return;
        }

        saveMessage.textContent = "Saved to My Garage! Use Edit there to add the mileage.";
    } catch (error) {
        saveMessage.textContent = "Could not save the vehicle. Please try again.";
    }
});