// const UNSPLASH_API_KEY = "YOUR_UNSPLASH_API_KEY_HERE";
// const WEATHER_API_KEY = "YOUR_OPENWEATHERMAP_API_KEY_HERE";

document.getElementById('searchBtn').addEventListener('click', async () => {
    const destination = document.getElementById('destination').value.trim();
    if (!destination) return alert('Please enter a destination');

    document.getElementById('images').innerHTML = '<p>Loading images...</p>';
    document.getElementById('weather').innerHTML = '<p>Loading weather...</p>';

    /* Uncomment and add your API keys to fetch real data
    const unsplashURL = `https://api.unsplash.com/search/photos?query=${destination}&per_page=4&client_id=${UNSPLASH_API_KEY}`;
    const unsplashRes = await fetch(unsplashURL);
    const unsplashData = await unsplashRes.json();
    const imageContainer = document.getElementById('images');
    imageContainer.innerHTML = '';
    unsplashData.results.forEach(img => {
        const imageEl = document.createElement('img');
        imageEl.src = img.urls.small;
        imageContainer.appendChild(imageEl);
    });

    const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${destination}&appid=${WEATHER_API_KEY}&units=metric`;
    const weatherRes = await fetch(weatherURL);
    const weatherData = await weatherRes.json();
    const weatherContainer = document.getElementById('weather');
    if (weatherData.cod === 200) {
        weatherContainer.innerHTML = `
            <h3>Weather in ${weatherData.name}</h3>
            <p>🌡️ Temperature: ${weatherData.main.temp} °C</p>
            <p>☁️ Condition: ${weatherData.weather[0].description}</p>
            <p>💨 Wind Speed: ${weatherData.wind.speed} m/s</p>
        `;
    } else {
        weatherContainer.innerHTML = '<p>Weather data not found</p>';
    }
    */
});