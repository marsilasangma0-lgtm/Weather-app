// Dummy weather data
const dummyWeather = {
    temperature: "28°C",
    condition: "Sunny",
    humidity: "60%",
    wind: "12 km/h"
};

function showWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    document.getElementById("result").innerHTML = `
        <h3>${city}</h3>
        <p><strong>Temperature:</strong> ${dummyWeather.temperature}</p>
        <p><strong>Condition:</strong> ${dummyWeather.condition}</p>
        <p><strong>Humidity:</strong> ${dummyWeather.humidity}</p>
        <p><strong>Wind Speed:</strong> ${dummyWeather.wind}</p>
    `;
}
