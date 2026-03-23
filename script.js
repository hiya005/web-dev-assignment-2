const apiKey = "a384331b71c40ddc658076933a72bf69";
const logBox = document.getElementById("log");

function log(msg) {
    logBox.innerHTML += `<span class="async">${msg}</span>\n`;
}

async function fetchWeather() {
    const city = document.getElementById("searchCity").value.trim();
    if (!city) return;

    logBox.innerHTML = "";
    log("[ASYNC] Start fetching");

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        const data = await response.json();
        console.log(data);

        if (data.cod != 200) {
            displayError();
            log("[ASYNC] Data received");
            return;
        }

        displayWeather();

        const condition = data.weather[0].main.toLowerCase();

        const weatherBackgrounds = {
            clear: "sunny.gif",
            rain: "rain.gif",
            clouds: "clouds.jpg",
            drizzle: "rain.gif",
            thunderstorm: "storm.gif",
            mist: "mist.gif",
            haze: "clouds.jpg",
            fog: "clouds.jpg",
            smoke: "clouds.jpg",
            dust: "clouds.jpg",
            snow: "snow.gif"
        };

        const bgImage = weatherBackgrounds[condition] || "default.gif";

        document.body.style.background = `url('assets/${bgImage}') no-repeat center/cover`;

        document.getElementById("cityName").textContent =
            data.name + ", " + data.sys.country;
        document.getElementById("temperature").textContent =
            data.main.temp + " °C";
        document.getElementById("weatherType").textContent =
            data.weather[0].main;
        document.getElementById("humidityLevel").textContent =
            data.main.humidity + "%";
        document.getElementById("windSpeed").textContent =
            data.wind.speed + " m/s";

        saveSearch(city);
        log("[ASYNC] Data received");

    } catch {
        displayError();
        log("[ASYNC] Error");
    }
}


function displayError() {
    document.getElementById("weatherContent").style.display = "none";
    document.getElementById("errorMsg").style.display = "block";
}


function displayWeather() {
    document.getElementById("errorMsg").style.display = "none";
    document.getElementById("weatherContent").style.display = "block";
}


function saveSearch(city) {
    const historyDiv = document.getElementById("searchHistory");
    const existing = Array.from(historyDiv.children)
        .map(btn => btn.textContent.toLowerCase());

    if (existing.includes(city.toLowerCase())) return;

    const btn = document.createElement("button");
    btn.textContent = city;
    btn.className = "history-btn";
    btn.onclick = () => {
        document.getElementById("searchCity").value = city;
        fetchWeather();
    };

    historyDiv.appendChild(btn);
}





