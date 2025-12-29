// Ads
document.addEventListener("DOMContentLoaded", () => {
  function adChange(selectedValue) {
    if (selectedValue === "default") {
      localStorage.setItem("ads", "on");
    } else if (selectedValue === "popups") {
      localStorage.setItem("ads", "popups");
    } else if (selectedValue === "off") {
      localStorage.setItem("ads", "off");
    }
  }

  const adTypeElement = document.getElementById("adType");

  if (adTypeElement) {
    adTypeElement.addEventListener("change", function () {
      const selectedOption = this.value;
      adChange(selectedOption);
    });

    const storedAd = localStorage.getItem("ads");
    if (storedAd === "on") {
      adTypeElement.value = "default";
    } else if (storedAd === "popups") {
      adTypeElement.value = "popups";
    } else if (storedAd === "off") {
      adTypeElement.value = "off";
    } else {
      adTypeElement.value = "default";
    }
  }
  // Makes the custom icon and name persistent
  const iconElement = document.getElementById("icon");
  const nameElement = document.getElementById("name");
  const customIcon = localStorage.getItem("CustomIcon");
  const customName = localStorage.getItem("CustomName");
  iconElement.value = customIcon;
  nameElement.value = customName;

  if (localStorage.getItem("ab") === "true") {
    document.getElementById("ab-settings-switch").checked = true;
  }
});

// Dyn
document.addEventListener("DOMContentLoaded", () => {
  function pChange(selectedValue) {
    if (selectedValue === "uv") {
      localStorage.setItem("uv", "true");
      localStorage.setItem("dy", "false");
    } else if (selectedValue === "dy") {
      localStorage.setItem("uv", "false");
      localStorage.setItem("dy", "true");
    }
  }

  const pChangeElement = document.getElementById("pChange");

  if (pChangeElement) {
    pChangeElement.addEventListener("change", function () {
      const selectedOption = this.value;
      pChange(selectedOption);
    });

    const storedP = localStorage.getItem("uv");
    if (storedP === "true") {
      pChangeElement.value = "uv";
    } else if (
      localStorage.getItem("dy") === "true" ||
      localStorage.getItem("dy") === "auto"
    ) {
      pChangeElement.value = "dy";
    } else {
      pChangeElement.value = "uv";
    }
  }
});

// Key
let eventKey = localStorage.getItem("eventKey") || "`";
let eventKeyRaw = localStorage.getItem("eventKeyRaw") || "`";
let pLink = localStorage.getItem("pLink") || "https://classroom.google.com/";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("eventKeyInput").value = eventKeyRaw;
  document.getElementById("linkInput").value = pLink;

  const selectedOption = localStorage.getItem("selectedOption");
  if (selectedOption) {
    updateHeadSection(selectedOption);
  }
});

const eventKeyInput = document.getElementById("eventKeyInput");
eventKeyInput.addEventListener("input", () => {
  eventKey = eventKeyInput.value.split(",");
});

const linkInput = document.getElementById("linkInput");
linkInput.addEventListener("input", () => {
  pLink = linkInput.value;
});

function saveEventKey() {
  eventKey = eventKeyInput.value.split(",");
  eventKeyRaw = eventKeyInput.value;
  localStorage.setItem("eventKey", JSON.stringify(eventKey));
  localStorage.setItem("pLink", pLink);
  localStorage.setItem("eventKeyRaw", eventKeyRaw);
  // biome-ignore lint/correctness/noSelfAssign:
  window.location = window.location;
}
const cloakDropdown = document.getElementById("cloak-dropdown");
if (cloakDropdown) {
  const options = cloakDropdown.getElementsByTagName("option");

  const sortedOptions = Array.from(options).sort((a, b) =>
    a.textContent.localeCompare(b.textContent),
  );

  while (cloakDropdown.firstChild) {
    cloakDropdown.removeChild(cloakDropdown.firstChild);
  }

  for (const option of sortedOptions) {
    cloakDropdown.appendChild(option);
  }
}

function saveIcon() {
  const iconElement = document.getElementById("icon");
  const iconValue = iconElement.value;
  console.log("saveIcon function called with icon value:", iconValue);
  localStorage.setItem("icon", iconValue);
}

function saveName() {
  const nameElement = document.getElementById("name");
  const nameValue = nameElement.value;
  console.log("saveName function called with name value:", nameValue);
  localStorage.setItem("name", nameValue);
}

function CustomIcon() {
  const iconElement = document.getElementById("icon");
  const iconValue = iconElement.value;
  console.log("saveIcon function called with icon value:", iconValue);
  localStorage.setItem("CustomIcon", iconValue);
}

function CustomName() {
  const nameElement = document.getElementById("name");
  const nameValue = nameElement.value;
  console.log("saveName function called with name value:", nameValue);
  localStorage.setItem("CustomName", nameValue);
}
function ResetCustomCloak() {
  localStorage.removeItem("CustomName");
  localStorage.removeItem("CustomIcon");
  document.getElementById("icon").value = "";
  document.getElementById("name").value = "";
}

function redirectToMainDomain() {
  const currentUrl = window.location.href;
  const mainDomainUrl = currentUrl.replace(/\/[^\/]*$/, "");
  const target = mainDomainUrl + window.location.pathname;
  if (window !== top) {
    try {
      top.location.href = target
    } catch {
      try {
        parent.location.href = target
      } catch {
        window.location.href = target
      }
    }
  } else window.location.href = mainDomainUrl + window.location.pathname;
}

document.addEventListener("DOMContentLoaded", event => {
  const icon = document.getElementById("tab-favicon");
  const name = document.getElementById("t");
  const selectedValue = localStorage.getItem("selectedOption") || "Default";
  const cloakDropdown = document.getElementById("cloak-dropdown");
  if (cloakDropdown) cloakDropdown.value = selectedValue;
  updateHeadSection(selectedValue);
});

function handleDropdownChange(selectElement) {
  const selectedValue = selectElement.value;
  localStorage.removeItem("CustomName");
  localStorage.removeItem("CustomIcon");
  localStorage.setItem("selectedOption", selectedValue);
  updateHeadSection(selectedValue);
  redirectToMainDomain(selectedValue);
}

// Theme selector helper
document.addEventListener("DOMContentLoaded", () => {
  const themeSelect = document.getElementById("theme-select");
  const storedTheme = localStorage.getItem("theme");
  if (themeSelect && storedTheme) themeSelect.value = storedTheme;
});

function themeChange(selectElement) {
  const selected = selectElement.value;
  localStorage.setItem("theme", selected);
  // reload to allow mv.js to apply the theme stylesheet
  window.location.reload();
}

// Preview a theme without reloading
function previewTheme() {
  const themeSelect = document.getElementById("theme-select");
  if (!themeSelect) return;
  const selected = themeSelect.value;

  const themes = {
    catppuccinMocha: "/assets/css/themes/catppuccin/mocha.css?v=00",
    catppuccinMacchiato: "/assets/css/themes/catppuccin/macchiato.css?v=00",
    catppuccinFrappe: "/assets/css/themes/catppuccin/frappe.css?v=00",
    catppuccinLatte: "/assets/css/themes/catppuccin/latte.css?v=00",
    Inverted: "/assets/css/themes/colors/inverted.css?v=00",
    sky: "/assets/css/themes/colors/sky.css?v=00",
  };

  // Remove any existing preview link
  let link = document.getElementById("preview-theme-link");
  if (link) link.remove();

  if (themes[selected]) {
    link = document.createElement("link");
    link.id = "preview-theme-link";
    link.rel = "stylesheet";
    link.href = themes[selected];
    document.body.appendChild(link);
  } else {
    // If it's a custom theme stored in localStorage
    const styleContent = localStorage.getItem(`theme-${selected}`);
    if (styleContent) {
      const styleEl = document.createElement("style");
      styleEl.id = "preview-theme-link";
      styleEl.textContent = styleContent;
      document.head.appendChild(styleEl);
    } else {
      alert("No theme data available to preview.");
    }
  }
}

// Reset user settings (confirm first)
function resetAllSettings() {
  if (!confirm("Reset all settings to defaults? This will reload the page.")) return;
  const keysToRemove = [
    "ab",
    "particles",
    "backgroundImage",
    "selectedOption",
    "CustomName",
    "CustomIcon",
    "eventKey",
    "eventKeyRaw",
    "pLink",
    "enginename",
    "engine",
    "uv",
    "dy",
    "theme",
  ];
  for (const k of keysToRemove) localStorage.removeItem(k);
  window.location.reload();
}

function updateHeadSection(selectedValue) {
  const icon = document.getElementById("tab-favicon");
  const name = document.getElementById("t");
  const customName = localStorage.getItem("CustomName");
  const customIcon = localStorage.getItem("CustomIcon");

  if (customName && customIcon) {
    name.textContent = customName;
    icon.setAttribute("href", customIcon);
    localStorage.setItem("name", customName);
    localStorage.setItem("icon", customIcon);
  }
}
// Custom Background
document.addEventListener("DOMContentLoaded", () => {
  const saveButton = document.getElementById("save-button");
  const backgroundInput = document.getElementById("background-input");
  const resetButton = document.getElementById("reset-button");

  saveButton.addEventListener("click", () => {
    const imageURL = backgroundInput.value;
    if (imageURL.trim() !== "") {
      localStorage.setItem("backgroundImage", imageURL);
      document.body.style.backgroundImage = `url('${imageURL}')`;
      backgroundInput.value = "";
    } else {
      console.log("No image URL entered.");
    }
  });

  resetButton.addEventListener("click", () => {
    localStorage.removeItem("backgroundImage");
    document.body.style.backgroundImage = "url('default-background.jpg')";
    window.location.reload();
  });
});

// Particles
const particlesSwitch = document.getElementById("particles-switch");
if (particlesSwitch) {
  const stored = window.localStorage.getItem("particles");
  particlesSwitch.checked = stored === "true";
  particlesSwitch.addEventListener("change", event => {
    if (event.currentTarget.checked) {
      window.localStorage.setItem("particles", "true");
    } else {
      window.localStorage.setItem("particles", "false");
    }
  });
}
// AB Cloak
function AB() {
  let inFrame;

  try {
    inFrame = window !== top;
  } catch (e) {
    inFrame = true;
  }

  const pLink = localStorage.getItem("pLink") || getRandomURL();

  // Try opening the popup (must be user-initiated)
  const popup = window.open("about:blank", "_blank");

  if (!popup || popup.closed) {
    // Popup was blocked — provide a helpful fallback
    alert(
      "Popup blocked. Please allow popups for this site. Opening the panic link in a new tab instead.",
    );
    window.open(pLink, "_blank");
    return;
  }

  // If popup opened, try to inject the cloak iframe and favicon/title
  try {
    const doc = popup.document;
    const iframe = doc.createElement("iframe");
    const style = iframe.style;
    const link = doc.createElement("link");

    const name = localStorage.getItem("name") || "My Drive - Google Drive";
    const icon =
      localStorage.getItem("icon") ||
      "https://ssl.gstatic.com/docs/doclist/images/drive_2022q3_32dp.png";

    doc.title = name;
    link.rel = "icon";
    link.href = icon;

    iframe.src = location.href;
    style.position = "fixed";
    style.top = style.bottom = style.left = style.right = 0;
    style.border = style.outline = "none";
    style.width = style.height = "100%";

    doc.head.appendChild(link);
    doc.body.appendChild(iframe);

    const script = doc.createElement("script");
    script.textContent = `
      window.onbeforeunload = function (event) {
        const confirmationMessage = 'Leave Site?';
        (event || window.event).returnValue = confirmationMessage;
        return confirmationMessage;
      };
    `;
    doc.head.appendChild(script);
  } catch (e) {
    console.error("Failed to prepare popup cloak:", e);
    alert("Unable to prepare the popup cloak. Opening the panic link in a new tab instead.");
    window.open(pLink, "_blank");
  }

  // Redirect current/top window to the panic link as a final step
  try {
    top.location.href = pLink;
  } catch (err1) {
    try {
      parent.location.href = pLink;
    } catch (err2) {
      window.location.href = pLink;
    }
  }
}

/* ---------------- Theme Marketplace ---------------- */
function downloadFile(filename, content, mime = "text/css") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportThemeByName(name) {
  const key = `theme-${name}`;
  const css = localStorage.getItem(key);
  if (css) {
    downloadFile(`${name}.css`, css);
    return;
  }
  // try built-in mapping
  const themes = {
    catppuccinMocha: "/assets/css/themes/catppuccin/mocha.css?v=00",
    catppuccinMacchiato: "/assets/css/themes/catppuccin/macchiato.css?v=00",
    catppuccinFrappe: "/assets/css/themes/catppuccin/frappe.css?v=00",
    catppuccinLatte: "/assets/css/themes/catppuccin/latte.css?v=00",
    Inverted: "/assets/css/themes/colors/inverted.css?v=00",
    sky: "/assets/css/themes/colors/sky.css?v=00",
  };
  if (themes[name]) {
    fetch(themes[name])
      .then(r => r.text())
      .then(text => downloadFile(`${name}.css`, text));
  } else {
    alert("Unable to find theme data to export.");
  }
}

function exportCurrentTheme() {
  const current = localStorage.getItem("theme");
  if (!current) return alert("No current theme selected.");
  exportThemeByName(current);
}

function exportDefaultTheme() {
  const sel = document.getElementById("theme-select");
  if (!sel) return alert("Theme selector not found.");
  const selected = sel.value;
  if (!selected) return alert("No theme selected.");
  exportThemeByName(selected);
}

function installThemeFromObject(name, css) {
  if (!name || !css) return alert("Invalid theme package.");
  localStorage.setItem(`theme-${name}`, css);
  alert(`Theme '${name}' installed.`);
  listInstalledThemesUI();
}

function importThemeFromFile() {
  const input = document.getElementById("theme-import-file");
  if (!input || !input.files || input.files.length === 0) return alert("No file selected.");
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = e => {
    const text = e.target.result;
    try {
      const parsed = JSON.parse(text);
      if (parsed.name && parsed.css) {
        installThemeFromObject(parsed.name, parsed.css);
        return;
      }
    } catch (err) {
      // not JSON — treat as CSS
    }
    const name = prompt("Enter a name for the imported theme:", file.name.replace(/\.[^/.]+$/, ""));
    if (!name) return alert("Import cancelled.");
    installThemeFromObject(name, text);
  };
  reader.readAsText(file);
}

function listInstalledThemesUI() {
  const container = document.getElementById("theme-marketplace-list");
  if (!container) return;
  container.innerHTML = "";
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key) continue;
    if (key.startsWith("theme-")) {
      const name = key.replace("theme-", "");
      const div = document.createElement("div");
      div.className = "marketplace-item";
      div.innerHTML = `
        <div><strong>${name}</strong></div>
        <div style="display:flex;gap:8px">
          <button data-theme="${name}" class="key-button install-theme">Install</button>
          <button data-theme="${name}" class="key-button export-theme">Export</button>
          <button data-theme="${name}" class="key-button delete-theme">Delete</button>
        </div>
      `;
      container.appendChild(div);
    }
  }
  container.querySelectorAll(".install-theme").forEach(b => b.addEventListener("click", e => {
    installThemeFromObject(e.currentTarget.dataset.theme, localStorage.getItem(`theme-${e.currentTarget.dataset.theme}`));
    localStorage.setItem("theme", e.currentTarget.dataset.theme);
    window.location.reload();
  }));
  container.querySelectorAll(".export-theme").forEach(b => b.addEventListener("click", e => {
    exportThemeByName(e.currentTarget.dataset.theme);
  }));
  container.querySelectorAll(".delete-theme").forEach(b => b.addEventListener("click", e => {
    if (!confirm(`Delete theme '${e.currentTarget.dataset.theme}'?`)) return;
    localStorage.removeItem(`theme-${e.currentTarget.dataset.theme}`);
    listInstalledThemesUI();
  }));
}

/* ---------------- Particles Editor ---------------- */
function getParticlesConfigFromControls() {
  const num = parseInt(document.getElementById("particles-number").value, 10);
  const size = parseFloat(document.getElementById("particles-size").value);
  const speed = parseFloat(document.getElementById("particles-speed").value);
  const color = document.getElementById("particles-color").value;
  return {
    particles: {
      number: { value: num, density: { enable: true, value_area: 600 } },
      color: { value: color },
      shape: { type: "circle" },
      opacity: { value: 1, random: true },
      size: { value: size, random: true },
      line_linked: { enable: false },
      move: { enable: true, speed: speed, direction: "bottom", random: true, out_mode: "out" },
    },
    interactivity: { detect_on: "canvas", events: { onhover: { enable: true, mode: "repulse" }, onclick: { enable: false, mode: "push" }, resize: true }, modes: { repulse: { distance: 40, duration: 0.4 } } },
    retina_detect: true,
  };
}

function updateParticlesPreview() {
  const previewId = "particles-preview";
  const cfg = getParticlesConfigFromControls();
  try {
    // Save as current config so home page and future previews use it
    localStorage.setItem('particles-config', JSON.stringify(cfg));

    if (typeof particlesJS === 'function') {
      // destroy previous instance if exists
      if (window.pJSDom && window.pJSDom.length) {
        window.pJSDom.forEach(p => p && p.pJS && p.pJS.particles && p.pJS.fn && p.pJS.fn.vendors && p.pJS.fn.vendors.destroypJS && p.pJS.fn.vendors.destroypJS(p));
        window.pJSDom = [];
      }
      particlesJS(previewId, cfg);
    } else {
      console.warn("particlesJS not loaded; preview unavailable");
    }
  } catch (e) {
    console.error("Error updating particles preview:", e);
  }
}

function saveParticlesPreset() {
  const name = prompt("Preset name:");
  if (!name) return;
  const presets = JSON.parse(localStorage.getItem("particles-presets") || "[]");
  const cfg = getParticlesConfigFromControls();
  presets.push({ name, cfg });
  localStorage.setItem("particles-presets", JSON.stringify(presets));
  populateParticlesPresets();
}

function populateParticlesPresets() {
  const select = document.getElementById("particles-presets-select");
  if (!select) return;
  select.innerHTML = "<option selected disabled>Presets</option>";
  const presets = JSON.parse(localStorage.getItem("particles-presets") || "[]");
  for (const p of presets) {
    const opt = document.createElement("option");
    opt.value = p.name;
    opt.textContent = p.name;
    select.appendChild(opt);
  }
}

function applyParticlesPreset() {
  const select = document.getElementById("particles-presets-select");
  if (!select) return;
  const name = select.value;
  if (!name) return alert("Select a preset first.");
  const presets = JSON.parse(localStorage.getItem("particles-presets") || "[]");
  const preset = presets.find(p => p.name === name);
  if (!preset) return alert("Preset not found.");
  // apply values
  document.getElementById("particles-number").value = preset.cfg.particles.number.value;
  document.getElementById("particles-size").value = preset.cfg.particles.size.value;
  document.getElementById("particles-speed").value = preset.cfg.particles.move.speed;
  document.getElementById("particles-color").value = preset.cfg.particles.color.value;
  updateParticlesPreview();
  // save as active config
  localStorage.setItem("particles-config", JSON.stringify(preset.cfg));
}

// Wire up marketplace and particles controls on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  const importBtn = document.getElementById("import-theme-btn");
  const importFile = document.getElementById("theme-import-file");
  const exportCurrentBtn = document.getElementById("export-current-theme-btn");
  const exportDefaultBtn = document.getElementById("export-default-theme-btn");

  if (importBtn && importFile) importBtn.addEventListener("click", importThemeFromFile);
  if (exportCurrentBtn) exportCurrentBtn.addEventListener("click", exportCurrentTheme);
  if (exportDefaultBtn) exportDefaultBtn.addEventListener("click", exportDefaultTheme);

  listInstalledThemesUI();

  // particles
  const previewBtn = document.getElementById("particles-preview-btn");
  const savePresetBtn = document.getElementById("particles-save-preset");
  const applyPresetBtn = document.getElementById("particles-apply-preset");
  const numberEl = document.getElementById("particles-number");
  const sizeEl = document.getElementById("particles-size");
  const speedEl = document.getElementById("particles-speed");
  const colorEl = document.getElementById("particles-color");

  if (previewBtn) previewBtn.addEventListener("click", updateParticlesPreview);
  if (savePresetBtn) savePresetBtn.addEventListener("click", saveParticlesPreset);
  if (applyPresetBtn) applyPresetBtn.addEventListener("click", applyParticlesPreset);

  [numberEl, sizeEl, speedEl, colorEl].forEach(el => el && el.addEventListener("input", () => {
    // update preview live
    updateParticlesPreview();
  }));

  populateParticlesPresets();

  // load stored particles config into controls
  const storedCfg = JSON.parse(localStorage.getItem("particles-config") || "null");
  if (storedCfg) {
    try {
      document.getElementById("particles-number").value = storedCfg.particles.number.value;
      document.getElementById("particles-size").value = storedCfg.particles.size.value;
      document.getElementById("particles-speed").value = storedCfg.particles.move.speed;
      document.getElementById("particles-color").value = storedCfg.particles.color.value;
      updateParticlesPreview();
    } catch (e) {
      console.warn("Stored particles config invalid", e);
    }
  }
});

function toggleAB() {
  ab = localStorage.getItem("ab");
  if (!ab) {
    localStorage.setItem("ab", "true");
  } else if (ab === "true") {
    localStorage.setItem("ab", "false");
  } else {
    localStorage.setItem("ab", "true");
  }
}
// Search Engine
function EngineChange(dropdown) {
  const selectedEngine = dropdown.value;

  const engineUrls = {
    Google: "https://www.google.com/search?q=",
    Bing: "https://www.bing.com/search?q=",
    DuckDuckGo: "https://duckduckgo.com/?q=",
    Qwant: "https://www.qwant.com/?q=",
    Startpage: "https://www.startpage.com/search?q=",
    SearchEncrypt: "https://www.searchencrypt.com/search/?q=",
    Ecosia: "https://www.ecosia.org/search?q=",
  };

  localStorage.setItem("engine", engineUrls[selectedEngine]);
  localStorage.setItem("enginename", selectedEngine);

  dropdown.value = selectedEngine;
}

function SaveEngine() {
  const customEngine = document.getElementById("engine-form").value;
  if (customEngine.trim() !== "") {
    localStorage.setItem("engine", customEngine);
    localStorage.setItem("enginename", "Custom");
  } else {
    alert("Please enter a custom search engine value.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const selectedEngineName = localStorage.getItem("enginename");
  const dropdown = document.getElementById("engine");
  if (selectedEngineName) {
    dropdown.value = selectedEngineName;
  }
});

function getRandomURL() {
  const randomURLS = [
    "https://kahoot.it",
    "https://classroom.google.com",
    "https://drive.google.com",
    "https://google.com",
    "https://docs.google.com",
    "https://slides.google.com",
    "https://www.nasa.gov",
    "https://blooket.com",
    "https://clever.com",
    "https://edpuzzle.com",
    "https://khanacademy.org",
    "https://wikipedia.org",
    "https://dictionary.com",
  ];
  return randomURLS[randRange(0, randomURLS.length)];
}

function randRange(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}
