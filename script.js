const apiKey = "02f4c7f5e293964ee06fd14ce6c23478";

const input = document.querySelector("#cityInput");
const btn = document.querySelector("#searchBtn");
const infoBox = document.querySelector("#infoBox");

const animationBox = document.querySelector("#animation");
const starsBox = document.querySelector("#stars");

btn.addEventListener("click", () => {
    let city = input.value.trim();
    if (city.length < 2) return showError("Enter city name.");
    getWeather(city);
});

async function getWeather(city) {
    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const res = await fetch(url);
        if (!res.ok) return showError("City not found.");

        const data = await res.json();
        displayWeather(data);

        const isNight = data.weather[0].icon.includes("n");

        smoothThemeSwitch(isNight);
        playAnimation(data.weather[0].main, isNight);

    } catch {
        showError("Connection error.");
    }
}

function displayWeather(data) {
    const temp = Math.round(data.main.temp);
    const finalTemp = temp > 0 ? "+" + temp : temp;

    const icon = data.weather[0].icon;

    infoBox.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@4x.png" class="weather-icon">
        <p>🌡 Temperature: <b>${finalTemp}°C</b></p>
        <p>☁ ${data.weather[0].description}</p>
        <p>💧 Humidity: <b>${data.main.humidity}%</b></p>
        <p>🌬 Wind: <b>${Math.round(data.wind.speed)} m/s</b></p>
    `;

    infoBox.style.display = "block";
    infoBox.classList.add("show");
}

function showError(text) {
    infoBox.innerHTML = `<p style="color:#ffe6e6;">${text}</p>`;
    infoBox.style.display = "block";
    infoBox.classList.add("show");
}

/* --------------------------- */
/*   ПЛАВНОЕ ПЕРЕКЛЮЧЕНИЕ ТЕМЫ */
/* --------------------------- */
function smoothThemeSwitch(isNight) {
    if (isNight) {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
}

/* --------------------------- */
/*      АНИМАЦИИ ПОГОДЫ        */
/* --------------------------- */
function playAnimation(weather, isNight) {
    animationBox.innerHTML = "";
    starsBox.innerHTML = "";

    animationBox.style.opacity = 0;
    starsBox.style.opacity = 0;

    setTimeout(() => {
        if (isNight) createStars();
        if (weather === "Clouds") createClouds();
        else if (weather === "Rain") createRain();
        else if (weather === "Snow") createSnow();
        else if (weather === "Thunderstorm") createLightning();

        animationBox.style.opacity = 1;
        if (isNight) starsBox.style.opacity = 1;
    }, 300);
}

/* ⭐ Stars */
function createStars() {
    for (let i = 0; i < 120; i++) {
        let s = document.createElement("div");
        s.className = "star";
        s.style.left = `${Math.random() * 100}vw`;
        s.style.top = `${Math.random() * 100}vh`;
        s.style.animationDuration = `${1 + Math.random() * 3}s`;
        starsBox.appendChild(s);
    }
}

/* ☁ Clouds */
function createClouds() {
    for (let i = 0; i < 4; i++) {
        let cloud = document.createElement("div");
        cloud.className = "cloud";
        cloud.style.top = `${Math.random() * 50 + 10}%`;
        animationBox.appendChild(cloud);
    }
}

/* 🌧 Rain */
function createRain() {
    for (let i = 0; i < 90; i++) {
        let drop = document.createElement("div");
        drop.className = "rain-drop";
        drop.style.left = `${Math.random() * 100}vw`;
        animationBox.appendChild(drop);
    }
}

/* ❄ Snow */
function createSnow() {
    for (let i = 0; i < 40; i++) {
        let flake = document.createElement("div");
        flake.className = "snowflake";
        flake.style.left = `${Math.random() * 100}vw`;
        starsBox.appendChild(flake);
    }
}

/* ⚡ Lightning */
function createLightning() {
    let l = document.createElement("div");
    l.className = "lightning";
    animationBox.appendChild(l);
}