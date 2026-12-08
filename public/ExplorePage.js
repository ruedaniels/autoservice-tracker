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
const vinErrorMessage = document.querySelector("#vinErrorMessage")

// action listner for the decode vin
decodeVinButton.addEventListener("click", (event) => {
    event.preventDefault();

    const vin = vinInput.value.trim();

    if (vin.length !== 17) {
        vinErrorMessage.classList.remove("hidden")
        return;
    }

    fetchVehicle(vin);
    vinErrorMessage.classList.add("hidden")
    
});

//action listener for make modle and year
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
const recalStatusMessage = document.getElementById("recalStatusMessage");
const recalMessageText = document.getElementById("recalMessageText"); 
const container = document.querySelector("#recalls-container");
//api fetch for vehicle recal. takes in make model year
// uses nhtsa.gv 
function fetchVehicleByMakeModelYear(make, model, year) {
    container.innerHTML = "";
    recallCountDisplay.textContent = "0"
    recallIdDisplay.textContent = ""
    fetch(
        `https://api.nhtsa.gov/recalls/recallsByVehicle?make=${make}&model=${model}&modelYear=${year}`
    )
    .then(async response => {
        if(response.status === 400){
             throw new Error("Invalid");
        }
        if (!response.ok) {
            throw new Error("API Error");
        }
        return response.json();
    })
    .then(data => {

        recalStatusMessage.classList.remove("hidden");

        // No recalls found
        if (!data.results || data.results.length === 0) {
            recalMessageText.classList.remove("text-red-500");
            recalMessageText.classList.add("text-green-500");
            recalMessageText.textContent ="No active recalls were found for this vehicle.";
            return;
        }

        // Recalls found
        recalMessageText.classList.add("hidden");
        recalStatusMessage.classList.add("hidden");

        const recalls = data.results;
        console.log(recalls);
        displayRecallInfo(recalls);
        
    })
    .catch(error => {
        recalStatusMessage.classList.remove("hidden");
        recalMessageText.classList.remove("text-green-500");
        recalMessageText.classList.add("text-red-500");
        recalMessageText.classList.remove("hidden");
        if(error.message === "Invalid"){
        recalMessageText.textContent ="Invalid make, model, or year. Please check the vehicle information and try again.";
        }
        else{
            recalMessageText.textContent ="Unable to connect to the recall service. Please try again later.";
        }
    });
}

// fetch vehicle vin for the decode vin feature
function fetchVehicle(vin) {

    fetch(`htttps://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`)
    .then(response => {
        if (!response.ok) {
            throw new Error("API Error");
        }

        return response.json();
    })
    .then(data => {

        if (!data.Results || data.Results.length === 0) {
            alert("Vehicle not found.");
            return;
        }

        const vehicle = data.Results[0];

        if (
        !vehicle.Make ||
        !vehicle.Model ||
        !vehicle.ModelYear
        ) {
        throw new Error("Vehicle Not Found");
        }

        console.log(vehicle);

        displayVehicleInfo(vehicle);
        populateSearchFromVin(vehicle);
    })
    .catch(error => {
        console.error("Error fetching VIN:", error);
        if(error.message === "Vehicle Not Found"){
             vinErrorMessage.classList.remove("hidden")
             vinErrorMessage.textContent = "No Vehicle Information with that vin"
             clearVehicleInfo()
        }else{
             vinErrorMessage.classList.remove("hidden")
             vinErrorMessage.textContent = "Unable to connect to the vehicle lookup. Please try again later." 
             clearVehicleInfo()
        }
    });
}


// tells the api waht data fileds to pull in
function displayVehicleInfo(vehicle) {
    makeDisplay.textContent = vehicle.Make || "-";
    modelDisplay.textContent = vehicle.Model || "-";
    yearDisplay.textContent = vehicle.ModelYear || "-";
    engineDisplay.textContent = vehicle.EngineConfiguration + " " + vehicle.EngineCylinders + " Cylinder" || "-";
}


// auto popultes the recall search from vin number 
function populateSearchFromVin(vehicle){
    makeinput.classList.add("text-gray-500", "bg-gray-100");
    modelinput.classList.add("text-gray-500", "bg-gray-100");
    yearinput.classList.add("text-gray-500", "bg-gray-100");
    makeinput.value = vehicle.Make;
    modelinput.value = vehicle.Model;
    yearinput.value = vehicle.ModelYear;

}

function displayRecallInfo(recalls) {

    container.innerHTML = "";
    recallIdDisplay.innerHTML = "";

    if (!recalls || recalls.length === 0) {
        recallsMessage.classList.remove("default-hidden");
        recallsMessage.textContent = "No recalls found for this vehicle.";
        recallCountDisplay.textContent = "0";
        return;
    }

    recallCountDisplay.textContent = recalls.length;

    // Build Recall ID list
    recalls.forEach(recall => {

        const recallLink = document.createElement("a");

        recallLink.href = "#";
        recallLink.textContent = recall.NHTSACampaignNumber;
        recallLink.className =
            "block text-gray-600 hover:text-blue-800 hover:underline mb-2 cursor-pointer";

        recallLink.addEventListener("click", (event) => {
            event.preventDefault();

            const selectedCard = document.getElementById(
                `recall-${recall.NHTSACampaignNumber}`
            );

            if (selectedCard) {
                container.prepend(selectedCard);
            }
        });

        recallIdDisplay.appendChild(recallLink);
    });

    // Build Recall Detail Cards
    recalls.forEach(recall => {

        console.log(recall.NHTSACampaignNumber);
        console.log(recall.Component);
        console.log(recall.Summary);
        console.log(recall.Remedy);

        const recallCard = document.createElement("div");

        recallCard.id = `recall-${recall.NHTSACampaignNumber}`;

        recallCard.className =
            "border border-gray-300 rounded-lg bg-white shadow-sm p-4 mb-4";

        recallCard.innerHTML = `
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
        `;

        container.appendChild(recallCard);
    });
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

function clearVehicleInfo() {
    makeDisplay.textContent = "";
    modelDisplay.textContent = "";
    yearDisplay.textContent = "";
    engineDisplay.textContent = "";

    makeinput.value = "";
    modelinput.value = "";
    yearinput.value = "";
}