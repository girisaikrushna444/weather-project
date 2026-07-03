const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weather = document.getElementById("weather");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const weatherIcon = document.getElementById("weather_icon");

const forecastContainer = document.getElementById("forecastContainer");

const options = {
    method: "GET",
    headers: {
        "x-rapidapi-key": "cb46eb8e4amshef9a3d7c9491f28p1fa8f7jsnc725ae061cad",
        "x-rapidapi-host": "weatherapi-com.p.rapidapi.com"
    }
};

async function getWeather(city) {

    const url = `https://weatherapi-com.p.rapidapi.com/forecast.json?q=${city}&days=5`;

    try {

        const response = await fetch(url, options);
        const result = await response.json();

        console.log(result);

        if (result.error) {
            alert(result.error.message);
            return;
        }

        // Current Weather

        cityName.textContent =
            `${result.location.name}, ${result.location.country}`;

        temperature.textContent =
            result.current.temp_c + "°C";

        weather.textContent =
            result.current.condition.text;

        humidity.textContent =
            result.current.humidity + "%";

        wind.textContent =
            result.current.wind_kph + " km/h";

        pressure.textContent =
            result.current.pressure_mb + " hPa";

        weatherIcon.src =
            "https:" + result.current.condition.icon;

        // Forecast

        forecastContainer.innerHTML = "";

        result.forecast.forecastday.forEach(day => {

            const weekDay = new Date(day.date)
                .toLocaleDateString("en-US", {
                    weekday: "short"
                });

            forecastContainer.innerHTML += `

            <div class="forecast-card">

                <h5 class="forecast-day">
                    ${weekDay}
                </h5>

                <img
                    src="https:${day.day.condition.icon}"
                    alt="icon">

                <div class="forecast-temp">
                    ${day.day.avgtemp_c}°C
                </div>

                <p>
                    ${day.day.condition.text}
                </p>

                <hr>

                <p class="sunrise">
                    🌅 ${day.astro.sunrise}
                </p>

                <p class="sunset">
                    🌇 ${day.astro.sunset}
                </p>

            </div>

            `;

        });

    }
    catch (error) {

        console.log(error);

        alert("Unable to fetch weather.");

    }

}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {

        alert("Please enter a city name.");

        return;

    }

    getWeather(city);

});

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});

getWeather("Tokyo");