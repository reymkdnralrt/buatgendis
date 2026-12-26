const flowerCatalog = [
  { id: "rose", name: "Roses", colors: [{ name: "Soft pink", color: "#d9939a" }, { name: "White", color: "#f6eee2" }, { name: "Red", color: "#a84d59" }, { name: "Peach", color: "#e7a78e" }] },
  { id: "tulip", name: "Tulips", colors: [{ name: "Soft pink", color: "#e4a4a5" }, { name: "White", color: "#f5efe5" }, { name: "Yellow", color: "#efce70" }, { name: "Purple", color: "#9b82ac" }] },
  { id: "sunflower", name: "Sunflowers", colors: [{ name: "Yellow", color: "#e8bd54" }, { name: "Peach", color: "#e6a17f" }, { name: "White", color: "#f4ecdb" }] },
  { id: "daisy", name: "Daisies", colors: [{ name: "White", color: "#faf4e9" }, { name: "Soft pink", color: "#e4a8aa" }, { name: "Yellow", color: "#efd275" }, { name: "Lavender", color: "#b4a0c5" }] },
  { id: "breath", name: "Baby's Breath", colors: [{ name: "White", color: "#fffaf0" }, { name: "Soft pink", color: "#ecc8c5" }, { name: "Lavender", color: "#c5b5d1" }] },
  { id: "lily", name: "Lilies", colors: [{ name: "White", color: "#f5eee0" }, { name: "Soft pink", color: "#dfa0a3" }, { name: "Yellow", color: "#efd47a" }, { name: "Peach", color: "#e8aa8d" }] },
  { id: "hydrangea", name: "Hydrangeas", colors: [{ name: "Blue", color: "#9caec2" }, { name: "Soft pink", color: "#dfa6aa" }, { name: "Purple", color: "#9c86ad" }, { name: "White", color: "#f5eee2" }] },
  { id: "carnation", name: "Carnations", colors: [{ name: "Soft pink", color: "#e5a1a1" }, { name: "White", color: "#f6efe4" }, { name: "Red", color: "#a65360" }, { name: "Peach", color: "#e9ab8e" }] }
];
const wrappingOptions = [
  { id: "ivory", name: "Classic ivory", color: "#e8dece", fold: "#d9ccb9" },
  { id: "pink", name: "Dusty pink", color: "#d7b1ad", fold: "#c89697" },
  { id: "news", name: "Vintage newspaper", color: "#c9c4b8", fold: "#aaa99d" },
  { id: "kraft", name: "Brown kraft", color: "#b88f6d", fold: "#9c7658" },
  { id: "lavender", name: "Soft lavender", color: "#c6bbce", fold: "#a99bb5" }
];
const ribbonOptions = [
  { id: "white", name: "Satin white", color: "#f5eee2" },
  { id: "pink", name: "Dusty pink", color: "#c88b8c" },
  { id: "burgundy", name: "Burgundy", color: "#793f4b" },
  { id: "sage", name: "Sage green", color: "#87977d" },
  { id: "butter", name: "Butter yellow", color: "#e2c66f" }
];

const state = {
  flowers: [],
  selectedFlower: flowerCatalog[0].id,
  wrapping: wrappingOptions[0].id,
  ribbon: ribbonOptions[1].id,
  nextId: 1
};
const $ = (selector) => document.querySelector(selector);
const flowerGrid = $("#flower-grid");
const flowerColor = $("#flower-color");

function flowerHead(type, color, x, y, scale, seed) {
  const pale = type === "sunflower" ? "#f5d774" : color;
  const centerColor = type === "sunflower" ? "#684b39" : (type === "daisy" || type === "breath" ? "#d9b66f" : shade(color, -28));
  const petals = type === "sunflower" ? 16 : type === "daisy" ? 12 : type === "breath" ? 5 : type === "hydrangea" ? 7 : type === "lily" ? 6 : type === "carnation" ? 10 : type === "rose" ? 9 : 6;
  const radius = type === "breath" ? 8 : type === "hydrangea" ? 13 : type === "sunflower" ? 19 : type === "rose" ? 17 : 16;
  const petalWidth = type === "sunflower" ? 5 : type === "daisy" ? 5 : type === "breath" ? 2.8 : type === "hydrangea" ? 4.8 : type === "lily" ? 5.2 : 7;
  let artwork = "";
  if (type === "rose") {
    for (let ring = 0; ring < 3; ring++) {
      const count = 5 + ring * 2;
      const r = (9 + ring * 5) * scale;
      for (let i = 0; i < count; i++) {
        const angle = ((i / count) * 360) + seed * 31 + ring * 20;
        const px = x + Math.cos(angle * Math.PI / 180) * r;
        const py = y + Math.sin(angle * Math.PI / 180) * r * .78;
        artwork += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${(7 * scale).toFixed(1)}" ry="${(5.5 * scale).toFixed(1)}" transform="rotate(${angle} ${px.toFixed(1)} ${py.toFixed(1)})" fill="${ring % 2 ? shade(color, 12) : color}" stroke="${shade(color, -16)}" stroke-width=".7"/>`;
      }
    }
    artwork += `<circle cx="${x}" cy="${y}" r="${(7 * scale).toFixed(1)}" fill="${shade(color, -20)}"/><path d="M${x - 3 * scale} ${y + 1 * scale}q4 -7 8 -1q-2 5 -8 5" fill="none" stroke="${shade(color, 19)}" stroke-width="1.5"/>`;
  } else if (type === "tulip") {
    artwork = `<path d="M${x - 17 * scale} ${y + 10 * scale} Q${x - 22 * scale} ${y - 10 * scale} ${x - 12 * scale} ${y - 20 * scale} Q${x - 5 * scale} ${y - 10 * scale} ${x} ${y - 19 * scale} Q${x + 8 * scale} ${y - 11 * scale} ${x + 15 * scale} ${y - 20 * scale} Q${x + 23 * scale} ${y - 4 * scale} ${x + 16 * scale} ${y + 10 * scale} Q${x} ${y + 20 * scale} ${x - 17 * scale} ${y + 10 * scale}Z" fill="${color}" stroke="${shade(color, -17)}" stroke-width="1.2"/><path d="M${x} ${y - 15 * scale} Q${x - 4 * scale} ${y} ${x - 2 * scale} ${y + 13 * scale}M${x + 13 * scale} ${y - 14 * scale} Q${x + 6 * scale} ${y} ${x + 6 * scale} ${y + 13 * scale}" fill="none" stroke="${shade(color, 17)}" stroke-width="1.3"/>`;
  } else {
    for (let i = 0; i < petals; i++) {
      const angle = (i / petals) * Math.PI * 2 + seed * .31;
      const px = x + Math.cos(angle) * radius * scale * .72;
      const py = y + Math.sin(angle) * radius * scale * .62;
      const rx = petalWidth * scale;
      const ry = (type === "lily" ? 12 : type === "sunflower" ? 11 : 8) * scale;
      const fill = type === "sunflower" ? (i % 2 ? "#e9be51" : "#f2d36d") : (i % 2 ? shade(pale, 8) : pale);
      artwork += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${(angle * 180 / Math.PI + 90).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="${fill}" stroke="${shade(pale, -12)}" stroke-width=".65"/>`;
    }
    if (type === "hydrangea") {
      for (let i = 0; i < 5; i++) {
        const angle = i * 1.257 + seed;
        const px = x + Math.cos(angle) * 8 * scale;
        const py = y + Math.sin(angle) * 7 * scale;
        artwork += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(5 * scale).toFixed(1)}" fill="${shade(color, i % 2 ? 10 : -5)}"/>`;
      }
      artwork += `<circle cx="${x}" cy="${y}" r="${(4 * scale).toFixed(1)}" fill="${shade(color, -22)}"/>`;
    } else {
      artwork += `<circle cx="${x}" cy="${y}" r="${(type === "sunflower" ? 11 : type === "breath" ? 2.8 : type === "daisy" ? 5.5 : 6) * scale}" fill="${centerColor}" stroke="${type === "sunflower" ? "#876345" : "none"}" stroke-width="1"/>`;
      if (type === "sunflower") {
        for (let i = 0; i < 9; i++) {
          const angle = i * 2.4 + seed;
          artwork += `<circle cx="${(x + Math.cos(angle) * 6 * scale).toFixed(1)}" cy="${(y + Math.sin(angle) * 5 * scale).toFixed(1)}" r="${(1 * scale).toFixed(1)}" fill="#d3a75c"/>`;
        }
      }
      if (type === "lily") {
        for (let i = 0; i < 3; i++) artwork += `<circle cx="${(x + (i - 1) * 4 * scale).toFixed(1)}" cy="${(y + 3 * scale).toFixed(1)}" r="${(1.2 * scale).toFixed(1)}" fill="#a76b53"/>`;
      }
    }
  }
  return `<g class="bloom bloom-${type}">${artwork}</g>`;
}

function shade(hex, amount) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (num & 255) + amount));
  return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, "0")}`;
}

function selectedColor(flower) {
  const selection = flowerCatalog.find((item) => item.id === flower.type);
  return selection.colors.find((item) => item.name === flower.color)?.color || selection.colors[0].color;
}

function buildBouquetSvg(flowers) {
  const wrap = wrappingOptions.find((item) => item.id === state.wrapping);
  const ribbon = ribbonOptions.find((item) => item.id === state.ribbon);
  const count = flowers.length;
  const maxVisible = 50;
  const displayed = flowers.slice(0, maxVisible);
  const sizeScale = Math.max(.54, Math.min(1, 1.08 - Math.max(0, count - 5) * .012));
  const entries = displayed.map((flower, index) => {
    const total = displayed.length;
    const angle = index * 2.39996;
    const spread = Math.min(1, .32 + Math.sqrt(index + 1) * .15);
    const x = 200 + Math.cos(angle) * (83 * spread);
    const y = 154 + Math.sin(angle) * (67 * spread) - (index % 3) * 2;
    const base = flowerCatalog.find((item) => item.id === flower.type);
    const color = selectedColor(flower);
    const stemX = 180 + (x - 200) * .2;
    const stemEnd = Math.min(303, y + 100);
    const leafSide = index % 2 ? 1 : -1;
    const leafX = stemX + leafSide * (12 + index % 3 * 3);
    const leafY = 250 + (index % 4) * 8;
    const variantScale = sizeScale * (.88 + ((index * 7) % 4) * .07);
    return {
      stem: `<path d="M${x.toFixed(1)} ${(y + 7).toFixed(1)} Q${(x + (stemX - x) * .35).toFixed(1)} ${((y + stemEnd) / 2).toFixed(1)} ${stemX.toFixed(1)} ${stemEnd.toFixed(1)}" fill="none" stroke="#73856e" stroke-width="2.2" stroke-linecap="round"/><path d="M${(leafX - 10).toFixed(1)} ${leafY} Q${leafX} ${leafY - 16} ${(leafX + leafSide * 17).toFixed(1)} ${leafY - 12} Q${(leafX + leafSide * 7).toFixed(1)} ${leafY + 1} ${(leafX - 10).toFixed(1)} ${leafY}Z" fill="#91a087" stroke="#71836c" stroke-width=".8"/>`,
      head: flowerHead(flower.type, color, x, y, variantScale, index + flower.id),
      name: base.name
    };
  });
  const heads = entries.map((entry) => entry.head).join("");
  const stems = entries.map((entry) => entry.stem).join("");
  const newspaper = state.wrapping === "news"
    ? `<path d="M126 228h149M135 245h121M145 260h100M154 278h91" stroke="#77776f" stroke-width="1" opacity=".38"/><path d="M145 236v7m37-15v9m54 2v10m-43 5v10" stroke="#77776f" stroke-width="1" opacity=".28"/>`
    : "";
  return `<title>Buket berisi ${count} bunga</title><g class="bouquet-art">${stems}<path d="M111 206 Q198 238 289 204 L222 378 Q200 397 179 378Z" fill="${wrap.color}" stroke="${shade(wrap.fold, -10)}" stroke-width="1.5"/><path d="M111 206 Q165 259 200 386 Q164 312 143 253Z" fill="${wrap.fold}" opacity=".72"/><path d="M289 204 Q232 257 200 386 Q240 306 260 247Z" fill="${shade(wrap.color, 9)}" opacity=".8"/>${newspaper}<path d="M146 276 Q198 291 252 273" fill="none" stroke="${shade(wrap.fold, 10)}" stroke-width="1.2" opacity=".55"/><path d="M184 320 C168 307 155 319 168 329 C173 333 183 335 199 349 C208 336 224 330 227 321 C231 305 210 305 199 319 C194 315 188 315 184 320Z" fill="${ribbon.color}" stroke="${shade(ribbon.color, -12)}" stroke-width="1.4"/><path d="M181 323 Q165 345 174 354 Q188 348 197 337 M205 324 Q227 344 219 353 Q206 347 200 337" fill="${ribbon.color}" stroke="${shade(ribbon.color, -12)}" stroke-width="1.2"/><circle cx="199" cy="326" r="5" fill="${shade(ribbon.color, -7)}" stroke="${shade(ribbon.color, -15)}" stroke-width="1"/>${heads}</g>`;
}

function renderFlowerPicker() {
  flowerGrid.innerHTML = flowerCatalog.map((flower) => {
    const color = flower.colors[0].color;
    return `<button type="button" class="flower-card${state.selectedFlower === flower.id ? " is-selected" : ""}" data-flower="${flower.id}" aria-pressed="${state.selectedFlower === flower.id}">${miniFlower(flower.id, color)}<span>${flower.name}</span></button>`;
  }).join("");
  const selected = flowerCatalog.find((item) => item.id === state.selectedFlower);
  flowerColor.innerHTML = selected.colors.map((color) => `<option value="${color.name}">${color.name}</option>`).join("");
}

function miniFlower(type, color) {
  return `<svg viewBox="0 0 44 44" aria-hidden="true">${flowerHead(type, color, 22, 21, .62, 1)}</svg>`;
}

function renderOptions(target, options, selectedId, kind) {
  $(target).innerHTML = options.map((option) => `<button type="button" class="swatch${option.id === selectedId ? " is-selected" : ""}" data-kind="${kind}" data-id="${option.id}" aria-pressed="${option.id === selectedId}"><span class="swatch-dot" style="background:${option.color}"></span>${option.name}</button>`).join("");
}

function renderPreview() {
  const svg = buildBouquetSvg(state.flowers);
  $("#bouquet-preview").innerHTML = svg;
  $("#reveal-bouquet").innerHTML = svg;
  $("#flower-count").textContent = String(state.flowers.length);
  $("#empty-hint").classList.toggle("is-hidden", state.flowers.length > 0);
  $("#finish-bouquet").disabled = state.flowers.length === 0;
  $("#selection-note").textContent = state.flowers.length
    ? `Buketmu ada ${state.flowers.length} bunga. Tambahkan lagi kalau mau.`
    : `${flowerCatalog.find((item) => item.id === state.selectedFlower).name} dipilih — pilih warna, lalu tambahkan.`;
  $("#selected-flowers").innerHTML = state.flowers.map((flower) => {
    const type = flowerCatalog.find((item) => item.id === flower.type);
    const color = selectedColor(flower);
    return `<span class="flower-chip"><span class="flower-chip-color" style="background:${color}"></span>${type.name} · ${flower.color}<button class="flower-chip-remove" type="button" data-remove="${flower.id}" aria-label="Hapus ${type.name} ${flower.color} dari buket">×</button></span>`;
  }).join("");
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((screen) => {
    const active = screen.id === screenId;
    screen.hidden = !active;
    screen.classList.toggle("is-active", active);
  });
  document.querySelectorAll(".step-nav li").forEach((step, index) => {
    const active = step.dataset.step === screenId;
    if (active) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
    step.classList.toggle("is-complete", index < ["welcome", "studio", "reveal", "letter"].indexOf(screenId));
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

flowerGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-flower]");
  if (!button) return;
  state.selectedFlower = button.dataset.flower;
  renderFlowerPicker();
  renderPreview();
});

$("#add-flower").addEventListener("click", () => {
  state.flowers.push({
    id: state.nextId++,
    type: state.selectedFlower,
    color: flowerColor.value
  });
  renderPreview();
});

$("#selected-flowers").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  state.flowers = state.flowers.filter((flower) => flower.id !== Number(button.dataset.remove));
  renderPreview();
});

document.querySelectorAll(".swatch-row").forEach((row) => row.addEventListener("click", (event) => {
  const button = event.target.closest(".swatch");
  if (!button) return;
  if (button.dataset.kind === "wrap") state.wrapping = button.dataset.id;
  if (button.dataset.kind === "ribbon") state.ribbon = button.dataset.id;
  renderOptions("#wrap-options", wrappingOptions, state.wrapping, "wrap");
  renderOptions("#ribbon-options", ribbonOptions, state.ribbon, "ribbon");
  renderPreview();
}));

$("#reset-bouquet").addEventListener("click", () => {
  state.flowers = [];
  state.selectedFlower = flowerCatalog[0].id;
  state.wrapping = wrappingOptions[0].id;
  state.ribbon = ribbonOptions[1].id;
  renderFlowerPicker();
  renderOptions("#wrap-options", wrappingOptions, state.wrapping, "wrap");
  renderOptions("#ribbon-options", ribbonOptions, state.ribbon, "ribbon");
  renderPreview();
});

$("#finish-bouquet").addEventListener("click", () => {
  if (state.flowers.length === 0) return;
  showScreen("reveal");
});
$("#open-letter").addEventListener("click", () => {
  if (state.flowers.length === 0) {
    showScreen("studio");
    return;
  }
  showScreen("letter");
});
$("#back-to-bouquet").addEventListener("click", () => showScreen("reveal"));
document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => showScreen(button.dataset.go)));

function addPetals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const container = $(".petal-field");
  for (let i = 0; i < 7; i++) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.style.left = `${8 + i * 14}%`;
    petal.style.animationDelay = `${-i * 3.1}s`;
    petal.style.animationDuration = `${19 + (i % 4) * 4}s`;
    petal.style.opacity = `${.28 + (i % 3) * .12}`;
    container.appendChild(petal);
  }
}

renderFlowerPicker();
renderOptions("#wrap-options", wrappingOptions, state.wrapping, "wrap");
renderOptions("#ribbon-options", ribbonOptions, state.ribbon, "ribbon");
renderPreview();
addPetals();
