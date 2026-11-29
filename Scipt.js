const vehicles = [
  { name: "Swift", type: "Hatchback", price: "₹6.49 Lakh", fuel: "Petrol / CNG", transmission: "Manual / AMT", mileage: "24.8–32.85 km/l", engine: "1.2L Z-Series", seating: "5 Seats", color: "#df3038", description: "A spirited, stylish hatchback with a refined Z-Series engine, modern technology and impressive fuel efficiency." },
  { name: "Baleno", type: "Hatchback", price: "₹6.74 Lakh", fuel: "Petrol / CNG", transmission: "Manual / AMT", mileage: "22.35–30.61 km/l", engine: "1.2L K-Series", seating: "5 Seats", color: "#7dadd3", description: "Premium hatchback comfort meets modern connected features, spacious interiors and confident road manners." },
  { name: "Alto K10", type: "Hatchback", price: "₹3.99 Lakh", fuel: "Petrol / CNG", transmission: "Manual / AMT", mileage: "24.39–33.85 km/l", engine: "1.0L K-Series", seating: "5 Seats", color: "#e67831", image: "assets/vehicles/alto-k10/photo.jpg", description: "Compact, efficient and easy to drive, Alto K10 is designed for effortless everyday mobility." },
  { name: "Dzire", type: "Sedan", price: "₹6.84 Lakh", fuel: "Petrol / CNG", transmission: "Manual / AMT", mileage: "24.79–33.73 km/l", engine: "1.2L Z-Series", seating: "5 Seats", color: "#c9a077", description: "A sleek compact sedan offering generous cabin space, excellent efficiency and a comfortable ride." },
  { name: "Brezza", type: "SUV", price: "₹8.69 Lakh", fuel: "Petrol / CNG", transmission: "Manual / AT", mileage: "19.89–25.51 km/l", engine: "1.5L K-Series", seating: "5 Seats", color: "#bd2c2f", description: "A bold compact SUV with strong road presence, practical features and petrol or CNG power." },
  { name: "Grand Vitara", type: "SUV", price: "₹11.29 Lakh", fuel: "Petrol / Strong Hybrid", transmission: "Manual / AT", mileage: "21.11–27.97 km/l", engine: "1.5L K-Series", seating: "5 Seats", color: "#6e9fb3", description: "A feature-rich premium SUV available with AllGrip and strong hybrid technology for versatile performance." },
  { name: "Jimny", type: "SUV", price: "₹12.75 Lakh", fuel: "Petrol", transmission: "Manual / AT", mileage: "16.39–16.94 km/l", engine: "1.5L K-Series", seating: "4 Seats", color: "#879a76", image: "assets/vehicles/jimny/photo.jpg", description: "An authentic compact 4x4 built with ladder-frame construction and AllGrip Pro technology." },
  { name: "Fronx", type: "SUV", price: "₹7.54 Lakh", fuel: "Petrol / CNG", transmission: "Manual / AMT / AT", mileage: "20.01–28.51 km/l", engine: "1.2L / 1.0L Turbo", seating: "5 Seats", color: "#325a86", description: "A stylish crossover SUV that combines energetic design, turbo performance and everyday practicality." },
  { name: "Ertiga", type: "MUV", price: "₹8.97 Lakh", fuel: "Petrol / CNG", transmission: "Manual / AT", mileage: "20.51–26.11 km/l", engine: "1.5L K-Series", seating: "7 Seats", color: "#7c8792", description: "A spacious and versatile three-row MUV made for family travel with flexible seating and efficient engines." },
  { name: "XL6", type: "MUV", price: "₹11.84 Lakh", fuel: "Petrol / CNG", transmission: "Manual / AT", mileage: "20.97–26.32 km/l", engine: "1.5L K-Series", seating: "6 Seats", color: "#9b9a83", description: "Premium six-seat family mobility with individual captain seats, modern equipment and confident refinement." },
  { name: "Invicto", type: "MUV", price: "₹25.21 Lakh", fuel: "Strong Hybrid", transmission: "Automatic", mileage: "23.24 km/l", engine: "2.0L Strong Hybrid", seating: "7 / 8 Seats", color: "#a3a3a0", description: "Maruti Suzuki's premium three-row strong hybrid MUV with executive comfort and advanced technology." },
  { name: "Celerio", type: "Hatchback", price: "₹5.64 Lakh", fuel: "Petrol / CNG", transmission: "Manual / AMT", mileage: "25.24–34.43 km/l", engine: "1.0L K-Series", seating: "5 Seats", color: "#e4ae3c", image: "assets/vehicles/celerio/photo.jpg", description: "Light, compact and exceptionally efficient, Celerio is designed to make city driving simple and economical." },
  { name: "S-Presso", type: "Hatchback", price: "Price on request", priceInr: null, fuel: "Petrol / CNG", transmission: "Manual / AGS", mileage: "Petrol: 24.12–25.30 km/l · CNG: 32.73 km/kg", engine: "1.0L K10C", seating: "5 Seats (Petrol) / 4 (CNG)", color: "#c93239", image: "assets/vehicles/s-presso/photo.jpg", description: "A compact, SUV-inspired city car with K10C petrol and factory CNG options, plus manual or AGS transmission." }
];

const grid = document.getElementById("vehicleGrid");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const backdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const currencyRates = [
  { country: "United Arab Emirates", currency: "AED", rate: 0.044 },
  { country: "Nepal", currency: "NPR", rate: 1.6 },
  { country: "Bangladesh", currency: "BDT", rate: 1.42 },
  { country: "Sri Lanka", currency: "LKR", rate: 3.5 }
];
let activeFilter = "All";
const viewerTimers = new Map();

function vehicleId(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function viewerTemplate(vehicle, detail = false) {
  const label = vehicle.image ? `${vehicle.name} vehicle photo` : `${vehicle.name} 360-degree vehicle view`;
  return `<div class="vehicle-viewer${detail ? " vehicle-viewer-detail" : ""}" data-vehicle-id="${vehicleId(vehicle.name)}" data-photo="${vehicle.image || ""}" role="img" aria-label="${label}">
    <img class="vehicle-photo" alt="" draggable="false">
    <div class="car-art" aria-hidden="true"></div>
    <span class="viewer-hint" aria-hidden="true">360° · move to rotate</span>
  </div>`;
}

function cardTemplate(vehicle) {
  return `<article class="vehicle-card" tabindex="0" data-name="${vehicle.name}">
    <div class="card-visual" style="--car-color:${vehicle.color}">
      <span class="card-tag">${vehicle.type}</span>
      ${viewerTemplate(vehicle)}
    </div>
    <div class="card-body">
      <h2>${vehicle.name}</h2>
      <div class="card-meta">
        <div class="card-price">${vehicle.priceInr === null ? "India price" : "Starting at"}<strong>${vehicle.price}</strong></div>
        <span class="card-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M14 7l5 5-5 5"/></svg></span>
      </div>
    </div>
  </article>`;
}

function setFrame(viewer, frameIndex) {
  const image = viewer.querySelector(".vehicle-photo");
  const frame = ((frameIndex % 36) + 36) % 36;
  const filename = `frame-${String(frame + 1).padStart(2, "0")}.webp`;
  const source = `assets/vehicles/${viewer.dataset.vehicleId}/${filename}`;
  if (image.dataset.source !== source) {
    image.dataset.mode = "frames";
    image.dataset.source = source;
    image.src = source;
  }
}

function startViewer(viewer) {
  if (reducedMotion || !viewer.classList.contains("has-frames") || viewerTimers.has(viewer)) return;
  const timer = window.setInterval(() => {
    const current = Number(viewer.dataset.frameIndex || 0);
    viewer.dataset.frameIndex = String((current + 1) % 36);
    setFrame(viewer, Number(viewer.dataset.frameIndex));
  }, 140);
  viewerTimers.set(viewer, timer);
}

function stopViewer(viewer) {
  const timer = viewerTimers.get(viewer);
  if (timer !== undefined) {
    window.clearInterval(timer);
    viewerTimers.delete(viewer);
  }
}

function initialiseViewers(root = document) {
  root.querySelectorAll(".vehicle-viewer:not(.initialised)").forEach(viewer => {
    viewer.classList.add("initialised");
    const image = viewer.querySelector(".vehicle-photo");
    image.addEventListener("load", () => {
      if (image.dataset.mode === "frames") {
        viewer.classList.remove("has-photo", "frame-assets-missing");
        viewer.classList.add("has-frames");
        startViewer(viewer);
      } else {
        viewer.classList.remove("has-frames", "frame-assets-missing");
        viewer.classList.add("has-photo");
      }
    });
    image.addEventListener("error", () => {
      viewer.classList.remove("has-frames");
      stopViewer(viewer);
      const photo = viewer.dataset.photo;
      if (photo && image.dataset.mode !== "photo") {
        image.dataset.mode = "photo";
        image.dataset.source = photo;
        image.src = photo;
        return;
      }
      viewer.classList.remove("has-photo");
      viewer.classList.add("frame-assets-missing");
    });
    viewer.addEventListener("pointerenter", () => stopViewer(viewer));
    viewer.addEventListener("pointermove", event => {
      if (!viewer.classList.contains("has-frames")) return;
      const bounds = viewer.getBoundingClientRect();
      const progress = Math.max(0, Math.min(0.999, (event.clientX - bounds.left) / bounds.width));
      const frame = Math.floor(progress * 36);
      viewer.dataset.frameIndex = String(frame);
      setFrame(viewer, frame);
    });
    viewer.addEventListener("pointerleave", () => startViewer(viewer));
    viewer.dataset.frameIndex = "0";
    setFrame(viewer, 0);
  });
}

function renderVehicles() {
  const term = searchInput.value.trim().toLowerCase();
  const matches = vehicles.filter(vehicle =>
    (activeFilter === "All" || vehicle.type === activeFilter) &&
    `${vehicle.name} ${vehicle.type}`.toLowerCase().includes(term)
  );
  grid.innerHTML = matches.map(cardTemplate).join("");
  emptyState.hidden = matches.length !== 0;
  document.getElementById("vehicleCount").textContent = matches.length;
  initialiseViewers(grid);
  grid.querySelectorAll(".vehicle-card").forEach(card => {
    const open = () => openDetails(card.dataset.name);
    card.addEventListener("click", open);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

function renderFilters() {
  const types = ["All", ...new Set(vehicles.map(vehicle => vehicle.type))];
  filters.innerHTML = types.map(type =>
    `<button class="filter-btn ${type === activeFilter ? "active" : ""}" data-filter="${type}">${type}</button>`
  ).join("");
  filters.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      renderFilters();
      renderVehicles();
    });
  });
}

function basePriceInRupees(vehicle) {
  if (vehicle.priceInr === null) return null;
  const lakhs = Number(vehicle.price.replace(/[^\d.]/g, ""));
  return Number.isFinite(lakhs) && lakhs > 0 ? lakhs * 100000 : null;
}

function convertedPrice(rupees, currency, rate) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(rupees * rate);
}

function priceComparisonTemplate(vehicle) {
  const rupees = basePriceInRupees(vehicle);
  const markets = [
    `<div class="market-price"><span>India · INR</span><strong>${vehicle.price}</strong></div>`,
    ...currencyRates.map(market =>
      `<div class="market-price"><span>${market.country} · ${market.currency}</span><strong>${rupees === null ? "Not listed" : `~${convertedPrice(rupees, market.currency, market.rate)}`}</strong></div>`
    )
  ];
  return `<section class="price-comparison" aria-label="Illustrative starting price conversion">
    <div class="price-heading"><div><span class="detail-category">PRICE GUIDE</span><h3>Across markets</h3></div><span class="estimate-badge">${rupees === null ? "QUOTE NEEDED" : "ESTIMATES"}</span></div>
    <div class="market-price-grid">${markets.join("")}</div>
    <p class="price-disclaimer">${rupees === null ? "The brochure does not list a current starting price for this model. Contact a dealer for current pricing and availability." : "Foreign figures are rough currency conversions of the India starting price, not local selling prices. Exchange rates, taxes, duties, model availability and specifications vary by market. Confirm locally before purchase."}</p>
  </section>`;
}

function openDetails(name) {
  const vehicle = vehicles.find(item => item.name === name);
  modalContent.innerHTML = `<div class="detail-layout">
    <div class="detail-visual" style="--car-color:${vehicle.color}">${viewerTemplate(vehicle, true)}</div>
    <div class="detail-info">
      <span class="detail-category">${vehicle.type} / Maruti Suzuki</span>
      <h2 id="detailTitle">${vehicle.name}</h2>
      <p class="detail-price">${vehicle.priceInr === null ? "India price" : "India starting price"} <strong>${vehicle.price}</strong></p>
      <p class="detail-description">${vehicle.description}</p>
      ${priceComparisonTemplate(vehicle)}
      <div class="spec-grid">
        <div class="spec-item"><span>Fuel</span><strong>${vehicle.fuel}</strong></div>
        <div class="spec-item"><span>Transmission</span><strong>${vehicle.transmission}</strong></div>
        <div class="spec-item"><span>Mileage</span><strong>${vehicle.mileage}</strong></div>
        <div class="spec-item"><span>Engine</span><strong>${vehicle.engine}</strong></div>
        <div class="spec-item"><span>Seating</span><strong>${vehicle.seating}</strong></div>
        <div class="spec-item"><span>Category</span><strong>${vehicle.type}</strong></div>
      </div>
      <div class="detail-actions">
        <button class="primary-btn" id="inquiryButton">Request Details on WhatsApp</button>
        <button class="secondary-btn" id="closeDetails">Back to models</button>
      </div>
    </div>
  </div>`;
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  initialiseViewers(modalContent);
  document.getElementById("closeDetails").addEventListener("click", closeDetails);
  document.getElementById("inquiryButton").addEventListener("click", () => {
    const message = vehicle.priceInr === null
      ? `Hello, I am interested in the Maruti Suzuki ${vehicle.name}. Please share the current price and details.`
      : `Hello, I am interested in the Maruti Suzuki ${vehicle.name}. Starting price: ${vehicle.price}. Please share details.`;
    const url = `https://wa.me/919118971046?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
  document.getElementById("modalClose").focus();
}

function closeDetails() {
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  modalContent.querySelectorAll(".vehicle-viewer").forEach(stopViewer);
}

searchInput.addEventListener("input", renderVehicles);
document.getElementById("modalClose").addEventListener("click", closeDetails);
backdrop.addEventListener("click", event => {
  if (event.target === backdrop) closeDetails();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && backdrop.classList.contains("open")) closeDetails();
});

renderFilters();
renderVehicles();
