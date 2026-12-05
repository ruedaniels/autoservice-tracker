"use strict";

function fetchMyGarageVehicles() {
    fetch("/api/vehicles")
    .then(response => response.json())
    .then(data => {
        console.log("Fetched vehicles from http://localhost:4000/api/vehicles:");
        console.log(data);
        displayVehicles(data);
    })
    .catch(error => console.error(error));
}

function fetchMyServiceRecords(vehicleId) {
    fetch(`/api/service-records/${vehicleId}`)
    .then(response => response.json())
    .then(data => {
        console.log(`Fetched service records for vehicle ID ${vehicleId}:`);
        console.log(data);
        displayServiceRecords(data);
    })
    .catch(error => console.error(error));
}

fetchMyGarageVehicles();


function displayVehicles(vehicles) {
    const container = document.querySelector("#vehicles-container");

    container.innerHTML = "";
    

    vehicles.forEach(vehicle => {
        
        const milesSinceOilChange = vehicle.current_mileage - vehicle.last_oil_change_mileage;
        let status = "OK";
        if (milesSinceOilChange >= 5000) {
            status = "Oil change due";
        }

        container.innerHTML += `
            <div
                class="grid grid-cols-[1.2fr_2fr_1fr_1fr_1fr_1.5fr]
                items-center border-b border-gray-300"
            >
                <div class="p-3">${vehicle.nickname}</div>

                <div class="p-3">
                    ${vehicle.year} ${vehicle.make} ${vehicle.model}
                </div>

                <div class="p-3">
                    ${vehicle.current_mileage.toLocaleString()}
                </div>

                <div class="p-3">
                    ${vehicle.last_oil_change_mileage.toLocaleString()}
                </div>

            <!-- THIS IS FOR THE STATUS -->
                <div class="p-3">
                    <span class="px-2 py-1 bg-yellow-100 rounded">
                        ${status}
                    </span>
                </div>

                <div class="p-3 flex gap-2">
                   <div class="p-3">
                        <div class="flex gap-2">

                            <button class="px-3 py-1 border border-gray-400 rounded hover:bg-gray-100" id="view-Button${vehicle.id}">
                                View
                            </button>

                            <button
                                class="px-3 py-1 border border-gray-400 rounded hover:bg-gray-100" id="edit-Button${vehicle.id}">
                                Edit
                            </button>

                            <button
                                class="px-3 py-1 border border-gray-400 rounded hover:bg-red-100" id="delete-Button${vehicle.id}">
                                Delete
                            </button>

                        </div> 
                    </div>
                </div>
            </div>
        `;
    });

    vehicles.forEach(vehicle => {
        const viewButton = document.querySelector(`#view-Button${vehicle.id}`);
        const editButton = document.querySelector(`#edit-Button${vehicle.id}`);
        const deleteButton = document.querySelector(`#delete-Button${vehicle.id}`);

        viewButton.addEventListener("click", () => {
            viewVehicle(vehicle);
            
        });

        editButton.addEventListener("click", () => {
            editVehicle(vehicle);
        });

        deleteButton.addEventListener("click", () => {
            deleteVehicle(vehicle.id);
        });     
    });
    
}


const XoutButton = document.querySelector("#Xout");
const vehicleDetailsContainer = document.querySelector("#vehicleDetailsContainer");

XoutButton.addEventListener("click", () => {
    vehicleDetailsContainer.classList.add("hidden");
});


const vehicleNickName = document.querySelector("#vehicleNickName");
const vehicleVin = document.querySelector("#vehicleVin");
const vehicleMake = document.querySelector("#vehicleMake");
const vehicleModel = document.querySelector("#vehicleModel");
const vehicleYear = document.querySelector("#vehicleYear");
const vehicleMileage = document.querySelector("#vehicleMileage");
const lastOilChangeMileage = document.querySelector("#last_oil_change_mileage");
const engineType = document.querySelector("#engineType");

const serviceRecord = document.querySelector("#serviceRecordContainer");


function viewVehicle(vehicle) {

    console.log(`View vehicle with ID: ${vehicle.id}`);
    console.log(vehicle);

    vehicleDetailsContainer.classList.remove("hidden");
    vehicleNickName.textContent = vehicle.nickname || "-";
    vehicleVin.textContent = vehicle.vin || "-";
    vehicleMake.textContent = vehicle.make || "-";
    vehicleModel.textContent = vehicle.model|| "-";
    vehicleYear.textContent = vehicle.year|| "-";
    vehicleMileage.textContent = vehicle.current_mileage || "-";
    lastOilChangeMileage.textContent = vehicle.last_oil_change_mileage || "-";
    engineType.textContent = vehicle.engine || "-";

    fetchMyServiceRecords(vehicle.id)
}

function displayServiceRecords(records) {
    serviceRecord.innerHTML = "";
    console.log(records);

    if (!records || records.length === 0) {
            serviceRecord.innerHTML = `
                <div class="p-4 text-center text-gray-500">
                    No Service Records
                </div>
            `;
        return;
    }

    records.forEach(record => {
        const serviceDate = new Date(record.service_date).toLocaleDateString();
        serviceRecord.innerHTML += `
            <div class="grid grid-cols-[1.5fr_4fr_1.5fr_1fr_1fr] px-4 py-3 border-b items-center">
                <div class="px-2">${record.type}</div>
                <div class="px-2">${record.description}</div>
                <div class="px-2 text-center">${serviceDate}</div>
                <div class="px-2 text-center">${record.mileage.toLocaleString()}</div>
                <div class="px-2 text-right">$${Number(record.cost).toFixed(2)}</div>
            </div>
        `;
    });
}

// Edit popup
const editVehicleContainer = document.querySelector("#editVehicleContainer");
const editCloseButton = document.querySelector("#edit-close");
const editForm = document.querySelector("#edit-form");
const editMessage = document.querySelector("#edit-message");

const editNickname = document.querySelector("#edit-nickname");
const editMake = document.querySelector("#edit-make");
const editModel = document.querySelector("#edit-model");
const editYear = document.querySelector("#edit-year");
const editVin = document.querySelector("#edit-vin");
const editCurrentMileage = document.querySelector("#edit-current-mileage");
const editOilChangeMileage = document.querySelector("#edit-oil-change-mileage");

// The car being edited right now
let editingVehicle = null;

// Open the popup and fill the inputs with the car's info
function editVehicle(vehicle) {
    editingVehicle = vehicle;

    editNickname.value = vehicle.nickname;
    editMake.value = vehicle.make;
    editModel.value = vehicle.model;
    editYear.value = vehicle.year;
    editVin.value = vehicle.vin;
    editCurrentMileage.value = vehicle.current_mileage;
    editOilChangeMileage.value = vehicle.last_oil_change_mileage;

    editMessage.textContent = "";
    editVehicleContainer.classList.remove("hidden");
}

editCloseButton.addEventListener("click", () => {
    editVehicleContainer.classList.add("hidden");
});

// Save the changes to the database
editForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const updatedVehicle = {
        nickname: editNickname.value,
        make: editMake.value,
        model: editModel.value,
        year: Number(editYear.value),
        vin: editVin.value,
        engine: editingVehicle.engine,
        current_mileage: Number(editCurrentMileage.value),
        last_oil_change_mileage: Number(editOilChangeMileage.value),
    };

    try {
        const response = await fetch(`/api/vehicles/${editingVehicle.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedVehicle),
        });

        const data = await response.json();

        if (!response.ok) {
            editMessage.textContent = data.message;
            return;
        }

        editVehicleContainer.classList.add("hidden");
        loadVehicles();
    } catch (error) {
        editMessage.textContent = "Could not save changes. Please try again.";
    }
});
