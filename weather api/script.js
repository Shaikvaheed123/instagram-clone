const apiKey = "YOUR_API_KEY_HERE"; // 🔴 Replace with your OpenWeather API key

function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                alert("City not found");
                return;
            }

            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temperature").innerText = `🌡 Temperature: ${data.main.temp} °C`;
            document.getElementById("condition").innerText = `☁ Condition: ${data.weather[0].description}`;

            const iconCode = data.weather[0].icon;
            document.getElementById("icon").src =
                `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

            // GSAP Animation
            gsap.from("#weatherResult", {
                y: 30,
                opacity: 0,
                duration: 1
            });
        })
        .catch(error => {
            console.error(error);
            alert("Error fetching weather data");
        });
}
