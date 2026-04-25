const searchButton = document.getElementById("search-button");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");
const resultsContainer = document.getElementById("results");
const clearButton = document.getElementById("clear-button");
const noResults = document.getElementById("no-results");

searchButton.addEventListener("click", function() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    resultsContainer.innerHTML = "";
    if (searchTerm === "beach" || searchTerm === "beaches") {
        fetchTravelData("beaches");
    } else if (searchTerm === "temple" || searchTerm === "temples") {
        fetchTravelData("temples");
    } else if (searchTerm === "country" || searchTerm === "countries") {
        fetchTravelData("countries");
    } else {
        resultsContainer.innerHTML = "";
        resultsContainer.style.display = "none";
        noResults.style.display = "flex";
    }
});

clearButton.addEventListener("click", function() {
    searchInput.value = "";
    resultsContainer.innerHTML = "";
    resultsContainer.style.display = "none";
    noResults.style.display = "none";
});

function fetchTravelData(category) {
    fetch("./travel_recommendation_api.json")
        .then(response => response.json())
        .then(data => {
            const results = data[category];
            displayResults(category, results);
        });
}

function displayResults(category, results) {
    if (results.length === 0) {
        resultsContainer.innerHTML = "";
        resultsContainer.style.display = "none";
        noResults.style.display = "flex";
        return;
    }

    resultsContainer.style.display = "flex";
    noResults.style.display = "none";
    let cities = [];
    if (category === "countries") {
        results.forEach(country => {
            cities = cities.concat(country.cities);
        });
    }
    else {
        cities = results;
    }

    resultsContainer.innerHTML = "";
    cities.forEach(result => {
        const resultElement = document.createElement("div");
        resultElement.classList.add("result-card");
        resultElement.innerHTML = `
            <img class="result-image" src="${result.imageUrl}" alt="${result.name}">
            <div class="info">
                <h2>${result.name}</h2>
                <p>${result.description}</p>
            </div>
        `;
        resultsContainer.appendChild(resultElement);
    });
}
