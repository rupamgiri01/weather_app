
const checkbox = document.getElementById('checkbox');


if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    checkbox.checked = true;
}


checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark'); // Save to browser memory
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light'); // Save to browser memory
    }
});


async function getWeather() {
  const city = document.getElementById('city').value;
  const result = document.getElementById('result');

  if (!city) {
    result.innerHTML = '<p>❗ Enter a city name</p>';
    return;
  }

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const geoData = await geoRes.json();

    if (!geoData.results) {
      result.innerHTML = '<p>❌ City not found</p>';
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

    const w = weatherData.current_weather;

    const icons = {
      0: "☀️",
      1: "🌤",
      2: "⛅",
      3: "☁️",
      45: "🌫",
      48: "🌫",
      51: "🌦",
      61: "🌧",
      71: "❄️",
      95: "⛈",
    };

    const icon = icons[w.weathercode] || "🌍";

    result.innerHTML = `
      <h3>${icon} ${name}, ${country}</h3>
      <div class="temp">${w.temperature}°C</div>
      <span class="badge">💨 ${w.windspeed} km/h</span>
      <span class="badge">🕒 ${w.time}</span>
    `;
  } catch {
    result.innerHTML = '<p>⚠ Something went wrong</p>';
  }
}

document.getElementById("btn").addEventListener("click", getWeather);
window.getWeather = getWeather;
