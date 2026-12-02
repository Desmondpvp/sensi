const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");
const loginScreen = document.getElementById("loginScreen");
const mainPage = document.getElementById("mainPage");
const correctPassword = "Desmondpvp";
const isLocalDevelopment = window.location.protocol === "file:" ||
  window.location.protocol === "sensi:" ||
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";
const developerUnlimitedAccess = isLocalDevelopment &&
  new URLSearchParams(window.location.search).get("dev") === "1";

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (passwordInput.value === correctPassword) {
    loginScreen.hidden = true;
    mainPage.hidden = false;
    passwordInput.value = "";
    if (!developerUnlimitedAccess && successfulGenerationCount >= getGenerationLimit()) {
      openGenerationGate();
    }
  } else {
    passwordError.textContent = "Incorrect password.";
    passwordInput.value = "";
    passwordInput.focus();
  }
});

// Edit the sensitivity values for each phone brand here.
const brandSensitivities = {
  Apple: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 100 },
  Samsung: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 145 },
  Xiaomi: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 145 },
  OnePlus: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 145 },
  Google: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 145 },
  Motorola: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 145 },
  TECNO: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 145 },
  Infinix: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 145 },
  Itel: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 145 },
  vivo: { general: 180, scope2x: 172, scope4x: 162, sniper: 92, freeLook: 145 }
};

const deviceProfilesByBrand = {
  Apple: [
    // { name: "Apple iPhone 16 Pro", tier: "flagship", aliases: ["iPhone 16 Pro"] },
    { name: "Apple iphone 17, iphone 17 pro, iphone 17 pro max", tier: "flagship", aliases: ["iPhone 17", "iphone 17 pro", "iphone 17 pro max"] },
    { name: "Apple iPhone 16, iphone 16 plus, iphone 16 pro, iphone 16 pro max", tier: "flagship", aliases: ["iPhone 16", "iphone 16 plus", "iphone 16 pro", "iphone 16 pro max"] },
    // { name: "Apple iPhone 15 Pro", tier: "flagship", aliases: ["iPhone 15 Pro"] },
    { name: "Apple iPhone 15, iphone 15 plus, iphone 15 pro, iphone 15 pro max", tier: "flagship", aliases: ["iPhone 15", "iphone 15 plus", "iphone 15 pro", "iphone 15 pro max"] },
    { name: "Apple iPhone 14, iphone 14 pro, iphone 14 pro max", tier: "mid", aliases: ["iPhone 14", "iphone 14 pro", "iphone 14 pro max"] },
    // { name: "Apple iPhone 11", tier: "mid", aliases: ["iPhone 11"] },
    { name: "Apple iPhone 13, iPhone 13 pro, iphone 13 pro max", tier: "mid", aliases: ["iPhone 13", "iPhone 13 pro", "iphone 13 pro max"] },
    { name: "Apple iPhone 12, iphone 12 pro, iphone 12 pro max", tier: "mid", aliases: ["iPhone 12", "iphone 12 pro", "iphone 12 pro max"] },
    { name: "Apple iPhone 11, iphone 11 pro, iphone 11 pro max", tier: "mid", aliases: ["iPhone 11", "iphone 11 pro", "iphone 11 pro max"] },
    { name: "Apple iPhone X, iphone XR,", tier: "mid", aliases: ["iPhone X", "iPhone XR"] },
    { name: "Apple iPhone 7, iphone 7 plus, iphone 6, iphone 6s, iphone 6s plus", tier: "mid", aliases: ["iPhone 7", "iPhone 7 Plus", "iPhone 6", "iPhone 6s", "iPhone 6s Plus"] },

    // { name: "Apple iPhone XR",  tier: "mid", aliases: ["iPhone X", "iPhone XR"] },

    { name: "Apple iPhone SE (3rd gen)", tier: "mid", aliases: ["iPhone SE", "iPhone SE 3"] }
  ],
  Samsung: [
    { name: "Samsung Galaxy S24 Ultra", tier: "flagship", aliases: ["Galaxy S24 Ultra", "Samsung S24 Ultra"] },
    { name: "Samsung Galaxy S24", tier: "flagship", aliases: ["Galaxy S24", "Samsung S24"] },
    { name: "Samsung Galaxy S21, galaxy s21 ultra", tier: "flagship", aliases: ["Galaxy S21", "Samsung S21", "Galaxy S21 Ultra", "Samsung S21 Ultra"] },
    { name: "Samsung Galaxy S23, galaxy s23 ultra", tier: "flagship", aliases: ["Galaxy S23", "Samsung S23", "Galaxy S23 Ultra", "Samsung S23 Ultra"] },
    { name: "Samsung Galaxy S22, galaxy s22 ultra", tier: "flagship", aliases: ["Galaxy S22", "Samsung S22", "Galaxy S22 Ultra", "Samsung S22 Ultra"] },
    { name: "Samsung Galaxy A55", tier: "mid", aliases: ["Galaxy A55", "Samsung A55"] },
    { name: "Samsung Galaxy A54", tier: "mid", aliases: ["Galaxy A54", "Samsung A54"] },
    { name: "Samsung Galaxy A35", tier: "mid", aliases: ["Galaxy A35", "Samsung A35"] },
    { name: "Samsung Galaxy A15", tier: "entry", aliases: ["Galaxy A15", "Samsung A15"] },
    { name: "Samsung Galaxy A06, ", tier: "entry", aliases: ["Galaxy A06", "Samsung A06"] },
    { name: "Samsung Galaxy A07", tier: "entry", aliases: ["Galaxy A07", "Samsung A07"] },
    { name: "Samsung Galaxy A10, A10e, A10s", tier: "entry", aliases: ["Galaxy A10", "Samsung A10", "Galaxy A10e", "Samsung A10e", "Galaxy A10s", "Samsung A10s"] },
    { name: "Samsung Galaxy A11", tier: "entry", aliases: ["Galaxy A11", "Samsung A11"] },
    { name: "Samsung Galaxy A12, samsung galaxy a12s", tier: "entry", aliases: ["Galaxy A12", "Samsung A12", "Samsung A12S"] },
    { name: "Samsung Galaxy A13", tier: "entry", aliases: ["Galaxy A13", "Samsung A13"] },
    { name: "Samsung Galaxy A14", tier: "entry", aliases: ["Galaxy A14", "Samsung A14"] },
    { name: "Samsung Galaxy A15", tier: "entry", aliases: ["Galaxy A15", "Samsung A15"] },
    { name: "Samsung Galaxy A16", tier: "entry", aliases: ["Galaxy A16", "Samsung A16"] },
    { name: "Samsung Galaxy A17", tier: "entry", aliases: ["Galaxy A17", "Samsung A17"] },
    { name: "Samsung Galaxy A20, galaxy a20, galaxy a20s,", tier: "entry", aliases: ["Galaxy A20", "Samsung A20"] },
    { name: "Samsung Galaxy M Series", tier: "mid", series: "m", aliases: ["Samsung M Series", "Galaxy M Series", "M Series"] },
    { name: "Samsung Galaxy S Series", tier: "mid", series: "s", aliases: ["Samsung S Series", "Galaxy S Series", "S Series"] },
    { name: "Samsung Galaxy A Series", tier: "mid", series: "a", aliases: ["Samsung A Series", "Galaxy A Series", "A Series"] }



  ],
  Xiaomi: [
    { name: "Xiaomi Redmi Note 13 Pro", tier: "mid", aliases: ["Redmi Note 13 Pro"] },
    { name: "Xiaomi Redmi A3, redmi a3x, redmi a3 pro, redmi a4, redmi a5, redmi a7, redmi a7 pro, redmi a8,", tier: "mid", aliases: ["Redmi Note 13 Pro", "Redmi A3", "Redmi A3X", "Redmi A3 Pro", "Redmi A4", "Redmi A5", "Redmi A7", "Redmi A7 Pro", "Redmi A8"] },
    { name: "Xiaomi Redmi 13, redmi 10, redmi 10c, redmi 10a, redmi 10x, redmi 10s, redmi 10x pro, redmi 11, redmi 11a, redmi 11s, redmi 12, redmi 12 pro, redmi 12c, redmi 13, redmi 13c, redmi 13x, redmi 14, redmi 14c, redmi 15, redmi 15c", tier: "mid", aliases: ["Redmi Note 13", "Redmi 13", "Redmi 10", "Redmi 10C", "Redmi 10A", "Redmi 10X", "Redmi 10S", "Redmi 10X Pro", "Redmi 11", "Redmi 11A", "Redmi 11S", "Redmi 12", "Redmi 12 Pro", "Redmi 12C", "Redmi 13", "Redmi 13C", "Redmi 13X", "Redmi 14", "Redmi 14C", "Redmi 15", "Redmi 15C"] },
    { name: "Xiaomi Redmi Note 12, note 12, note 9 pro, note 9, note 10, note 10 pro, note 11, note 11 pro, note 14, note 13, note 13 pro", tier: "mid", aliases: ["Redmi Note 12", "Redmi Note 9 Pro", "Redmi Note 9", "Redmi Note 10", "Redmi Note 10 Pro", "Redmi Note 11", "Redmi Note 11 Pro", "Redmi Note 14", "Redmi Note 13", "Redmi Note 13 Pro"] },
    { name: "POCO X6 Pro", tier: "flagship", aliases: ["Xiaomi POCO X6 Pro"] },
    { name: "POCO X6", tier: "mid", aliases: ["Xiaomi POCO X6"] },
    { name: "POCO X5 Pro", tier: "mid", aliases: ["Xiaomi POCO X5 Pro"] }
  ],
  OnePlus: [
    { name: "OnePlus 12", tier: "flagship", aliases: [] },
    { name: "OnePlus 11", tier: "flagship", aliases: [] },
    { name: "OnePlus Nord 4", tier: "mid", aliases: [] },
    { name: "OnePlus Nord 3", tier: "mid", aliases: [] }
  ],
  Google: [
    { name: "Google Pixel 9 Pro, pixel 9, pixel 9a", tier: "flagship", aliases: ["pixel 9 Pro", "pixel 9", "pixel 9A"] },
    { name: "Google Pixel 10, pixel 10a, pixel 10 pro", tier: "flagship", aliases: ["pixel 10", "pixel 10A", "pixel 10 Pro"] },
    { name: "Google Pixel 8a, pixel 8, pixel 8 pro", tier: "mid", aliases: ["pixel 8A", "pixel 8", "pixel 8 Pro"] },
    { name: "Google Pixel 7a, pixel 7, pixel 7 pro", tier: "mid", aliases: ["pixel 7A", "pixel 7", "pixel 7 Pro"] }
  ],
  Motorola: [
    { name: "Motorola Edge 50 Pro", tier: "flagship", aliases: ["Edge 50 Pro"] },
    { name: "Motorola Moto G Power", tier: "entry", aliases: ["Moto G Power"] }
  ],
  TECNO: [
    { name: "TECNO Phantom X2", tier: "flagship", aliases: ["Phantom X2", "Tecno Phantom X2"] },
    { name: "TECNO Phantom V Fold", tier: "flagship", aliases: ["Phantom V Fold", "Tecno Phantom V Fold"] },
    { name: "TECNO Pova 6 Pro", tier: "mid", aliases: ["Pova 6 Pro", "Tecno Pova 6 Pro"] },
    { name: "TECNO Pova 6 Neo", tier: "mid", aliases: ["Pova 6 Neo", "Tecno Pova 6 Neo"] },
    { name: "TECNO Pova 5 Pro", tier: "mid", aliases: ["Pova 5 Pro", "Tecno Pova 5 Pro"] },
    { name: "TECNO Pova 5", tier: "mid", aliases: ["Pova 5", "Tecno Pova 5"] },
    { name: "TECNO Camon 30 Premier", tier: "mid", aliases: ["Camon 30 Premier", "Tecno Camon 30 Premier"] },
    { name: "TECNO Camon 30 Pro", tier: "mid", aliases: ["Camon 30 Pro", "Tecno Camon 30 Pro"] },
    { name: "TECNO Camon 30", tier: "mid", aliases: ["Camon 30", "Tecno Camon 30"] },
    { name: "TECNO Camon 20 Premier", tier: "mid", aliases: ["Camon 20 Premier", "Tecno Camon 20 Premier"] },
    { name: "TECNO Camon 20", tier: "mid", aliases: ["Camon 20", "Tecno Camon 20", "tecno camon 20 pro"] },
    { name: "TECNO Spark 30 Pro tecno spark 30", tier: "entry", aliases: ["Spark 30 Pro", "Tecno Spark 30 Pro", "tecno spark 30"] },
    { name: "TECNO Spark 20 Pro, tecno spark 20", tier: "entry", aliases: ["Spark 20 Pro", "Tecno Spark 20 Pro", "tecno spark 20"] },
    { name: "TECNO Spark 10 Pro, tecno spark 10", tier: "entry", aliases: ["Spark 10 Pro", "Tecno Spark 10 Pro", "tecno spark 10"] },
    { name: "TECNO Pop Series", tier: "mid", series: "pop", aliases: ["Pop Series"] },
    { name: "TECNO Pova Series", tier: "mid", series: "pova", aliases: ["Pova Series"] }
  ],
  Infinix: [
    { name: "Infinix Hot Series", tier: "mid", series: "hot", aliases: ["Hot Series"] },
    { name: "Infinix Note Series", tier: "mid", series: "note", aliases: ["Note Series"] }
  ],
  Itel: [
    { name: "itel P Series", tier: "mid", series: "P", aliases: ["P Series"] },
    { name: "itel A Series", tier: "mid", series: "A", aliases: ["A Series"] }
  ],
  vivo: [
    { name: "vivo y Series", tier: "mid", series: "y", aliases: ["y Series"] },
    { name: "vivo v Series", tier: "mid", series: "v", aliases: ["v Series"] },
    { name: "vivo x Series", tier: "mid", series: "x", aliases: ["x Series"] },
    { name: "vivo t Series", tier: "mid", series: "t", aliases: ["t Series"] },
    { name: "vivo s Series", tier: "mid", series: "s", aliases: ["s Series"] }
  ]
};


const deviceProfiles = Object.entries(deviceProfilesByBrand).flatMap(([brand, profiles]) =>
  profiles.map((profile) => ({ ...profile, brand }))
);

const settings = [
  { key: "general", name: "General", iconClass: "fa-solid fa-panorama", value: 0, maximum: 200 },
  { key: "redDot", name: "Red Dot", iconClass: "fa-regular fa-circle-dot", value: 0, minimum: 20, maximum: 100 },
  { key: "scope2x", name: "2× Scope", iconClass: "fa-solid fa-location-crosshairs", value: 0, maximum: 200 },
  { key: "scope4x", name: "4× Scope", iconClass: "fa-solid fa-location-crosshairs", value: 0, maximum: 200 },
  { key: "sniper", name: "Sniper Scope", iconClass: "fa-solid fa-location-crosshairs", value: 0, maximum: 200 },
  { key: "freeLook", name: "Free Look", iconClass: "fa-solid fa-eye", value: 0, maximum: 200 },
  { key: "buttonSize", name: "Button Size", iconClass: "fa-solid fa-circle-dot", value: 0, minimum: 33, maximum: 40, suffix: "%" },
  { key: "dpi", name: "DPI", iconClass: "fa-solid fa-shoe-prints", value: 0, minimum: 100, maximum: 120, hidden: true }
];

const settingsList = document.getElementById("settingsList");
const statusMessage = document.getElementById("statusMessage");
const deviceInput = document.getElementById("deviceInput");
const deviceMatchNote = document.getElementById("deviceMatchNote");
const channelGate = document.getElementById("channelGate");
const channelGateMessage = document.getElementById("channelGateMessage");
const channelJoinLink = document.getElementById("channelJoinLink");
const channelContinueButton = document.getElementById("channelContinueButton");
const creditGate = document.getElementById("creditGate");
const creditGateMessage = document.getElementById("creditGateMessage");
const generationCountStorageKey = "sensilab-generation-count";
const channelJoinedStorageKey = "sensilab-channel-joined";
const legacyUnlockedStorageKey = "sensilab-generation-unlocked";
const initialGenerationLimit = 2;
const postJoinGenerationLimit = 1;
let successfulGenerationCount = Math.max(0, Number.parseInt(localStorage.getItem(generationCountStorageKey) || "0", 10) || 0);
const savedChannelJoined = localStorage.getItem(channelJoinedStorageKey);
let channelJoined = savedChannelJoined === "true" || localStorage.getItem(legacyUnlockedStorageKey) === "true";
if (channelJoined && savedChannelJoined !== "true") {
  localStorage.setItem(channelJoinedStorageKey, "true");
}
let statusTimeout;

function getGenerationLimit() {
  return channelJoined ? postJoinGenerationLimit : initialGenerationLimit;
}

// Disabled Buy Credit flow:
function openGenerationGate() {
  if (channelJoined) {
    const generationUnit = postJoinGenerationLimit === 1 ? "generation" : "generations";
    creditGateMessage.textContent = `You’ve used your ${postJoinGenerationLimit} additional ${generationUnit}. Contact us to buy credit and continue.`;
    creditGate.showModal();
    return;
  }
  openChannelGate();
}

function openChannelGate() {
  channelContinueButton.disabled = true;
  const generationUnit = initialGenerationLimit === 1 ? "generation" : "generations";
  const nextGenerationUnit = postJoinGenerationLimit === 1 ? "generation" : "generations";
  channelGateMessage.textContent = `You’ve reached the limit of ${initialGenerationLimit} ${generationUnit}. Join the WhatsApp channel to continue for another ${postJoinGenerationLimit} ${nextGenerationUnit}.`;
  channelGate.showModal();
}

function renderSettings() {
  settingsList.innerHTML = settings.map((setting) => `
        <div class="setting-card"${setting.hidden ? " hidden" : ""}>
          <div class="setting-top">
            <div class="setting-name">
              <span class="setting-icon" aria-hidden="true">
                ${setting.iconClass
      ? `<i class="${setting.iconClass}"></i>`
      : '<span class="setting-icon-placeholder" title="Add icon here"></span>'}
              </span>${setting.name}
            </div>
            <output class="value-display" id="${setting.key}-value" aria-label="${setting.name}">${setting.value}${setting.suffix || ""}</output>
          </div>
        </div>
      `).join("");
}

function updateValue(key, rawValue) {
  const setting = settings.find((item) => item.key === key);
  const value = Math.max(setting.minimum || 0, Math.min(setting.maximum, Math.round(Number(rawValue) || 0)));
  setting.value = value;
  document.getElementById(`${key}-value`).textContent = `${value}${setting.suffix || ""}`;
}

function randomInteger(minimum, maximum) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function normalizeDeviceName(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

function findDeviceProfile(name) {
  const normalizedName = normalizeDeviceName(name);
  const exactProfile = deviceProfiles.find((profile) =>
    [profile.name, ...profile.aliases].some((alias) => normalizeDeviceName(alias) === normalizedName)
  );
  if (exactProfile) {
    return exactProfile;
  }

  const seriesMatch = normalizedName.match(/^(infinix (hot|note)|itel ([pa])|vivo ([yvxts])|tecno (pop|pova)|samsung (?:galaxy )?([mas])|galaxy ([mas]))(?: |[0-9]|$)/);
  const unbrandedTecnoMatch = normalizedName.match(/^(pop|pova)(?: |[0-9]|$)/);
  const seriesKey = seriesMatch
    ? seriesMatch[2] || seriesMatch[3] || seriesMatch[4] || seriesMatch[5] || seriesMatch[6] || seriesMatch[7]
    : unbrandedTecnoMatch ? unbrandedTecnoMatch[1] : undefined;
  const seriesBrand = seriesMatch
    ? seriesMatch[1].startsWith("itel ") ? "Itel" : seriesMatch[1].startsWith("vivo ") ? "vivo" : seriesMatch[1].startsWith("tecno ") ? "TECNO" : seriesMatch[1].startsWith("samsung ") || seriesMatch[1].startsWith("galaxy ") ? "Samsung" : "Infinix"
    : unbrandedTecnoMatch ? "TECNO" : undefined;
  const seriesProfile = seriesMatch || unbrandedTecnoMatch
    ? deviceProfiles.find((profile) =>
      profile.brand === seriesBrand && profile.series && profile.series.toLowerCase() === seriesKey
    )
    : undefined;
  return seriesProfile ? { ...seriesProfile, name: name.trim() } : undefined;
}

function updateDeviceMatchNote() {
  const query = deviceInput.value.trim();
  const profile = findDeviceProfile(query);
  if (!query) {
    deviceMatchNote.textContent = "Choose a supported device from the suggestions.";
  } else if (profile) {
    deviceMatchNote.textContent = `Device profile found: ${profile.name}.`;
  } else {
    deviceMatchNote.textContent = "Device not recognized. Choose a supported model from the suggestions.";
  }
}

function generateSensitivity() {
  if (!developerUnlimitedAccess && successfulGenerationCount >= getGenerationLimit()) {
    openGenerationGate();
    return;
  }

  const deviceName = deviceInput.value.trim();
  if (!deviceName) {
    announce("Choose a supported device from the suggestions first.");
    deviceInput.focus();
    return;
  }

  const profile = findDeviceProfile(deviceName);
  if (profile) {
    const brandBase = brandSensitivities[profile.brand] || brandSensitivities.Samsung;
    const deviceAdjustment = { entry: -8, mid: 0, flagship: 6 }[profile.tier];

    settings.forEach((setting) => {
      if (setting.key === "buttonSize") {
        updateValue(setting.key, randomInteger(setting.minimum, setting.maximum));
        return;
      }

      if (setting.key === "dpi") {
        const isIphone = profile.brand === "Apple";
        setting.name = isIphone ? "iPhone DPI" : "DPI";
        setting.minimum = isIphone ? 100 : 420;
        setting.maximum = isIphone ? 120 : 720;
        setting.hidden = false;
        updateValue(setting.key, randomInteger(setting.minimum, setting.maximum));
        return;
      }

      if (setting.key === "redDot") {
        updateValue(setting.key, randomInteger(setting.minimum, setting.maximum));
        return;
      }

      const variation = Math.floor(Math.random() * 11) - 5;
      const value = brandBase[setting.key] + deviceAdjustment + variation;
      updateValue(setting.key, Math.max(0, Math.min(200, value)));
    });
    renderSettings();
    if (!developerUnlimitedAccess) {
      successfulGenerationCount += 1;
      localStorage.setItem(generationCountStorageKey, String(successfulGenerationCount));
      if (successfulGenerationCount >= getGenerationLimit()) {
        openGenerationGate();
      }
    }
    announce(`Starter settings for ${profile.name} generated. Fine-tune them to your preference.`);
    return;
  }
  announce("Device not recognized. Choose a supported model from the suggestions.");
  deviceInput.focus();
}

function announce(message) {
  statusMessage.textContent = message;
  window.clearTimeout(statusTimeout);
  statusTimeout = window.setTimeout(() => { statusMessage.textContent = ""; }, 4000);
}

async function copyValues() {
  const text = settings
    .filter((setting) => !setting.hidden)
    .map((setting) => `${setting.name}: ${setting.value}${setting.suffix || ""}`)
    .join("\n");
  try {
    await navigator.clipboard.writeText(text);
    announce("Sensitivity values copied to clipboard.");
  } catch (error) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    if (!copied) {
      announce("Couldn't copy automatically. Select and copy the values manually.");
      return;
    }
    announce("Sensitivity values copied to clipboard.");
  }
}

const themeToggles = document.querySelectorAll(".theme-toggle");
const savedTheme = localStorage.getItem("sensilab-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  document.documentElement.dataset.theme = savedTheme;
}
updateThemeButton();

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === "dark";
  themeToggles.forEach((themeToggle) => {
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  });
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#363535" : "#f7f5f3";
}

themeToggles.forEach((themeToggle) => {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("sensilab-theme", nextTheme);
    updateThemeButton();
  });
});

document.getElementById("generateButton").addEventListener("click", generateSensitivity);
document.getElementById("copyButton").addEventListener("click", copyValues);
[channelGate, creditGate].forEach((gate) => {
  gate.addEventListener("cancel", (event) => {
    event.preventDefault();
  });
});
channelJoinLink.addEventListener("click", () => {
  channelContinueButton.disabled = false;
});
channelContinueButton.addEventListener("click", () => {
  channelJoined = true;
  localStorage.setItem(channelJoinedStorageKey, "true");
  successfulGenerationCount = 0;
  localStorage.setItem(generationCountStorageKey, "0");
  channelGate.close();
});
deviceInput.addEventListener("input", updateDeviceMatchNote);
deviceInput.addEventListener("change", updateDeviceMatchNote);
deviceInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    generateSensitivity();
  }
});
renderSettings();
updateDeviceMatchNote();
