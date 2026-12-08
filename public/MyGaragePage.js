"use strict";
// gets a lsit of vehicles back from the db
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
// fetches service record based on id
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

// displays the vehicle 
function displayVehicles(vehicles) {
    const container = document.querySelector("#vehicles-container");

    container.innerHTML = "";
    
// creates a for each for each vehical element
    vehicles.forEach(vehicle => {
        
        const milesSinceOilChange = vehicle.current_mileage - vehicle.last_oil_change_mileage;
        const statusColor = document.querySelector("#status")
        
        let status = "OK";
        let statusClass = "bg-green-200 rounded"
        if (milesSinceOilChange >= 5000) {
            status = "Oil change due";
            statusClass = "bg-red-200 rounded";
        }
// writes the html for the saved vehicles
        container.innerHTML += `
            <div
                class="grid grid-cols-[1.2fr_2fr_1fr_1fr_1fr_1.5fr]
                items-center border-b border-gray-300"
            >
                <div class="p-3 text-center">
                    <a href="VehicleDetailsPage.html?id=${vehicle.id}" class="underline">${vehicle.nickname}</a>
                </div>

                <div class="p-3 text-center ">
                    ${vehicle.year} ${vehicle.make} ${vehicle.model}
                </div>

                <div class="p-3 text-center">
                    ${vehicle.current_mileage.toLocaleString()}
                </div>

                <div class="p-3 text-center">
                    ${vehicle.last_oil_change_mileage.toLocaleString()}
                </div>

            <!-- THIS IS FOR THE STATUS -->
                <div class="p-3 flex justify-center">
                    <span class="px-2 py-1 rounded ${statusClass} " id="status ">
                        ${status}
                    </span>
                </div>

                <div class="p-3 flex gap-2  justify-center">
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
// button logic for each vehicle element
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

// logic for the view vehicle element
const XoutButton = document.querySelector("#Xout");
const vehicleDetailsContainer = document.querySelector("#vehicleDetailsContainer");

XoutButton.addEventListener("click", () => {
    vehicleDetailsContainer.classList.add("hidden");
    clearStatusMessage()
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

let currentVehicleId = null
// view vehicle element
function viewVehicle(vehicle) {
    currentVehicleId = vehicle.id;
    console.log(`View vehicle with ID: ${vehicle.id}`);
    console.log(vehicle);
// gets a list of vehicle details or sets it to a unkown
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
// creates the service records 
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


// pulls the service records
    records.forEach(record => {
        const serviceDate = new Date(record.service_date).toLocaleDateString();
        // creates the service record page for each service record
        serviceRecord.innerHTML += `
            <div class="grid grid-cols-[1.5fr_3fr_1.5fr_1fr_1fr_1fr] px-4 py-3 border-b items-center">
                <div class="px-2">${record.type}</div>
                <div class="px-2">${record.description}</div>
                <div class="px-2 text-left">${serviceDate}</div>
                <div class="px-2 text-left">${record.mileage.toLocaleString()}</div>
                <div class="px-2 text-left">$${Number(record.cost).toFixed(2)}</div>
            

                <div class="flex flex-col gap-2 items-center">

                    <button
                        class="px-3 py-1 border border-gray-400 rounded hover:bg-gray-100 flex items-center justify-center"
                        id="editService-Button${record.id}">

                        <img
                            src="/media/Minimal Black Pencil Edit Icon.png"
                            alt="Edit"
                            class="w-7 h-7 object-contain"
                        >

                    </button>
                    <button
                        class="px-3 py-1 border border-gray-400 rounded hover:bg-red-100 flex items-center justify-center"
                        id="deleteService-Button${record.id}">
                        <img src="/media/Delete.png" alt="Delete" class="w-7 h-7 object-contain"
                        >

                    </button>

                </div>
            </div>
        `;
    });
    // makes the buttons for each service record
    records.forEach(record => {
        const editButton = document.querySelector(`#editService-Button${record.id}`);
        const deleteButton = document.querySelector(`#deleteService-Button${record.id}`)
        
        editButton.addEventListener("click", () => {
            console.log("this is the record you are editing: " + record)
            clearStatusMessage();
            editService(record);
        });
        
        deleteButton.addEventListener("click", () => {
            clearStatusMessage();
            deleteService(record.id);
        });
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

const editType = document.querySelector("#editType");
const editDate = document.querySelector("#service-dateEdit")
const editDescription = document.querySelector("#editDescription")
const editMileage = document.querySelector("#mileageEdit");
const editCost = document.querySelector("#editCost");
const editServiceButton = document.querySelector("#editService-Button");
const editServiceContainer = document.querySelector("#editServiceContainer");
const editServiceForm = document.querySelector("#edit-Serviceform")
const editRecordClose = document.querySelector("#editRecord-close")




let editingService = null;

// Open popup and populate fields
function editService(service) {
    editingService = service;

    editType.value = service.type;
    editDate.value = service.service_date?.split("T")[0] || "";
    editDescription.value = service.description;
    editMileage.value = service.mileage;
    editCost.value = service.cost;

    editServiceContainer.classList.remove("hidden");
}

// Close popup
editRecordClose.addEventListener("click", () => {
    editServiceContainer.classList.add("hidden");
});

const recordStatusMessage = document.querySelector("#recordStatusMessage")
// Save changes
editServiceForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const updatedService = {
        type: editType.value,
        service_date: editDate.value,
        description: editDescription.value,
        mileage: Number(editMileage.value),
        cost: Number(editCost.value)
    };
  
    try {
        const response = await fetch(`/api/service-records/${editingService.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedService)
        });

        const data = await response.json();

        if (!response.ok) {
            console.error(data.message);
            return;
        }
        console.log("edit went through")
        recordStatusMessage.textContent = "Service record saved successfully!";
        recordStatusMessage.classList.remove("hidden");
        recordStatusMessage.classList.add("text-green-500");
        editServiceContainer.classList.add("hidden");

      
        fetchMyServiceRecords(currentVehicleId);
        

    } catch (error) {
        console.error("Could not save service record changes.", error);
    }
});

//delete logic for service records 
async function deleteService(id) {
    try {
        const response = await fetch(`/api/service-records/${id}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            throw new Error("Could not delete service record");
        }
        recordStatusMessage.classList.remove("hidden");
        recordStatusMessage.classList.add("text-green-500");
        recordStatusMessage.textContent = "Service record deleted successfully!";
        fetchMyServiceRecords(currentVehicleId);

    } catch (error) {
        console.error(error);
    }
}

function clearStatusMessage() {
    recordStatusMessage.textContent = "";
    recordStatusMessage.classList.add("hidden");
}
