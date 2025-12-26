let donations = [];
let totalKg = 0;
let fulfilled = 0;

function showSection(id) {
    document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function addDonation() {
    let name = foodName.value;
    let qty = foodQty.value;

    if (name && qty) {
        donations.push({ name, qty });
        totalKg += Number(qty);
        adminDonations.innerText = donations.length;
        totalKgDisplay();

        donationList.innerHTML += `<div>🥦 ${name} - ${qty} kg</div>`;

        foodName.value = foodQty.value = foodDesc.value = "";
    }
}

function requestDonation() {
    let food = requestFood.value;
    let qty = requestQty.value;

    if (food && qty) {
        fulfilled++;
        fulfilledDisplay();

        requestList.innerHTML += `<div>📦 Requested ${food} - ${qty} kg</div>`;

        requestFood.value = requestQty.value = "";
    }
}

function totalKgDisplay() {
    document.getElementById("totalKg").innerText = totalKg;
}

function fulfilledDisplay() {
    document.getElementById("fulfilled").innerText = fulfilled;
}
