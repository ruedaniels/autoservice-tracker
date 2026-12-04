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

function viewVehicle(vehicle) {

    console.log(`View vehicle with ID: ${vehicle.id}`);
    console.log(vehicle);

    vehicleDetailsContainer.classList.remove("hidden");
    vehicleNickName.textContent = vehicle.nickname;
    vehicleVin.textContent = vehicle.vin || "N/A";
    vehicleMake.textContent = vehicle.make;
    vehicleModel.textContent = vehicle.model;
    vehicleYear.textContent = vehicle.year;
    vehicleMileage.textContent = vehicle.current_mileage;
    lastOilChangeMileage.textContent = vehicle.last_oil_change_mileage;
    engineType.textContent = vehicle.engine;
}
