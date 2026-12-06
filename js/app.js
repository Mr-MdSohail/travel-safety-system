function getStoredData(key, fallback) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
}

function setStoredData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getBadgeClass(level) {
  const l = (level || "").toLowerCase();
  if (l === "high") return "badge badge-high";
  if (l === "moderate") return "badge badge-mod";
  return "badge badge-low";
}

function handleSearch(e) {
  e.preventDefault();
  const input = document.getElementById("searchInput").value.trim();
  if (!input) return;
  localStorage.setItem("selectedCity", input);
  window.location.href = "dashboard.html";
}

async function fetchLiveWeather(lat, lon) {
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const data = await res.json();
    return data.current_weather;
  } catch {
    return null;
  }
}

async function initDashboard() {
  const container = document.getElementById("dashboardContent");
  if (!container) return;

  const query = (localStorage.getItem("selectedCity") || "Tokyo").toLowerCase();
  const customAlerts = getStoredData("adminAlerts", []);
  
  let dest = DEFAULT_DESTINATIONS[query];
  if (!dest) {
    // Fallback via Open-Meteo Geocoding API for any custom city searched
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1`);
      const geoData = await geoRes.json();
      if (geoData.results && geoData.results.length > 0) {
        const place = geoData.results[0];
        dest = {
          name: `${place.name}, ${place.country || ""}`,
          lat: place.latitude,
          lon: place.longitude,
          score: 80,
          overall: "Low",
          health: { level: "Low", note: "Standard international travel health precautions apply." },
          political: { level: "Low", note: "No major civil disruptions reported in central areas." },
          emergency: "International Emergency: 112 / 911",
          checklist: ["Keep passport copies", "Check local forecast daily", "Save embassy helpline"]
        };
      } else {
        dest = DEFAULT_DESTINATIONS["tokyo"];
      }
    } catch {
      dest = DEFAULT_DESTINATIONS["tokyo"];
    }
  }

  const weather = await fetchLiveWeather(dest.lat, dest.lon);
  let weatherLevel = "Low";
  let weatherNote = "Clear conditions suitable for travel.";
  if (weather) {
    weatherNote = `Live Temp: ${weather.temperature}°C | Wind Speed: ${weather.windspeed} km/h.`;
    if (weather.windspeed > 35 || weather.temperature > 40 || weather.temperature < -5) {
      weatherLevel = "High";
      weatherNote += " Severe weather conditions detected.";
    } else if (weather.windspeed > 20) {
      weatherLevel = "Moderate";
      weatherNote += " Moderate wind advisory.";
    }
  }

  const matchingAdminAlerts = customAlerts.filter(a => dest.name.toLowerCase().includes(a.destination.toLowerCase()));

  container.innerHTML = `
    <div class="card">
      <h3>${dest.name} <span class="${getBadgeClass(dest.overall)}">${dest.overall} Risk (Score: ${dest.score}/100)</span></h3>
      <p style="color: var(--muted); margin-top: 0.5rem;">Emergency Contacts: <strong>${dest.emergency}</strong></p>
    </div>

    <div class="grid">
      <div class="card">
        <h3>Weather Alert <span class="${getBadgeClass(weatherLevel)}">${weatherLevel}</span></h3>
        <p style="color: var(--muted);">${weatherNote}</p>
      </div>
      <div class="card">
        <h3>Health Advisory <span class="${getBadgeClass(dest.health.level)}">${dest.health.level}</span></h3>
        <p style="color: var(--muted);">${dest.health.note}</p>
      </div>
      <div class="card">
        <h3>Political & Civic <span class="${getBadgeClass(dest.political.level)}">${dest.political.level}</span></h3>
        <p style="color: var(--muted);">${dest.political.note}</p>
      </div>
    </div>

    ${matchingAdminAlerts.length ? `
      <div class="card" style="margin-top: 1.5rem; border-color: var(--high);">
        <h3>Live Admin Overrides</h3>
        ${matchingAdminAlerts.map(a => `<p style="margin-top:0.5rem;"><span class="${getBadgeClass(a.severity)}">${a.severity}</span> <strong>[${a.category}]</strong> ${a.description}</p>`).join("")}
      </div>
    ` : ""}

    <div class="card" style="margin-top: 1.5rem;">
      <h3>Recommended Safety Checklist</h3>
      ${dest.checklist.map(item => `
        <div class="checklist-item">
          <input type="checkbox"> <span>${item}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function initTrips() {
  const form = document.getElementById("tripForm");
  const list = document.getElementById("savedTripsList");
  if (!form || !list) return;

  function renderTrips() {
    const trips = getStoredData("savedTrips", [
      { destination: "Tokyo, Japan", startDate: "2026-12-15", endDate: "2026-12-22", status: "Low Risk" }
    ]);
    list.innerHTML = trips.map((t, i) => `
      <div class="card">
        <h3>${t.destination} <span class="${getBadgeClass(t.status.replace(' Risk',''))}">${t.status}</span></h3>
        <p style="color: var(--muted);">Dates: ${t.startDate} to ${t.endDate}</p>
        <button class="btn-danger" style="margin-top: 1rem; padding: 0.4rem 0.9rem; font-size: 0.85rem;" onclick="deleteTrip(${i})">Remove</button>
      </div>
    `).join("");
  }

  window.deleteTrip = function(idx) {
    const trips = getStoredData("savedTrips", []);
    trips.splice(idx, 1);
    setStoredData("savedTrips", trips);
    renderTrips();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const trips = getStoredData("savedTrips", []);
    trips.push({
      destination: document.getElementById("tripDest").value,
      startDate: document.getElementById("tripStart").value,
      endDate: document.getElementById("tripEnd").value,
      status: "Monitored"
    });
    setStoredData("savedTrips", trips);
    form.reset();
    renderTrips();
  });

  renderTrips();
}

function initAlerts() {
  const feed = document.getElementById("alertFeed");
  const subForm = document.getElementById("alertSubForm");
  if (!feed) return;

  const customAlerts = getStoredData("adminAlerts", []);
  const allAlerts = [
    ...customAlerts,
    { destination: "Cairo, Egypt", category: "Political", severity: "High", description: "Avoid non-essential travel near restricted border zones.", date: "2026-12-06" },
    { destination: "Mumbai, India", category: "Weather", severity: "Moderate", description: "High tide and gusty winds expected along coastal roads.", date: "2026-12-05" },
    { destination: "London, UK", category: "Transit", severity: "Low", description: "Weekend maintenance on Jubilee line.", date: "2026-12-04" }
  ];

  feed.innerHTML = allAlerts.map(a => `
    <div class="card" style="margin-bottom: 1rem;">
      <h3>${a.destination} — ${a.category} <span class="${getBadgeClass(a.severity)}">${a.severity}</span></h3>
      <p style="color: var(--muted);">${a.description}</p>
      <small style="color: var(--muted);">Updated: ${a.date || "Just now"}</small>
    </div>
  `).join("");

  if (subForm) {
    subForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Alert subscription preferences saved!");
    });
  }
}

function initHistory() {
  const tbody = document.getElementById("historyBody");
  if (!tbody) return;
  tbody.innerHTML = INITIAL_HISTORY.map(row => `
    <tr>
      <td>${row.date}</td>
      <td><strong>${row.destination}</strong></td>
      <td>${row.category}</td>
      <td><span class="${getBadgeClass(row.severity)}">${row.severity}</span></td>
      <td>${row.summary}</td>
    </tr>
  `).join("");
}

function initAdmin() {
  const form = document.getElementById("adminAlertForm");
  const table = document.getElementById("adminAlertsList");
  if (!form || !table) return;

  function renderAdminAlerts() {
    const alerts = getStoredData("adminAlerts", []);
    table.innerHTML = alerts.length ? alerts.map((a, idx) => `
      <tr>
        <td>${a.destination}</td>
        <td>${a.category}</td>
        <td><span class="${getBadgeClass(a.severity)}">${a.severity}</span></td>
        <td>${a.description}</td>
        <td><button class="btn-danger" style="padding: 0.3rem 0.7rem;" onclick="removeAdminAlert(${idx})">Delete</button></td>
      </tr>
    `).join("") : `<tr><td colspan="5" style="color: var(--muted);">No manual alerts published yet.</td></tr>`;
  }

  window.removeAdminAlert = function(idx) {
    const alerts = getStoredData("adminAlerts", []);
    alerts.splice(idx, 1);
    setStoredData("adminAlerts", alerts);
    renderAdminAlerts();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const alerts = getStoredData("adminAlerts", []);
    alerts.unshift({
      destination: document.getElementById("adminDest").value,
      category: document.getElementById("adminCat").value,
      severity: document.getElementById("adminSev").value,
      description: document.getElementById("adminDesc").value,
      date: new Date().toISOString().split("T")[0]
    });
    setStoredData("adminAlerts", alerts);
    form.reset();
    renderAdminAlerts();
  });

  renderAdminAlerts();
}

function handleLogin(e) {
  e.preventDefault();
  const role = document.getElementById("userRole").value;
  const email = document.getElementById("loginEmail").value;
  localStorage.setItem("currentUser", JSON.stringify({ email, role }));
  window.location.href = role === "admin" ? "admin.html" : "dashboard.html";
}

document.addEventListener("DOMContentLoaded", () => {
  initDashboard();
  initTrips();
  initAlerts();
  initHistory();
  initAdmin();
});