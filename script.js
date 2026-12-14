const btnDownload = document.getElementById("btn-download");
const statusMsg = document.getElementById("status-msg");
const usersGrid = document.getElementById("users-grid");

const API_URL = "https://randomuser.me/api/?results=5";

function fetchRandomUsers() {
    return new Promise((resolve, reject) => {
        fetch(API_URL)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                if (!data || !Array.isArray(data.results)) {
                    throw new Error("Некоректний формат JSON-відповіді");
                }
                resolve(data.results);
            })
            .catch((err) => {
                reject(err);
            });
    });
}

// Варіант 18: 
function renderUsers(users) {
    usersGrid.innerHTML = "";

    users.forEach((user) => {
        const card = document.createElement("div");
        card.className = "user-card";

        // 1. picture
        const img = document.createElement("img");
        img.src = user.picture.large;
        img.alt = `${user.name.first} ${user.name.last}`;
        card.appendChild(img);

        // 5. country
        const countryRow = document.createElement("div");
        countryRow.className = "user-field";
        countryRow.innerHTML = `<strong>Country:</strong> ${user.location.country}`;
        card.appendChild(countryRow);

        // 6. postcode
        const postcodeRow = document.createElement("div");
        postcodeRow.className = "user-field";
        postcodeRow.innerHTML = `<strong>Postcode:</strong> ${user.location.postcode}`;
        card.appendChild(postcodeRow);

        // 8. phone
        const phoneRow = document.createElement("div");
        phoneRow.className = "user-field";
        phoneRow.innerHTML = `<strong>Phone:</strong> ${user.phone}`;
        card.appendChild(phoneRow);

        // 2. name
        const nameRow = document.createElement("div");
        nameRow.className = "user-field";
        nameRow.innerHTML = `<strong>Name:</strong> ${user.name.first} ${user.name.last}`;
        card.appendChild(nameRow);

        usersGrid.appendChild(card);
    });
}

btnDownload.addEventListener("click", () => {
    statusMsg.textContent = "Loading...";
    statusMsg.className = "status-msg";

    fetchRandomUsers()
        .then((users) => {
            renderUsers(users);
            statusMsg.textContent = "success!";
            statusMsg.className = "status-msg success";
        })
        .catch((error) => {
            usersGrid.innerHTML = "";
            statusMsg.textContent = `Error: ${error.message}`;
            statusMsg.className = "status-msg error";
        });
});