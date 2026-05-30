// =============================================
// MetroMovers — script.js
// All data and logic is handled here locally.
// No backend or API needed.
// =============================================

// ===== DATA: STATIONS =====
const stations = [
  { id: "recto",      name: "Recto" },
  { id: "legarda",    name: "Legarda" },
  { id: "pureza",     name: "Pureza" },
  { id: "v_mapa",     name: "V. Mapa" },
  { id: "santolan",   name: "Santolan" },
  { id: "cubao",      name: "Cubao" },
  { id: "anonas",     name: "Anonas" },
  { id: "katipunan",  name: "Katipunan" },
  { id: "buendia",    name: "Buendia" },
  { id: "ayala",      name: "Ayala" },
  { id: "magallanes", name: "Magallanes" },
  { id: "taft",       name: "Taft Avenue" },
];

// ===== DATA: FARES =====
// Base fare by transit type
const baseFare = { lrt: 13, jeepney: 13, bus: 12 };
const farePerStop = { lrt: 1.5, jeepney: 1.2, bus: 1.0 };

// ===== DATA: ALERTS =====
const alerts = [
  {
    type: "lrt",
    severity: "warning",
    title: "LRT-2 Reduced Frequency",
    text: "Trains running every 10 mins due to maintenance. Expect delays during peak hours.",
  },
  {
    type: "lrt",
    severity: "success",
    title: "MRT-3 Air-Con Restored",
    text: "Air-conditioning units in all coaches have been fully repaired as of today.",
  },
  {
    type: "jeepney",
    severity: "danger",
    title: "Jeepney Route 1 Suspended",
    text: "Cubao to Quiapo jeepney route suspended due to road repairs on España Blvd.",
  },
  {
    type: "jeepney",
    severity: "warning",
    title: "Fare Hike Reminder",
    text: "Minimum jeepney fare is now ₱13 for the first 4km. Ask for your change!",
  },
  {
    type: "bus",
    severity: "success",
    title: "New P2P Route Launched",
    text: "Quezon City to BGC direct bus now available. No stops, faster commute.",
  },
  {
    type: "bus",
    severity: "warning",
    title: "EDSA Bus Lane Enforcement",
    text: "Strict enforcement of bus lane rules begins this week. Expect slower side roads.",
  },
];

// ===== DATA: TIPS =====
const tips = [
  {
    emoji: "⏰",
    title: "Beat the Rush Hour",
    text: "Avoid 7–9am and 5–7pm. Leave 30 minutes earlier to get a seat and save your sanity.",
    tags: ["rush hour", "time", "peak", "morning", "evening"],
  },
  {
    emoji: "💳",
    title: "Use a Stored Value Card",
    text: "Beep cards save time at LRT/MRT gates. No need to queue at ticket machines every day.",
    tags: ["payment", "card", "beep", "lrt", "mrt", "cashless"],
  },
  {
    emoji: "🪑",
    title: "Priority Seats",
    text: "Give up seats near the door to seniors, PWDs, and pregnant passengers. It's the law.",
    tags: ["seats", "priority", "senior", "disability", "etiquette"],
  },
  {
    emoji: "🧍",
    title: "Ladies Coach",
    text: "The first and last coaches on LRT/MRT are reserved for women and seniors during rush hour.",
    tags: ["women", "ladies", "coach", "lrt", "safety"],
  },
  {
    emoji: "💸",
    title: "Exact Change Etiquette",
    text: "Prepare exact fare on jeepneys. Drivers rarely have big change. Coins are your best friend.",
    tags: ["payment", "jeepney", "change", "coins", "fare"],
  },
  {
    emoji: "🌧️",
    title: "Rainy Day Survival",
    text: "Bring an umbrella always. Traffic triples in rain. Leave 1 hour early during typhoon warnings.",
    tags: ["rain", "weather", "flood", "typhoon", "traffic"],
  },
  {
    emoji: "🔊",
    title: "Calling Your Stop",
    text: "On jeepneys, say 'Para po!' loudly to stop. On buses, press the buzzer button near the window.",
    tags: ["stop", "jeepney", "bus", "para", "etiquette"],
  },
  {
    emoji: "📵",
    title: "Watch Your Phone",
    text: "Keep phones in your bag in crowded stations. Pickpockets target distracted commuters.",
    tags: ["safety", "phone", "pickpocket", "security", "theft"],
  },
  {
    emoji: "🗺️",
    title: "Download Offline Maps",
    text: "Use Google Maps offline mode for areas with poor signal. Download the area before your trip.",
    tags: ["maps", "navigation", "offline", "google", "signal"],
  },
  {
    emoji: "🍱",
    title: "No Eating in Trains",
    text: "Eating and drinking inside LRT/MRT coaches is prohibited. Fines can reach ₱500.",
    tags: ["food", "eating", "rules", "lrt", "mrt", "prohibited"],
  },
];

// =============================================
// INITIALIZE: Populate dropdowns
// =============================================
function populateStations() {
  const fromSelect = document.getElementById("from-station");
  const toSelect = document.getElementById("to-station");

  stations.forEach((station) => {
    const opt1 = document.createElement("option");
    opt1.value = station.id;
    opt1.textContent = station.name;
    fromSelect.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = station.id;
    opt2.textContent = station.name;
    toSelect.appendChild(opt2);
  });
}

// =============================================
// FARE CALCULATOR LOGIC
// =============================================
document.getElementById("calc-btn").addEventListener("click", function () {
  const fromId = document.getElementById("from-station").value;
  const toId = document.getElementById("to-station").value;
  const transitType = document.getElementById("transit-type").value;
  const resultBox = document.getElementById("calc-result");

  // Validation
  if (!fromId || !toId) {
    resultBox.innerHTML = `
      <div class="result-box">
        <p style="color: var(--danger); font-weight: 600;">⚠️ Please select both a departure and destination station.</p>
      </div>`;
    return;
  }

  if (fromId === toId) {
    resultBox.innerHTML = `
      <div class="result-box">
        <p style="color: var(--warning); font-weight: 600;">🤔 Origin and destination cannot be the same station.</p>
      </div>`;
    return;
  }

  // Calculate stops between stations
  const fromIndex = stations.findIndex((s) => s.id === fromId);
  const toIndex = stations.findIndex((s) => s.id === toId);
  const stops = Math.abs(toIndex - fromIndex);

  // Calculate fare
  const fare = baseFare[transitType] + stops * farePerStop[transitType];
  const roundedFare = Math.ceil(fare);

  // Estimate travel time (in minutes)
  const timeEstimates = { lrt: 3, jeepney: 6, bus: 5 };
  const estimatedTime = stops * timeEstimates[transitType];

  // Transit type labels
  const typeLabel = { lrt: "LRT / MRT", jeepney: "Jeepney", bus: "Bus" };

  const fromName = stations[fromIndex].name;
  const toName = stations[toIndex].name;

  resultBox.innerHTML = `
    <div class="result-box">
      <div class="result-fare">₱${roundedFare}</div>
      <div class="result-route">${fromName} → ${toName}</div>
      <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:16px;">via ${typeLabel[transitType]}</div>
      <div class="result-details">
        <div class="result-detail-item">
          <span>${stops}</span>
          <span>Stops</span>
        </div>
        <div class="result-detail-item">
          <span>~${estimatedTime} min</span>
          <span>Est. Time</span>
        </div>
        <div class="result-detail-item">
          <span>${stops <= 2 ? "Short" : stops <= 5 ? "Medium" : "Long"}</span>
          <span>Trip</span>
        </div>
      </div>
    </div>`;
});

// ===== SWAP BUTTON =====
document.getElementById("swap-btn").addEventListener("click", function () {
  const fromSelect = document.getElementById("from-station");
  const toSelect = document.getElementById("to-station");
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
});

// =============================================
// ALERTS RENDER & FILTER
// =============================================
function renderAlerts(filter = "all") {
  const grid = document.getElementById("alerts-grid");
  grid.innerHTML = "";

  const filtered = filter === "all" ? alerts : alerts.filter((a) => a.type === filter);

  filtered.forEach((alert) => {
    const card = document.createElement("div");
    card.className = `alert-card ${alert.severity}`;
    card.innerHTML = `
      <span class="alert-tag">${alert.type.toUpperCase()}</span>
      <h4>${alert.title}</h4>
      <p>${alert.text}</p>`;
    grid.appendChild(card);
  });
}

// Filter buttons
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    renderAlerts(this.dataset.filter);
  });
});

// =============================================
// TRANSIT CARDS — Toggle Details
// =============================================
document.querySelectorAll(".toggle-detail").forEach((btn) => {
  btn.addEventListener("click", function () {
    const detail = this.nextElementSibling;
    const isHidden = detail.classList.contains("hidden");
    detail.classList.toggle("hidden");
    this.textContent = isHidden ? "Hide Tips" : "View Tips";
  });
});

// =============================================
// TIPS — Search & Filter
// =============================================
function renderTips(query = "") {
  const grid = document.getElementById("tips-grid");
  const noResults = document.getElementById("no-results");
  const q = query.toLowerCase().trim();
  grid.innerHTML = "";

  const filtered = q
    ? tips.filter(
        (tip) =>
          tip.title.toLowerCase().includes(q) ||
          tip.text.toLowerCase().includes(q) ||
          tip.tags.some((tag) => tag.includes(q))
      )
    : tips;

  if (filtered.length === 0) {
    noResults.classList.remove("hidden");
    return;
  }

  noResults.classList.add("hidden");

  filtered.forEach((tip) => {
    const card = document.createElement("div");
    card.className = "tip-card";
    card.innerHTML = `
      <span class="tip-emoji">${tip.emoji}</span>
      <h4>${tip.title}</h4>
      <p>${tip.text}</p>`;
    grid.appendChild(card);
  });
}

document.getElementById("tips-search").addEventListener("input", function () {
  renderTips(this.value);
});

// =============================================
// ON LOAD — Run everything
// =============================================
populateStations();
renderAlerts();
renderTips();