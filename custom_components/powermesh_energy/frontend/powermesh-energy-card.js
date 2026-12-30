if (typeof document !== "undefined") {
  void (async () => {
    await new Promise((resolve) => {
      const ready = () => {
        if (customElements.get("home-assistant") && customElements.get("ha-card")) resolve();
        else window.setTimeout(ready, 100);
      };
      ready();
    });
  })();
}

export function widgetLanguage(hass) {
  const language = hass?.language || hass?.locale?.language || "de";
  return /^en(?:[-_]|$)/i.test(language) ? "en" : "de";
}

const widgetEnglish = {
  "Solarleistung": "Solar power", "Netzbezug": "Grid import", "Einspeisung": "Grid export",
  "Akkustand": "Battery charge", "Leistungsverbraucher": "Power consumers", "Laden": "Charging", "Entladen": "Discharging",
  "Nicht verfügbar": "Unavailable", "Einheit prüfen": "Check unit", "Wert ungültig": "Invalid value",
  "Akkustand prüfen": "Check battery charge", "Richtung prüfen": "Check direction", "Zeitpunkt unklar": "Invalid timestamp",
  "Ausgeglichen": "Balanced", "Gerade aktualisiert": "Just updated", "Veraltet": "Stale",
  "Quellen prüfen": "Check sources", "verfügbar": "available", "Quellen": "sources", "mindestens eine veraltet": "at least one stale",
  "Mittelwert aus": "Average of", "Sensoren": "sensors", "mindestens einer veraltet": "at least one stale",
  "Fläche anzeigen": "Show area", "Vergrößern": "Zoom in", "Verkleinern": "Zoom out", "Gesamten Zeitraum anzeigen": "Show entire period",
  "Messreihe": "Series", "Zuletzt": "Latest", "Kurve ein-/ausblenden": "Show or hide series", "Aktueller Normalbereich": "Current normal range",
  "Minimum": "Minimum", "Maximum": "Maximum",
  "Normalbereich": "Normal range", "Diagramm konnte nicht geladen werden. Dashboard bitte neu laden.": "Could not load chart. Reload the dashboard.",
  "Konfiguration fehlt": "Configuration missing", "Bitte Sensoren auswählen": "Select sensors", "Bitte einen Leistungssensor auswählen": "Select a power sensor",
  "Titel ungültig": "Invalid title", "Datenalter: 1 bis 1440 Minuten": "Stale after: 1 to 1440 minutes", "Verlaufszeitraum: 1 bis 48 Stunden": "History period: 1 to 48 hours",
  "Glättung: 0 bis 60 Minuten": "Smoothing: 0 to 60 minutes", "Kurvenfarben: Bitte Hex-Farben im Format #RRGGBB verwenden": "Series colors: use hex colors in #RRGGBB format",
  "Leistungsverlauf": "Power history", "Keine Leistungssensoren ausgewählt.": "No power sensors selected.",
  "Verlauf wird geladen …": "Loading history …", "Verlauf nicht verfügbar.": "History unavailable.", "Keine Werte im gewählten Zeitraum.": "No values in the selected period.",
  "Powermesh Energie": "Powermesh Energy", "Lokal": "Local", "Mittelwert": "Average", "Summe": "Sum",
  "Kombinierter Netzfluss": "Combined grid power", "Batterieleistung": "Battery power",
  "Titel": "Title", "Kopfbereich mit Titel anzeigen": "Show header and title", "Lokale Energieübersicht": "Local energy overview",
  "Veraltet nach": "Stale after", "Leistung je Bereich summieren": "Sum power by area", "Akkustände mitteln": "Average battery charge",
  "Kombinierter Netzsensor (ersetzt getrennte Sensoren)": "Combined grid sensor (replaces separate sensors)", "Negative Netzwerte bedeuten Einspeisung": "Negative grid values mean export",
  "Batterieleistung (Laden/Entladen)": "Battery power (charge/discharge)", "Negative Batteriewerte bedeuten Entladen": "Negative battery values mean discharge",
  "Leistungsverlauf anzeigen": "Show power history", "Verlaufszeitraum": "History period", "Glättung (0 = aus)": "Smoothing (0 = off)",
  "Kurvenfarben": "Series colors", "Standardfarbe wiederherstellen": "Restore default color",
  "Außerhalb des Normalbereichs": "Outside normal range", "Zählersprung (kurzzeitig gesunken)": "Counter glitch (temporary decrease)",
  "Zählerstand gesunken": "Counter decreased", "Keine Werte": "No values", "Lernt": "Learning", "Wird geprüft": "Checking", "Auffällig": "Anomaly",
  "Bestätigt": "Acknowledged", "Nicht unterstützt": "Unsupported", "Bitte den Sensor „Offene Auffälligkeiten“ auswählen": "Select the open anomalies sensor",
  "Verlauf: 1 bis 48 Stunden": "History: 1 to 48 hours", "Zeitleiste: 1 bis 30 Tage": "Timeline: 1 to 30 days",
  "Verlauf": "History", "Keine Werte im Zeitraum.": "No values in this period.", "mit Normalbereich": "with normal range",
  "Zeitleiste": "Timeline", "Tage": "days", "Auffälligkeiten im Zeitraum": "anomalies in this period", "jetzt": "now",
  "Verhalten": "Behaviour", "Datenqualität": "Data quality", "blass = beendet": "faded = resolved", "Bestätigen": "Acknowledge",
  "seit": "since", "Normal": "Normal", "beendet": "resolved", "Lernfortschritt": "Learning progress", "Zählerprüfung": "Counter check",
  "Powermesh Auffälligkeiten": "Powermesh Anomalies", "offen": "open", "Sensor „Offene Auffälligkeiten“ auswählen.": "Select the open anomalies sensor.",
  "Auffälligkeiten": "Anomalies", "Keine offenen Auffälligkeiten.": "No open anomalies.", "Überwachte Sensoren": "Monitored sensors", "Zuletzt beendet": "Recently resolved",
  "Offene Auffälligkeiten": "Open anomalies", "Überwachte Sensoren zeigen": "Show monitored sensors", "Beendete Auffälligkeiten zeigen": "Show resolved anomalies",
  "Lernfortschritt als Balken": "Show learning progress bar", "Verlaufsdiagramm mit Normalbereich": "History chart with normal range",
  "Zeitleiste der Auffälligkeiten": "Anomaly timeline", "Zeitleistenzeitraum": "Timeline period",
  "Zähler": "Meter", "Powermesh Zähler": "Powermesh Meter", "Ungültige Kartenkonfiguration": "Invalid card configuration",
  "Zähler-Sensor in den Karteneinstellungen auswählen.": "Select a meter sensor in the card settings.", "Stand": "Updated",
  "Stillstand": "Stopped", "Rücklauf": "Reverse", "geschätzt": "estimated",
  "Retro Ferraris (Rollenzählwerk & Drehscheibe)": "Retro Ferraris (rolling digits & disc)", "EBZ Digitalzähler (DD3 / mMe)": "EBZ digital meter (DD3 / mMe)",
  "Kartentitel (optional)": "Card title (optional)", "Zähler-Sensor (z. B. Netzbezug, Solarerzeugung)": "Meter sensor (e.g. grid import, solar generation)",
  "Bezeichnung / Name": "Label / name", "Visualisierungs-Stil": "Display style",
  "Momentanleistung für Drehscheibe (optional, sonst aus Zähleränderung geschätzt)": "Disc power sensor (optional; otherwise estimated from meter changes)",
  "Nachkommastellen (Standard: 1)": "Decimal places (default: 1)", "Zahlenwechsel animieren (Rollenzählwerk)": "Animate rolling digits",
  "Drehscheibe drehen lassen (Retro Ferraris)": "Animate disc (Retro Ferraris)",
  "Lokale Auffälligkeiten und Normalbereiche": "Local anomalies and normal ranges",
  "Multistyle-Zählerkarte (Retro Ferraris, EBZ, EMH, Modern Clean, Nixie, 80s VFD)": "Multi-style meter card (Retro Ferraris, EBZ, EMH, Modern Clean, Nixie, 80s VFD)",
  "Dynamisches Normalband: Ober- und Untergrenze": "Dynamic normal band: upper and lower bounds",
  "Gelernter Verlauf": "Learned profile",
  "Dynamischer Normalbereich": "Dynamic normal range",
  "Obergrenze": "Upper bound",
  "Untergrenze": "Lower bound",
  "dynamisch": "dynamic",
};

export const ANOMALY_PROFILE_COLORS = Object.freeze({
  upper: "#dc8448",
  reference: "#18a9c2",
  lower: "#2db4a0",
  band: "rgba(66, 122, 59, .55)",
});

export const ANOMALY_PROFILE_WIDTHS = Object.freeze({
  upper: 2.5,
  reference: 2,
  lower: 2.5,
});

export function widgetText(hass, text) {
  return widgetLanguage(hass) === "en" ? widgetEnglish[text] || text : text;
}

function cardPickerHass() {
  return typeof document === "undefined" ? undefined : document.querySelector("home-assistant")?.hass;
}

function cardPickerText(text) {
  return widgetText(cardPickerHass(), text);
}

export function widgetStatus(hass, status) {
  if (widgetLanguage(hass) !== "en") return status;
  return status.split(" · ").map((part) => {
    let match = part.match(/^Vor (\d+) min$/);
    if (match) return `${match[1]} min ago`;
    match = part.match(/^(\d+\/\d+) verfügbar$/);
    if (match) return `${match[1]} available`;
    match = part.match(/^(\d+) Quellen$/);
    if (match) return `${match[1]} sources`;
    match = part.match(/^Mittelwert aus (\d+) Sensoren$/);
    if (match) return `Average of ${match[1]} sensors`;
    return widgetEnglish[part] || part;
  }).join(" · ");
}

const roles = [
  ["solar_power", "Solarleistung", "mdi:solar-power", "#b57912"],
  ["grid_import_power", "Netzbezug", "mdi:transmission-tower-import", "#22766d"],
  ["grid_export_power", "Einspeisung", "mdi:transmission-tower-export", "#b34f55"],
  ["battery_soc", "Akkustand", "mdi:battery", "#427a3b"],
  ["consumer_power", "Leistungsverbraucher", "mdi:power-plug", "#5974a5"],
];

export function roleEntities(config, configured, role) {
  const explicit = config[role];
  const selected = explicit == null || explicit === "" || Array.isArray(explicit) && explicit.length === 0
    ? configured[role]
    : explicit;
  const entities = typeof selected === "string" ? [selected] : Array.isArray(selected) ? selected : [];
  return [...new Set(entities.filter((entity) => typeof entity === "string" && /^sensor\.[a-z0-9_]+$/.test(entity)))];
}

export function configuredEnergyRoles(config, configured) {
  return roles.filter(([role]) => roleEntities(config, configured, role).length > 0);
}

const HISTORY_EXTRA_COLORS = ["#8856a7", "#077da8", "#d05b26", "#9f4679", "#697916", "#5348ad", "#9c5035", "#1c847e", "#ad4771", "#68717e"];
const HISTORY_HEX_COLOR = /^#[0-9a-f]{6}$/i;

function extraHistoryColor(index) {
  if (index < HISTORY_EXTRA_COLORS.length) return HISTORY_EXTRA_COLORS[index];
  const hue = (index * 137.508) % 360;
  return `#${[0, 8, 4].map((offset) => {
    const channel = (offset + hue / 30) % 12;
    return Math.round(255 * (0.46 - 0.28 * Math.max(-1, Math.min(channel - 3, 9 - channel, 1)))).toString(16).padStart(2, "0");
  }).join("")}`;
}

export function energyHistorySources(config, states, hass) {
  const configured = states[config.entity]?.attributes?.roles || {};
  const sources = [];
  const add = (role, label, baseColor, entity, signedDirection) => {
    const name = states[entity]?.attributes?.friendly_name || entity;
    sources.push({ role, label: `${widgetText(hass, label)}: ${name}`, baseColor, entity, signedDirection, key: `${role}:${entity}` });
  };
  for (const [role, label, , color] of roles) {
    if (role === "battery_soc" || config.grid_power_entity && ["grid_import_power", "grid_export_power"].includes(role)) continue;
    for (const entity of roleEntities(config, configured, role)) add(role, label, color, entity);
  }
  if (config.grid_power_entity) {
    const negativeIsExport = config.grid_negative_is_export ?? true;
    add("grid_import_power", "Netzbezug", "#22766d", config.grid_power_entity, negativeIsExport ? "positive" : "negative");
    add("grid_export_power", "Einspeisung", "#b34f55", config.grid_power_entity, negativeIsExport ? "negative" : "positive");
  }
  if (config.battery_power_entity) {
    const negativeIsDischarge = config.battery_negative_is_discharge ?? true;
    add("battery_charge_power", "Laden", "#427a3b", config.battery_power_entity, negativeIsDischarge ? "positive" : "negative");
    add("battery_discharge_power", "Entladen", "#8b5462", config.battery_power_entity, negativeIsDischarge ? "negative" : "positive");
  }
  const reserved = new Set(sources.map(({ baseColor }) => baseColor));
  const used = new Set();
  let extra = 0;
  return sources.map(({ baseColor, ...source }) => {
    let defaultColor = baseColor;
    if (used.has(defaultColor)) {
      do { defaultColor = extraHistoryColor(extra++); } while (used.has(defaultColor) || reserved.has(defaultColor));
    }
    used.add(defaultColor);
    return { ...source, defaultColor, color: config.history_colors?.[source.key] ?? defaultColor };
  });
}

export function sourceValue(state, role, now, staleMinutes = 15) {
  if (!state || ["unknown", "unavailable"].includes(state.state)) {
    return { value: null, status: "Nicht verfügbar" };
  }
  const unit = state.attributes?.unit_of_measurement;
  const percent = role === "battery_soc";
  if (!(percent ? unit === "%" : ["W", "kW"].includes(unit))) {
    return { value: null, status: "Einheit prüfen" };
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(state.state)) {
    return { value: null, status: "Wert ungültig" };
  }
  const numeric = Number(state.state);
  if (!Number.isFinite(numeric) || numeric < 0 || (percent && numeric > 100)) {
    return { value: null, status: percent ? "Akkustand prüfen" : "Richtung prüfen" };
  }
  const stamp = Date.parse(state.last_reported ?? state.last_updated);
  if (!Number.isFinite(stamp) || stamp > now + 60000) {
    return { value: null, status: "Zeitpunkt unklar" };
  }
  const age = Math.max(0, Math.floor((now - stamp) / 60000));
  const power = !percent && unit === "kW" ? numeric * 1000 : numeric;
  if (!Number.isFinite(power)) return { value: null, status: "Wert ungültig" };
  return {
    value: !percent && power >= 1000 ? power / 1000 : power,
    unit: percent ? "%" : power >= 1000 ? "kW" : "W",
    status: age >= staleMinutes ? `Veraltet · ${age} min` : age ? `Vor ${age} min` : "Gerade aktualisiert",
    stale: age >= staleMinutes,
  };
}

export function signedPowerValue(state, negativeDirection, positiveDirection, negativeIsNegative, now, staleMinutes = 15) {
  if (!state || ["unknown", "unavailable"].includes(state.state)) {
    return { value: null, status: "Nicht verfügbar" };
  }
  const unit = state.attributes?.unit_of_measurement;
  if (!["W", "kW"].includes(unit)) return { value: null, status: "Einheit prüfen" };
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(state.state)) {
    return { value: null, status: "Wert ungültig" };
  }
  const numeric = Number(state.state);
  if (!Number.isFinite(numeric)) return { value: null, status: "Wert ungültig" };
  const stamp = Date.parse(state.last_reported ?? state.last_updated);
  if (!Number.isFinite(stamp) || stamp > now + 60000) return { value: null, status: "Zeitpunkt unklar" };
  const age = Math.max(0, Math.floor((now - stamp) / 60000));
  const watts = Math.abs(numeric) * (unit === "kW" ? 1000 : 1);
  if (!Number.isFinite(watts)) return { value: null, status: "Wert ungültig" };
  const direction = numeric === 0
    ? "Ausgeglichen"
    : (numeric < 0) === negativeIsNegative ? negativeDirection : positiveDirection;
  const stale = age >= staleMinutes;
  return {
    value: watts >= 1000 ? watts / 1000 : watts,
    unit: watts >= 1000 ? "kW" : "W",
    direction,
    stale,
    status: `${direction}${stale ? ` · Veraltet · ${age} min` : age ? ` · Vor ${age} min` : " · Gerade aktualisiert"}`,
  };
}

export function summedSourceValue(states, role, now, staleMinutes = 15) {
  const results = states.map((state) => sourceValue(state, role, now, staleMinutes));
  const available = results.filter((result) => result.value != null);
  if (!results.length || available.length !== results.length) {
    return { value: null, status: `Quellen prüfen · ${available.length}/${results.length} verfügbar` };
  }
  const watts = available.reduce((total, result) => total + result.value * (result.unit === "kW" ? 1000 : 1), 0);
  if (!Number.isFinite(watts)) return { value: null, status: "Wert ungültig" };
  const stale = available.some((result) => result.stale);
  return {
    value: watts >= 1000 ? watts / 1000 : watts,
    unit: watts >= 1000 ? "kW" : "W",
    status: `${results.length} Quellen${stale ? " · mindestens eine veraltet" : ""}`,
    stale,
  };
}

export function averagedSourceValue(states, role, now, staleMinutes = 15) {
  const results = states.map((state) => sourceValue(state, role, now, staleMinutes));
  const available = results.filter((result) => result.value != null);
  if (!results.length || available.length !== results.length) {
    return { value: null, status: `Quellen prüfen · ${available.length}/${results.length} verfügbar` };
  }
  const value = available.reduce((total, result) => total + result.value, 0) / available.length;
  if (!Number.isFinite(value)) return { value: null, status: "Wert ungültig" };
  const stale = available.some((result) => result.stale);
  return {
    value,
    unit: "%",
    status: `Mittelwert aus ${results.length} Sensoren${stale ? " · mindestens einer veraltet" : ""}`,
    stale,
  };
}

const HISTORY_CHART_WIDTH = 360;
const HISTORY_CHART_HEIGHT = 156;
const HISTORY_CHART_STYLES = `
  .history-heading { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 12px; margin: 0 0 8px; }
  .history-heading h3 { margin: 0; font-size: 14px; font-weight: 600; }
  .history-caption, .history-empty { color: var(--secondary-text-color); font-size: 12px; }
  .energy-chart { display: block; width: 100%; height: 156px; overflow: visible; }
  .energy-grid { stroke: var(--divider-color); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .energy-axis { fill: var(--secondary-text-color); font-size: 10px; }
  .energy-line { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .history-band { fill: var(--history-band-color); }
  .history-legend { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: 4px; }
  .history-legend-item { display: inline-flex; align-items: center; gap: 6px; min-width: 0; overflow-wrap: anywhere; color: var(--secondary-text-color); font-size: 12px; }
  .history-legend-swatch { width: 12px; height: 3px; flex: none; }
  .profile-upper { stroke: var(--anomaly-profile-upper); stroke-width: 2.5; stroke-dasharray: 7 5; vector-effect: non-scaling-stroke; }
  .profile-reference { stroke: var(--anomaly-profile-reference); stroke-width: 2; vector-effect: non-scaling-stroke; }
  .profile-lower { stroke: var(--anomaly-profile-lower); stroke-width: 2.5; stroke-dasharray: 7 5; vector-effect: non-scaling-stroke; }
  .history-chart { min-width: 0; }
  powermesh-history-plot { display: block; min-width: 0; container-type: inline-size; }
  .history-surface { position: relative; width: 100%; height: 280px; min-width: 0; }
  .history-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 36px; margin: 0 0 10px; }
  .history-tools { display: flex; flex: none; gap: 2px; }
  .history-tool { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--secondary-text-color); cursor: pointer; }
  .history-tool:hover, .history-tool[aria-pressed="true"] { background: var(--secondary-background-color); color: var(--primary-text-color); }
  .history-tool ha-icon { --mdc-icon-size: 19px; }
  .history-tool:disabled { opacity: .3; cursor: default; }
  .history-tool:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
  .uplot, .uplot * { box-sizing: border-box; }
  .uplot { position: relative; font: inherit; line-height: 1.5; }
  .u-wrap { position: relative; user-select: none; }
  .u-over, .u-under, .u-axis { position: absolute; }
  .u-under { overflow: hidden; }
  .uplot canvas { display: block; position: relative; width: 100%; height: 100%; }
  .u-cursor-x, .u-cursor-y { position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform; }
  .u-cursor-x { height: 100%; border-right: 1px dashed var(--secondary-text-color); opacity: .6; }
  .u-cursor-y { width: 100%; border-bottom: 1px dashed var(--secondary-text-color); opacity: .4; }
  .u-cursor-pt { position: absolute; top: 0; left: 0; border-radius: 50%; pointer-events: none; background-clip: padding-box !important; }
  .u-cursor-pt.history-boundary { display: none; }
  .u-select { position: absolute; background: color-mix(in srgb, var(--primary-color) 15%, transparent); pointer-events: none; }
  .u-off { display: none; }
  .history-readout { min-width: 0; font-size: 11px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
  .history-series-list { margin-top: 12px; }
  .history-series, .history-table-head { display: grid; grid-template-columns: minmax(0, 1fr) repeat(3, minmax(0, 72px)); align-items: center; gap: 10px; width: 100%; box-sizing: border-box; }
  .history-table-head { padding: 8px 0; color: var(--secondary-text-color); font-size: 10px; text-align: right; border-bottom: 1px solid var(--divider-color); }
  .history-table-head > :first-child { text-align: left; }
  .history-series { min-height: 52px; border: 0; border-bottom: 1px solid var(--divider-color); padding: 10px 0; border-radius: 0; background: none; color: var(--primary-text-color); font: inherit; font-size: 12px; text-align: left; cursor: pointer; }
  .history-series[aria-pressed="false"] { opacity: .45; }
  .history-series:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .history-series-name { display: flex; align-items: center; gap: 8px; min-width: 0; overflow-wrap: anywhere; }
  .history-series-value, .history-series-stat { text-align: right; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
  .history-series-value { font-size: 14px; font-weight: 600; }
  .history-series-stat { color: var(--secondary-text-color); font-size: 11px; }
  .history-tooltip { position: absolute; top: 8px; left: 0; z-index: 4; width: max-content; max-width: min(280px, 100%); box-sizing: border-box; padding: 10px 12px; border: 1px solid var(--divider-color); border-radius: 6px; background: var(--ha-card-background, var(--card-background-color, #fff)); color: var(--primary-text-color); box-shadow: 0 6px 20px #0003; pointer-events: none; font-size: 12px; }
  .history-tooltip[hidden] { display: none; }
  .history-tooltip-time { margin-bottom: 8px; color: var(--secondary-text-color); font-size: 11px; }
  .history-tooltip-range { margin-bottom: 8px; color: var(--primary-text-color); font-size: 11px; font-variant-numeric: tabular-nums; }
  .history-tooltip-range.outside { color: var(--error-color, #b34f55); }
  .history-tooltip-value.outside { color: var(--error-color, #b34f55); }
  .history-tooltip-range[hidden] { display: none; }
  .history-tooltip-row { display: flex; align-items: baseline; gap: 12px; margin-top: 5px; }
  .history-tooltip-row[hidden] { display: none; }
  .history-tooltip-name { display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1; overflow-wrap: anywhere; }
  .history-tooltip-value { flex: none; font-variant-numeric: tabular-nums; font-weight: 600; }
  .history-band-key { display: flex; align-items: center; gap: 6px; margin-top: 8px; color: var(--secondary-text-color); font-size: 11px; }
  @container (max-width: 380px) {
    .history-series, .history-table-head { grid-template-columns: minmax(0, 1fr) 80px; }
    .history-series-stat { display: none; }
    .history-surface { height: 240px; }
  }
  @media (max-width: 480px) { .energy-chart { height: 140px; } }
`;

/*
 * uPlot 1.6.32, https://github.com/leeoniya/uPlot
 * The MIT License (MIT), Copyright (c) 2022 Leon Sorokin
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
const POWMESH_UPPLOT_SOURCE = "/*! https://github.com/leeoniya/uPlot (v1.6.32) */\nvar uPlot=function(){\"use strict\";const l=\"u-off\",e=\"u-label\",t=\"width\",n=\"height\",i=\"top\",o=\"bottom\",s=\"left\",r=\"right\",u=\"#000\",a=u+\"0\",f=\"mousemove\",c=\"mousedown\",h=\"mouseup\",d=\"mouseenter\",p=\"mouseleave\",m=\"dblclick\",g=\"change\",x=\"dppxchange\",w=\"--\",_=\"undefined\"!=typeof window,b=_?document:null,v=_?window:null,k=_?navigator:null;let y,M;function S(l,e){if(null!=e){let t=l.classList;!t.contains(e)&&t.add(e)}}function T(l,e){let t=l.classList;t.contains(e)&&t.remove(e)}function E(l,e,t){l.style[e]=t+\"px\"}function z(l,e,t,n){let i=b.createElement(l);return null!=e&&S(i,e),null!=t&&t.insertBefore(i,n),i}function D(l,e){return z(\"div\",l,e)}const P=new WeakMap;function A(e,t,n,i,o){let s=\"translate(\"+t+\"px,\"+n+\"px)\";s!=P.get(e)&&(e.style.transform=s,P.set(e,s),0>t||0>n||t>i||n>o?S(e,l):T(e,l))}const W=new WeakMap;function Y(l,e,t){let n=e+t;n!=W.get(l)&&(W.set(l,n),l.style.background=e,l.style.borderColor=t)}const C=new WeakMap;function H(l,e,t,n){let i=e+\"\"+t;i!=C.get(l)&&(C.set(l,i),l.style.height=t+\"px\",l.style.width=e+\"px\",l.style.marginLeft=n?-e/2+\"px\":0,l.style.marginTop=n?-t/2+\"px\":0)}const F={passive:!0},R={...F,capture:!0};function G(l,e,t,n){e.addEventListener(l,t,n?R:F)}function I(l,e,t){e.removeEventListener(l,t,F)}function L(l,e,t,n){let i;t=t||0;let o=2147483647>=(n=n||e.length-1);for(;n-t>1;)i=o?t+n>>1:sl((t+n)/2),l>e[i]?t=i:n=i;return l-e[t]>e[n]-l?n:t}function O(l){return(e,t,n)=>{let i=-1,o=-1;for(let o=t;n>=o;o++)if(l(e[o])){i=o;break}for(let i=n;i>=t;i--)if(l(e[i])){o=i;break}return[i,o]}}_&&function l(){let e=devicePixelRatio;y!=e&&(y=e,M&&I(g,M,l),M=matchMedia(`(min-resolution: ${y-.001}dppx) and (max-resolution: ${y+.001}dppx)`),G(g,M,l),v.dispatchEvent(new CustomEvent(x)))}();const N=l=>null!=l,j=l=>null!=l&&l>0,U=O(N),V=O(j);function B(l,e,t,n){let i=hl(l),o=hl(e);l==e&&(-1==i?(l*=t,e/=t):(l/=t,e*=t));let s=10==t?dl:pl,r=1==o?ul:sl,u=(1==i?sl:ul)(s(ol(l))),a=r(s(ol(e))),f=cl(t,u),c=cl(t,a);return 10==t&&(0>u&&(f=Al(f,-u)),0>a&&(c=Al(c,-a))),n||2==t?(l=f*i,e=c*o):(l=Pl(l,f),e=Dl(e,c)),[l,e]}function $(l,e,t,n){let i=B(l,e,t,n);return 0==l&&(i[0]=0),0==e&&(i[1]=0),i}const J=.1,q={mode:3,pad:J},K={pad:0,soft:null,mode:0},X={min:K,max:K};function Z(l,e,t,n){return Ol(t)?ll(l,e,t):(K.pad=t,K.soft=n?0:null,K.mode=n?3:0,ll(l,e,X))}function Q(l,e){return null==l?e:l}function ll(l,e,t){let n=t.min,i=t.max,o=Q(n.pad,0),s=Q(i.pad,0),r=Q(n.hard,-gl),u=Q(i.hard,gl),a=Q(n.soft,gl),f=Q(i.soft,-gl),c=Q(n.mode,0),h=Q(i.mode,0),d=e-l,p=dl(d),m=fl(ol(l),ol(e)),g=dl(m),x=ol(g-p);(1e-24>d||x>10)&&(d=0,0!=l&&0!=e||(d=1e-24,2==c&&a!=gl&&(o=0),2==h&&f!=-gl&&(s=0)));let w=d||m||1e3,_=dl(w),b=cl(10,sl(_)),v=Al(Pl(l-w*(0==d?0==l?.1:1:o),b/10),24),k=a>l||1!=c&&(3!=c||v>a)&&(2!=c||a>v)?gl:a,y=fl(r,k>v&&l>=k?k:al(k,v)),M=Al(Dl(e+w*(0==d?0==e?.1:1:s),b/10),24),S=e>f||1!=h&&(3!=h||f>M)&&(2!=h||M>f)?-gl:f,T=al(u,M>S&&S>=e?S:fl(S,M));return y==T&&0==y&&(T=100),[y,T]}const el=new Intl.NumberFormat(_?k.language:\"en-US\"),tl=l=>el.format(l),nl=Math,il=nl.PI,ol=nl.abs,sl=nl.floor,rl=nl.round,ul=nl.ceil,al=nl.min,fl=nl.max,cl=nl.pow,hl=nl.sign,dl=nl.log10,pl=nl.log2,ml=(l,e=1)=>nl.asinh(l/e),gl=1/0;function xl(l){return 1+(0|dl((l^l>>31)-(l>>31)))}function wl(l,e,t){return al(fl(l,e),t)}function _l(l){return\"function\"==typeof l}function bl(l){return _l(l)?l:()=>l}const vl=l=>l,kl=(l,e)=>e,yl=()=>null,Ml=()=>!0,Sl=(l,e)=>l==e,Tl=/\\.\\d*?(?=9{6,}|0{6,})/gm,El=l=>{if(Il(l)||Wl.has(l))return l;const e=\"\"+l,t=e.match(Tl);if(null==t)return l;let n=t[0].length-1;if(-1!=e.indexOf(\"e-\")){let[l,t]=e.split(\"e\");return+`${El(l)}e${t}`}return Al(l,n)};function zl(l,e){return El(Al(El(l/e))*e)}function Dl(l,e){return El(ul(El(l/e))*e)}function Pl(l,e){return El(sl(El(l/e))*e)}function Al(l,e=0){if(Il(l))return l;let t=10**e;return rl(l*t*(1+Number.EPSILON))/t}const Wl=new Map;function Yl(l){return((\"\"+l).split(\".\")[1]||\"\").length}function Cl(l,e,t,n){let i=[],o=n.map(Yl);for(let s=e;t>s;s++){let e=ol(s),t=Al(cl(l,s),e);for(let r=0;n.length>r;r++){let u=10==l?+`${n[r]}e${s}`:n[r]*t,a=(0>s?e:0)+(o[r]>s?o[r]:0),f=10==l?u:Al(u,a);i.push(f),Wl.set(f,a)}}return i}const Hl={},Fl=[],Rl=[null,null],Gl=Array.isArray,Il=Number.isInteger;function Ll(l){return\"string\"==typeof l}function Ol(l){let e=!1;if(null!=l){let t=l.constructor;e=null==t||t==Object}return e}function Nl(l){return null!=l&&\"object\"==typeof l}const jl=Object.getPrototypeOf(Uint8Array),Ul=\"__proto__\";function Vl(l,e=Ol){let t;if(Gl(l)){let n=l.find((l=>null!=l));if(Gl(n)||e(n)){t=Array(l.length);for(let n=0;l.length>n;n++)t[n]=Vl(l[n],e)}else t=l.slice()}else if(l instanceof jl)t=l.slice();else if(e(l)){t={};for(let n in l)n!=Ul&&(t[n]=Vl(l[n],e))}else t=l;return t}function Bl(l){let e=arguments;for(let t=1;e.length>t;t++){let n=e[t];for(let e in n)e!=Ul&&(Ol(l[e])?Bl(l[e],Vl(n[e])):l[e]=Vl(n[e]))}return l}function $l(l,e,t){for(let n,i=0,o=-1;e.length>i;i++){let s=e[i];if(s>o){for(n=s-1;n>=0&&null==l[n];)l[n--]=null;for(n=s+1;t>n&&null==l[n];)l[o=n++]=null}}}const Jl=\"undefined\"==typeof queueMicrotask?l=>Promise.resolve().then(l):queueMicrotask,ql=[\"January\",\"February\",\"March\",\"April\",\"May\",\"June\",\"July\",\"August\",\"September\",\"October\",\"November\",\"December\"],Kl=[\"Sunday\",\"Monday\",\"Tuesday\",\"Wednesday\",\"Thursday\",\"Friday\",\"Saturday\"];function Xl(l){return l.slice(0,3)}const Zl=Kl.map(Xl),Ql=ql.map(Xl),le={MMMM:ql,MMM:Ql,WWWW:Kl,WWW:Zl};function ee(l){return(10>l?\"0\":\"\")+l}const te={YYYY:l=>l.getFullYear(),YY:l=>(l.getFullYear()+\"\").slice(2),MMMM:(l,e)=>e.MMMM[l.getMonth()],MMM:(l,e)=>e.MMM[l.getMonth()],MM:l=>ee(l.getMonth()+1),M:l=>l.getMonth()+1,DD:l=>ee(l.getDate()),D:l=>l.getDate(),WWWW:(l,e)=>e.WWWW[l.getDay()],WWW:(l,e)=>e.WWW[l.getDay()],HH:l=>ee(l.getHours()),H:l=>l.getHours(),h:l=>{let e=l.getHours();return 0==e?12:e>12?e-12:e},AA:l=>12>l.getHours()?\"AM\":\"PM\",aa:l=>12>l.getHours()?\"am\":\"pm\",a:l=>12>l.getHours()?\"a\":\"p\",mm:l=>ee(l.getMinutes()),m:l=>l.getMinutes(),ss:l=>ee(l.getSeconds()),s:l=>l.getSeconds(),fff:l=>function(l){return(10>l?\"00\":100>l?\"0\":\"\")+l}(l.getMilliseconds())};function ne(l,e){e=e||le;let t,n=[],i=/\\{([a-z]+)\\}|[^{]+/gi;for(;t=i.exec(l);)n.push(\"{\"==t[0][0]?te[t[1]]:t[0]);return l=>{let t=\"\";for(let i=0;n.length>i;i++)t+=\"string\"==typeof n[i]?n[i]:n[i](l,e);return t}}const ie=(new Intl.DateTimeFormat).resolvedOptions().timeZone,oe=l=>l%1==0,se=[1,2,2.5,5],re=Cl(10,-32,0,se),ue=Cl(10,0,32,se),ae=ue.filter(oe),fe=re.concat(ue),ce=\"{YYYY}\",he=\"\\n\"+ce,de=\"{M}/{D}\",pe=\"\\n\"+de,me=pe+\"/{YY}\",ge=\"{aa}\",xe=\"{h}:{mm}\"+ge,we=\"\\n\"+xe,_e=\":{ss}\",be=null;function ve(l){let e=1e3*l,t=60*e,n=60*t,i=24*n,o=30*i,s=365*i;return[(1==l?Cl(10,0,3,se).filter(oe):Cl(10,-3,0,se)).concat([e,5*e,10*e,15*e,30*e,t,5*t,10*t,15*t,30*t,n,2*n,3*n,4*n,6*n,8*n,12*n,i,2*i,3*i,4*i,5*i,6*i,7*i,8*i,9*i,10*i,15*i,o,2*o,3*o,4*o,6*o,s,2*s,5*s,10*s,25*s,50*s,100*s]),[[s,ce,be,be,be,be,be,be,1],[28*i,\"{MMM}\",he,be,be,be,be,be,1],[i,de,he,be,be,be,be,be,1],[n,\"{h}\"+ge,me,be,pe,be,be,be,1],[t,xe,me,be,pe,be,be,be,1],[e,_e,me+\" \"+xe,be,pe+\" \"+xe,be,we,be,1],[l,_e+\".{fff}\",me+\" \"+xe,be,pe+\" \"+xe,be,we,be,1]],function(e){return(r,u,a,f,c,h)=>{let d=[],p=c>=s,m=c>=o&&s>c,g=e(a),x=Al(g*l,3),w=Pe(g.getFullYear(),p?0:g.getMonth(),m||p?1:g.getDate()),_=Al(w*l,3);if(m||p){let t=m?c/o:0,n=p?c/s:0,i=x==_?x:Al(Pe(w.getFullYear()+n,w.getMonth()+t,1)*l,3),r=new Date(rl(i/l)),u=r.getFullYear(),a=r.getMonth();for(let o=0;f>=i;o++){let s=Pe(u+n*o,a+t*o,1),r=s-e(Al(s*l,3));i=Al((+s+r)*l,3),i>f||d.push(i)}}else{let o=i>c?c:i,s=_+(sl(a)-sl(x))+Dl(x-_,o);d.push(s);let p=e(s),m=p.getHours()+p.getMinutes()/t+p.getSeconds()/n,g=c/n,w=h/r.axes[u]._space;for(;s=Al(s+c,1==l?0:3),f>=s;)if(g>1){let l=sl(Al(m+g,6))%24,t=e(s).getHours()-l;t>1&&(t=-1),s-=t*n,m=(m+g)%24,.7>Al((s-d[d.length-1])/c,3)*w||d.push(s)}else d.push(s)}return d}}]}const[ke,ye,Me]=ve(1),[Se,Te,Ee]=ve(.001);function ze(l,e){return l.map((l=>l.map(((t,n)=>0==n||8==n||null==t?t:e(1==n||0==l[8]?t:l[1]+t)))))}function De(l,e){return(t,n,i,o,s)=>{let r,u,a,f,c,h,d=e.find((l=>s>=l[0]))||e[e.length-1];return n.map((e=>{let t=l(e),n=t.getFullYear(),i=t.getMonth(),o=t.getDate(),s=t.getHours(),p=t.getMinutes(),m=t.getSeconds(),g=n!=r&&d[2]||i!=u&&d[3]||o!=a&&d[4]||s!=f&&d[5]||p!=c&&d[6]||m!=h&&d[7]||d[1];return r=n,u=i,a=o,f=s,c=p,h=m,g(t)}))}}function Pe(l,e,t){return new Date(l,e,t)}function Ae(l,e){return e(l)}function We(l,e){return(t,n,i,o)=>null==o?w:e(l(n))}Cl(2,-53,53,[1]);const Ye={show:!0,live:!0,isolate:!1,mount:()=>{},markers:{show:!0,width:2,stroke:function(l,e){let t=l.series[e];return t.width?t.stroke(l,e):t.points.width?t.points.stroke(l,e):null},fill:function(l,e){return l.series[e].fill(l,e)},dash:\"solid\"},idx:null,idxs:null,values:[]},Ce=[0,0];function He(l,e,t,n=!0){return l=>{0==l.button&&(!n||l.target==e)&&t(l)}}function Fe(l,e,t,n=!0){return l=>{(!n||l.target==e)&&t(l)}}const Re={show:!0,x:!0,y:!0,lock:!1,move:function(l,e,t){return Ce[0]=e,Ce[1]=t,Ce},points:{one:!1,show:function(l,e){let i=l.cursor.points,o=D(),s=i.size(l,e);E(o,t,s),E(o,n,s);let r=s/-2;E(o,\"marginLeft\",r),E(o,\"marginTop\",r);let u=i.width(l,e,s);return u&&E(o,\"borderWidth\",u),o},size:function(l,e){return l.series[e].points.size},width:0,stroke:function(l,e){let t=l.series[e].points;return t._stroke||t._fill},fill:function(l,e){let t=l.series[e].points;return t._fill||t._stroke}},bind:{mousedown:He,mouseup:He,click:He,dblclick:He,mousemove:Fe,mouseleave:Fe,mouseenter:Fe},drag:{setScale:!0,x:!0,y:!1,dist:0,uni:null,click:(l,e)=>{e.stopPropagation(),e.stopImmediatePropagation()},_x:!1,_y:!1},focus:{dist:(l,e,t,n,i)=>n-i,prox:-1,bias:0},hover:{skip:[void 0],prox:null,bias:0},left:-10,top:-10,idx:null,dataIdx:null,idxs:null,event:null},Ge={show:!0,stroke:\"rgba(0,0,0,0.07)\",width:2},Ie=Bl({},Ge,{filter:kl}),Le=Bl({},Ie,{size:10}),Oe=Bl({},Ge,{show:!1}),Ne='12px system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, \"Noto Sans\", sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\"',je=\"bold \"+Ne,Ue={show:!0,scale:\"x\",stroke:u,space:50,gap:5,alignTo:1,size:50,labelGap:0,labelSize:30,labelFont:je,side:2,grid:Ie,ticks:Le,border:Oe,font:Ne,lineGap:1.5,rotate:0},Ve={show:!0,scale:\"x\",auto:!1,sorted:1,min:gl,max:-gl,idxs:[]};function Be(l,e){return e.map((l=>null==l?\"\":tl(l)))}function $e(l,e,t,n,i,o,s){let r=[],u=Wl.get(i)||0;for(let l=t=s?t:Al(Dl(t,i),u);n>=l;l=Al(l+i,u))r.push(Object.is(l,-0)?0:l);return r}function Je(l,e,t,n,i){const o=[],s=l.scales[l.axes[e].scale].log,r=sl((10==s?dl:pl)(t));i=cl(s,r),10==s&&(i=fe[L(i,fe)]);let u=t,a=i*s;10==s&&(a=fe[L(a,fe)]);do{o.push(u),u+=i,10!=s||Wl.has(u)||(u=Al(u,Wl.get(i))),a>u||(a=(i=u)*s,10==s&&(a=fe[L(a,fe)]))}while(n>=u);return o}function qe(l,e,t,n,i){let o=l.scales[l.axes[e].scale].asinh,s=n>o?Je(l,e,fl(o,t),n,i):[o],r=0>n||t>0?[]:[0];return(-o>t?Je(l,e,fl(o,-n),-t,i):[o]).reverse().map((l=>-l)).concat(r,s)}const Ke=/./,Xe=/[12357]/,Ze=/[125]/,Qe=/1/,lt=(l,e,t,n)=>l.map(((l,i)=>4==e&&0==l||i%n==0&&t.test(l.toExponential()[0>l?1:0])?l:null));function et(l,e,t){let n=l.axes[t],i=n.scale,o=l.scales[i],s=l.valToPos,r=n._space,u=s(10,i),a=s(9,i)-u<r?s(7,i)-u<r?s(5,i)-u<r?Qe:Ze:Xe:Ke;if(a==Qe){let l=ol(s(1,i)-u);if(r>l)return lt(e.slice().reverse(),o.distr,a,ul(r/l)).reverse()}return lt(e,o.distr,a,1)}function tt(l,e,t){let n=l.axes[t],i=n.scale,o=n._space,s=l.valToPos,r=ol(s(1,i)-s(2,i));return o>r?lt(e.slice().reverse(),3,Ke,ul(o/r)).reverse():e}function nt(l,e,t,n){return null==n?w:null==e?\"\":tl(e)}const it={show:!0,scale:\"y\",stroke:u,space:30,gap:5,alignTo:1,size:50,labelGap:0,labelSize:30,labelFont:je,side:3,grid:Ie,ticks:Le,border:Oe,font:Ne,lineGap:1.5,rotate:0},ot={scale:null,auto:!0,sorted:0,min:gl,max:-gl},st=(l,e,t,n,i)=>i,rt={show:!0,auto:!0,sorted:0,gaps:st,alpha:1,facets:[Bl({},ot,{scale:\"x\"}),Bl({},ot,{scale:\"y\"})]},ut={scale:\"y\",auto:!0,sorted:0,show:!0,spanGaps:!1,gaps:st,alpha:1,points:{show:function(l,e){let{scale:t,idxs:n}=l.series[0],i=l._data[0],o=l.valToPos(i[n[0]],t,!0),s=l.valToPos(i[n[1]],t,!0);return ol(s-o)/(l.series[e].points.space*y)>=n[1]-n[0]},filter:null},values:null,min:gl,max:-gl,idxs:[],path:null,clip:null};function at(l,e,t){return t/10}const ft={time:!0,auto:!0,distr:1,log:10,asinh:1,min:null,max:null,dir:1,ori:0},ct=Bl({},ft,{time:!1,ori:1}),ht={};function dt(l){let e=ht[l];return e||(e={key:l,plots:[],sub(l){e.plots.push(l)},unsub(l){e.plots=e.plots.filter((e=>e!=l))},pub(l,t,n,i,o,s,r){for(let u=0;e.plots.length>u;u++)e.plots[u]!=t&&e.plots[u].pub(l,t,n,i,o,s,r)}},null!=l&&(ht[l]=e)),e}function pt(l,e,t){const n=l.mode,i=l.series[e],o=2==n?l._data[e]:l._data,s=l.scales,r=l.bbox;let u=o[0],a=2==n?o[1]:o[e],f=2==n?s[i.facets[0].scale]:s[l.series[0].scale],c=2==n?s[i.facets[1].scale]:s[i.scale],h=r.left,d=r.top,p=r.width,m=r.height,g=l.valToPosH,x=l.valToPosV;return 0==f.ori?t(i,u,a,f,c,g,x,h,d,p,m,kt,Mt,Tt,zt,Pt):t(i,u,a,f,c,x,g,d,h,m,p,yt,St,Et,Dt,At)}function mt(l,e){let t=0,n=0,i=Q(l.bands,Fl);for(let l=0;i.length>l;l++){let o=i[l];o.series[0]==e?t=o.dir:o.series[1]==e&&(n|=1==o.dir?1:2)}return[t,1==n?-1:2==n?1:3==n?2:0]}function gt(l,e,t,n,i){let o=l.series[e],s=l.scales[2==l.mode?o.facets[1].scale:o.scale];return-1==i?s.min:1==i?s.max:3==s.distr?1==s.dir?s.min:s.max:0}function xt(l,e,t,n,i,o){return pt(l,e,((l,e,s,r,u,a,f,c,h,d,p)=>{let m=l.pxRound;const g=0==r.ori?Mt:St;let x,w;1==r.dir*(0==r.ori?1:-1)?(x=t,w=n):(x=n,w=t);let _=m(a(e[x],r,d,c)),b=m(f(s[x],u,p,h)),v=m(a(e[w],r,d,c)),k=m(f(1==o?u.max:u.min,u,p,h)),y=new Path2D(i);return g(y,v,k),g(y,_,k),g(y,_,b),y}))}function wt(l,e,t,n,i,o){let s=null;if(l.length>0){s=new Path2D;const r=0==e?Tt:Et;let u=t;for(let e=0;l.length>e;e++){let t=l[e];if(t[1]>t[0]){let l=t[0]-u;l>0&&r(s,u,n,l,n+o),u=t[1]}}let a=t+i-u,f=10;a>0&&r(s,u,n-f/2,a,n+o+f)}return s}function _t(l,e,t,n,i,o,s){let r=[],u=l.length;for(let a=1==i?t:n;a>=t&&n>=a;a+=i)if(null===e[a]){let f=a,c=a;if(1==i)for(;++a<=n&&null===e[a];)c=a;else for(;--a>=t&&null===e[a];)c=a;let h=o(l[f]),d=c==f?h:o(l[c]),p=f-i;h=s>0||0>p||p>=u?h:o(l[p]);let m=c+i;d=0>s||0>m||m>=u?d:o(l[m]),h>d||r.push([h,d])}return r}function bt(l){return 0==l?vl:1==l?rl:e=>zl(e,l)}function vt(l){let e=0==l?kt:yt,t=0==l?(l,e,t,n,i,o)=>{l.arcTo(e,t,n,i,o)}:(l,e,t,n,i,o)=>{l.arcTo(t,e,i,n,o)},n=0==l?(l,e,t,n,i)=>{l.rect(e,t,n,i)}:(l,e,t,n,i)=>{l.rect(t,e,i,n)};return(l,i,o,s,r,u=0,a=0)=>{0==u&&0==a?n(l,i,o,s,r):(u=al(u,s/2,r/2),a=al(a,s/2,r/2),e(l,i+u,o),t(l,i+s,o,i+s,o+r,u),t(l,i+s,o+r,i,o+r,a),t(l,i,o+r,i,o,a),t(l,i,o,i+s,o,u),l.closePath())}}const kt=(l,e,t)=>{l.moveTo(e,t)},yt=(l,e,t)=>{l.moveTo(t,e)},Mt=(l,e,t)=>{l.lineTo(e,t)},St=(l,e,t)=>{l.lineTo(t,e)},Tt=vt(0),Et=vt(1),zt=(l,e,t,n,i,o)=>{l.arc(e,t,n,i,o)},Dt=(l,e,t,n,i,o)=>{l.arc(t,e,n,i,o)},Pt=(l,e,t,n,i,o,s)=>{l.bezierCurveTo(e,t,n,i,o,s)},At=(l,e,t,n,i,o,s)=>{l.bezierCurveTo(t,e,i,n,s,o)};function Wt(){return(l,e,t,n,i)=>pt(l,e,((e,o,s,r,u,a,f,c,h,d,p)=>{let m,g,{pxRound:x,points:w}=e;0==r.ori?(m=kt,g=zt):(m=yt,g=Dt);const _=Al(w.width*y,3);let b=(w.size-w.width)/2*y,v=Al(2*b,3),k=new Path2D,M=new Path2D,{left:S,top:T,width:E,height:z}=l.bbox;Tt(M,S-v,T-v,E+2*v,z+2*v);const D=l=>{if(null!=s[l]){let e=x(a(o[l],r,d,c)),t=x(f(s[l],u,p,h));m(k,e+b,t),g(k,e,t,b,0,2*il)}};if(i)i.forEach(D);else for(let l=t;n>=l;l++)D(l);return{stroke:_>0?k:null,fill:k,clip:M,flags:3}}))}function Yt(l){return(e,t,n,i,o,s)=>{n!=i&&(o!=n&&s!=n&&l(e,t,n),o!=i&&s!=i&&l(e,t,i),l(e,t,s))}}const Ct=Yt(Mt),Ht=Yt(St);function Ft(l){const e=Q(l?.alignGaps,0);return(l,t,n,i)=>pt(l,t,((o,s,r,u,a,f,c,h,d,p,m)=>{[n,i]=U(r,n,i);let g,x,w=o.pxRound,_=l=>w(f(l,u,p,h)),b=l=>w(c(l,a,m,d));0==u.ori?(g=Mt,x=Ct):(g=St,x=Ht);const v=u.dir*(0==u.ori?1:-1),k={stroke:new Path2D,fill:null,clip:null,band:null,gaps:null,flags:1},y=k.stroke;let M=!1;if(i-n<4*p)for(let l=1==v?n:i;l>=n&&i>=l;l+=v){let e=r[l];null===e?M=!0:null!=e&&g(y,_(s[l]),b(e))}else{let e,t,o,a=e=>l.posToVal(e,u.key,!0),f=null,c=null,h=_(s[1==v?n:i]),d=_(s[n]),p=_(s[i]),m=a(1==v?d+1:p-1);for(let l=1==v?n:i;l>=n&&i>=l;l+=v){let n=s[l],i=(1==v?m>n:n>m)?h:_(n),o=r[l];i==h?null!=o?(t=o,null==f?(g(y,i,b(t)),e=f=c=t):f>t?f=t:t>c&&(c=t)):null===o&&(M=!0):(null!=f&&x(y,h,b(f),b(c),b(e),b(t)),null!=o?(t=o,g(y,i,b(t)),f=c=e=t):(f=c=null,null===o&&(M=!0)),h=i,m=a(h+v))}null!=f&&f!=c&&o!=h&&x(y,h,b(f),b(c),b(e),b(t))}let[S,T]=mt(l,t);if(null!=o.fill||0!=S){let e=k.fill=new Path2D(y),r=b(o.fillTo(l,t,o.min,o.max,S)),u=_(s[n]),a=_(s[i]);-1==v&&([a,u]=[u,a]),g(e,a,r),g(e,u,r)}if(!o.spanGaps){let a=[];M&&a.push(..._t(s,r,n,i,v,_,e)),k.gaps=a=o.gaps(l,t,n,i,a),k.clip=wt(a,u.ori,h,d,p,m)}return 0!=T&&(k.band=2==T?[xt(l,t,n,i,y,-1),xt(l,t,n,i,y,1)]:xt(l,t,n,i,y,T)),k}))}function Rt(l,e,t,n,i,o,s=gl){if(l.length>1){let r=null;for(let u=0,a=1/0;l.length>u;u++)if(void 0!==e[u]){if(null!=r){let e=ol(l[u]-l[r]);a>e&&(a=e,s=ol(t(l[u],n,i,o)-t(l[r],n,i,o)))}r=u}}return s}function Gt(l,e,t,n,i){const o=l.length;if(2>o)return null;const s=new Path2D;if(t(s,l[0],e[0]),2==o)n(s,l[1],e[1]);else{let t=Array(o),n=Array(o-1),r=Array(o-1),u=Array(o-1);for(let t=0;o-1>t;t++)r[t]=e[t+1]-e[t],u[t]=l[t+1]-l[t],n[t]=r[t]/u[t];t[0]=n[0];for(let l=1;o-1>l;l++)0===n[l]||0===n[l-1]||n[l-1]>0!=n[l]>0?t[l]=0:(t[l]=3*(u[l-1]+u[l])/((2*u[l]+u[l-1])/n[l-1]+(u[l]+2*u[l-1])/n[l]),isFinite(t[l])||(t[l]=0));t[o-1]=n[o-2];for(let n=0;o-1>n;n++)i(s,l[n]+u[n]/3,e[n]+t[n]*u[n]/3,l[n+1]-u[n]/3,e[n+1]-t[n+1]*u[n]/3,l[n+1],e[n+1])}return s}const It=new Set;function Lt(){for(let l of It)l.syncRect(!0)}_&&(G(\"resize\",v,Lt),G(\"scroll\",v,Lt,!0),G(x,v,(()=>{en.pxRatio=y})));const Ot=Ft(),Nt=Wt();function jt(l,e,t,n){return(n?[l[0],l[1]].concat(l.slice(2)):[l[0]].concat(l.slice(1))).map(((l,n)=>Ut(l,n,e,t)))}function Ut(l,e,t,n){return Bl({},0==e?t:n,l)}function Vt(l,e,t){return null==e?Rl:[e,t]}const Bt=Vt;function $t(l,e,t){return null==e?Rl:Z(e,t,J,!0)}function Jt(l,e,t,n){return null==e?Rl:B(e,t,l.scales[n].log,!1)}const qt=Jt;function Kt(l,e,t,n){return null==e?Rl:$(e,t,l.scales[n].log,!1)}const Xt=Kt;function Zt(l,e,t,n,i){let o=fl(xl(l),xl(e)),s=e-l,r=L(i/n*s,t);do{let l=t[r],e=n*l/s;if(e>=i&&17>=o+(5>l?Wl.get(l):0))return[l,e]}while(++r<t.length);return[0,0]}function Qt(l){let e,t;return[l=l.replace(/(\\d+)px/,((l,n)=>(e=rl((t=+n)*y))+\"px\")),e,t]}function ln(l){l.show&&[l.font,l.labelFont].forEach((l=>{let e=Al(l[2]*y,1);l[0]=l[0].replace(/[0-9.]+px/,e+\"px\"),l[1]=e}))}function en(u,g,_){const k={mode:Q(u.mode,1)},M=k.mode;function P(l,e,t,n){let i=e.valToPct(l);return n+t*(-1==e.dir?1-i:i)}function W(l,e,t,n){let i=e.valToPct(l);return n+t*(-1==e.dir?i:1-i)}function C(l,e,t,n){return 0==e.ori?P(l,e,t,n):W(l,e,t,n)}k.valToPosH=P,k.valToPosV=W;let F=!1;k.status=0;const R=k.root=D(\"uplot\");null!=u.id&&(R.id=u.id),S(R,u.class),u.title&&(D(\"u-title\",R).textContent=u.title);const O=z(\"canvas\"),K=k.ctx=O.getContext(\"2d\"),X=D(\"u-wrap\",R);G(\"click\",X,(l=>{l.target===el&&(Nn!=Gn||jn!=In)&&Zn.click(k,l)}),!0);const ll=k.under=D(\"u-under\",X);X.appendChild(O);const el=k.over=D(\"u-over\",X),tl=+Q((u=Vl(u)).pxAlign,1),sl=bt(tl);(u.plugins||[]).forEach((l=>{l.opts&&(u=l.opts(k,u)||u)}));const hl=u.ms||.001,pl=k.series=1==M?jt(u.series||[],Ve,ut,!1):function(l,e){return l.map(((l,t)=>0==t?{}:Bl({},e,l)))}(u.series||[null],rt),xl=k.axes=jt(u.axes||[],Ue,it,!0),vl=k.scales={},Tl=k.bands=u.bands||[];Tl.forEach((l=>{l.fill=bl(l.fill||null),l.dir=Q(l.dir,-1)}));const El=2==M?pl[1].facets[0].scale:pl[0].scale,Dl={axes:function(){for(let l=0;xl.length>l;l++){let e=xl[l];if(!e.show||!e._show)continue;let t,n,u=e.side,a=u%2,f=e.stroke(k,l),c=0==u||3==u?-1:1,[h,d]=e._found;if(null!=e.label){let s=rl((e._lpos+e.labelGap*c)*y);_n(e.labelFont[0],f,\"center\",2==u?i:o),K.save(),1==a?(t=n=0,K.translate(s,rl(lt+st/2)),K.rotate((3==u?-il:il)/2)):(t=rl(Qe+ot/2),n=s);let r=_l(e.label)?e.label(k,l,h,d):e.label;K.fillText(r,t,n),K.restore()}if(0==d)continue;let p=vl[e.scale],m=0==a?ot:st,g=0==a?Qe:lt,x=e._splits,w=2==p.distr?x.map((l=>pn[l])):x,_=2==p.distr?pn[x[1]]-pn[x[0]]:h,b=e.ticks,v=e.border,M=b.show?b.size:0,S=rl(M*y),T=rl((2==e.alignTo?e._size-M-e.gap:e.gap)*y),E=e._rotate*-il/180,z=sl(e._pos*y),D=z+(S+T)*c;n=0==a?D:0,t=1==a?D:0,_n(e.font[0],f,1==e.align?s:2==e.align?r:E>0?s:0>E?r:0==a?\"center\":3==u?r:s,E||1==a?\"middle\":2==u?i:o);let P=e.font[1]*e.lineGap,A=x.map((l=>sl(C(l,p,m,g)))),W=e._values;for(let l=0;W.length>l;l++){let e=W[l];if(null!=e){0==a?t=A[l]:n=A[l],e=\"\"+e;let i=-1==e.indexOf(\"\\n\")?[e]:e.split(/\\n/gm);for(let l=0;i.length>l;l++){let e=i[l];E?(K.save(),K.translate(t,n+l*P),K.rotate(E),K.fillText(e,0,0),K.restore()):K.fillText(e,t,n+l*P)}}}b.show&&zn(A,b.filter(k,w,l,d,_),a,u,z,S,Al(b.width*y,3),b.stroke(k,l),b.dash,b.cap);let Y=e.grid;Y.show&&zn(A,Y.filter(k,w,l,d,_),a,0==a?2:1,0==a?lt:Qe,0==a?st:ot,Al(Y.width*y,3),Y.stroke(k,l),Y.dash,Y.cap),v.show&&zn([z],[1],0==a?1:0,0==a?1:2,1==a?lt:Qe,1==a?st:ot,Al(v.width*y,3),v.stroke(k,l),v.dash,v.cap)}Ci(\"drawAxes\")},series:function(){if(Gt>0){let l=pl.some((l=>l._focus))&&dn!=Tt.alpha;l&&(K.globalAlpha=dn=Tt.alpha),pl.forEach(((l,e)=>{if(e>0&&l.show&&(kn(e,!1),kn(e,!0),null==l._paths)){let t=dn;dn!=l.alpha&&(K.globalAlpha=dn=l.alpha);let n=2==M?[0,g[e][0].length-1]:function(l){let e=wl(Lt-1,0,Gt-1),t=wl(en+1,0,Gt-1);for(;null==l[e]&&e>0;)e--;for(;null==l[t]&&Gt-1>t;)t++;return[e,t]}(g[e]);l._paths=l.paths(k,e,n[0],n[1]),dn!=t&&(K.globalAlpha=dn=t)}})),pl.forEach(((l,e)=>{if(e>0&&l.show){let t=dn;dn!=l.alpha&&(K.globalAlpha=dn=l.alpha),null!=l._paths&&yn(e,!1);{let t=null!=l._paths?l._paths.gaps:null,n=l.points.show(k,e,Lt,en,t),i=l.points.filter(k,e,n,t);(n||i)&&(l.points._paths=l.points.paths(k,e,Lt,en,i),yn(e,!0))}dn!=t&&(K.globalAlpha=dn=t),Ci(\"drawSeries\",e)}})),l&&(K.globalAlpha=dn=1)}}},Pl=(u.drawOrder||[\"axes\",\"series\"]).map((l=>Dl[l]));function Cl(l){const e=3==l.distr?e=>dl(e>0?e:l.clamp(k,e,l.min,l.max,l.key)):4==l.distr?e=>ml(e,l.asinh):100==l.distr?e=>l.fwd(e):l=>l;return t=>{let n=e(t),{_min:i,_max:o}=l;return(n-i)/(o-i)}}function Il(l){let e=vl[l];if(null==e){let t=(u.scales||Hl)[l]||Hl;if(null!=t.from){Il(t.from);let e=Bl({},vl[t.from],t,{key:l});e.valToPct=Cl(e),vl[l]=e}else{e=vl[l]=Bl({},l==El?ft:ct,t),e.key=l;let n=e.time,i=e.range,o=Gl(i);if((l!=El||2==M&&!n)&&(!o||null!=i[0]&&null!=i[1]||(i={min:null==i[0]?q:{mode:1,hard:i[0],soft:i[0]},max:null==i[1]?q:{mode:1,hard:i[1],soft:i[1]}},o=!1),!o&&Ol(i))){let l=i;i=(e,t,n)=>null==t?Rl:Z(t,n,l)}e.range=bl(i||(n?Bt:l==El?3==e.distr?qt:4==e.distr?Xt:Vt:3==e.distr?Jt:4==e.distr?Kt:$t)),e.auto=bl(!o&&e.auto),e.clamp=bl(e.clamp||at),e._min=e._max=null,e.valToPct=Cl(e)}}}Il(\"x\"),Il(\"y\"),1==M&&pl.forEach((l=>{Il(l.scale)})),xl.forEach((l=>{Il(l.scale)}));for(let l in u.scales)Il(l);const jl=vl[El],Ul=jl.distr;let $l,ql;0==jl.ori?(S(R,\"u-hz\"),$l=P,ql=W):(S(R,\"u-vt\"),$l=W,ql=P);const Kl={};for(let l in vl){let e=vl[l];null==e.min&&null==e.max||(Kl[l]={min:e.min,max:e.max},e.min=e.max=null)}const Xl=u.tzDate||(l=>new Date(rl(l/hl))),Zl=u.fmtDate||ne,Ql=1==hl?Me(Xl):Ee(Xl),le=De(Xl,ze(1==hl?ye:Te,Zl)),ee=We(Xl,Ae(\"{YYYY}-{MM}-{DD} {h}:{mm}{aa}\",Zl)),te=[],ie=k.legend=Bl({},Ye,u.legend),oe=k.cursor=Bl({},Re,{drag:{y:2==M}},u.cursor),se=ie.show,re=oe.show,ue=ie.markers;let ce,he,de;ie.idxs=te,ue.width=bl(ue.width),ue.dash=bl(ue.dash),ue.stroke=bl(ue.stroke),ue.fill=bl(ue.fill);let pe,me=[],ge=[],xe=!1,we={};if(ie.live){const l=pl[1]?pl[1].values:null;xe=null!=l,pe=xe?l(k,1,0):{_:0};for(let l in pe)we[l]=w}if(se)if(ce=z(\"table\",\"u-legend\",R),de=z(\"tbody\",null,ce),ie.mount(k,ce),xe){he=z(\"thead\",null,ce,de);let l=z(\"tr\",null,he);for(var _e in z(\"th\",null,l),pe)z(\"th\",e,l).textContent=_e}else S(ce,\"u-inline\"),ie.live&&S(ce,\"u-live\");const be={show:!0},ve={show:!1},Pe=new Map;function Ce(l,e,t,n=!0){const i=Pe.get(e)||{},o=oe.bind[l](k,e,t,n);o&&(G(l,e,i[l]=o),Pe.set(e,i))}function He(l,e){const t=Pe.get(e)||{};for(let n in t)null!=l&&n!=l||(I(n,e,t[n]),delete t[n]);null==l&&Pe.delete(e)}let Fe=0,Ge=0,Ie=0,Le=0,Oe=0,Ne=0,je=Oe,Ke=Ne,Xe=Ie,Ze=Le,Qe=0,lt=0,ot=0,st=0;k.bbox={};let ht=!1,pt=!1,mt=!1,xt=!1,wt=!1,_t=!1;function vt(l,e,t){(t||l!=k.width||e!=k.height)&&kt(l,e),An(!1),mt=!0,pt=!0,Jn()}function kt(l,e){k.width=Fe=Ie=l,k.height=Ge=Le=e,Oe=Ne=0,function(){let l=!1,e=!1,t=!1,n=!1;xl.forEach((i=>{if(i.show&&i._show){let{side:o,_size:s}=i,r=s+(null!=i.label?i.labelSize:0);r>0&&(o%2?(Ie-=r,3==o?(Oe+=r,n=!0):t=!0):(Le-=r,0==o?(Ne+=r,l=!0):e=!0))}})),Ct[0]=l,Ct[1]=t,Ct[2]=e,Ct[3]=n,Ie-=Rt[1]+Rt[3],Oe+=Rt[3],Le-=Rt[2]+Rt[0],Ne+=Rt[0]}(),function(){let l=Oe+Ie,e=Ne+Le,t=Oe,n=Ne;function i(i,o){switch(i){case 1:return l+=o,l-o;case 2:return e+=o,e-o;case 3:return t-=o,t+o;case 0:return n-=o,n+o}}xl.forEach((l=>{if(l.show&&l._show){let e=l.side;l._pos=i(e,l._size),null!=l.label&&(l._lpos=i(e,l.labelSize))}}))}();let t=k.bbox;Qe=t.left=zl(Oe*y,.5),lt=t.top=zl(Ne*y,.5),ot=t.width=zl(Ie*y,.5),st=t.height=zl(Le*y,.5)}const yt=3;if(k.setSize=function({width:l,height:e}){vt(l,e)},null==oe.dataIdx){let l=oe.hover,e=l.skip=new Set(l.skip??[]);e.add(void 0);let t=l.prox=bl(l.prox),n=l.bias??=0;oe.dataIdx=(l,i,o,s)=>{if(0==i)return o;let r=o,u=t(l,i,o,s)??gl,a=u>=0&&gl>u,f=0==jl.ori?Ie:Le,c=oe.left,h=g[0],d=g[i];if(e.has(d[o])){r=null;let l,t=null,i=null;if(0==n||-1==n)for(l=o;null==t&&l-- >0;)e.has(d[l])||(t=l);if(0==n||1==n)for(l=o;null==i&&l++<d.length;)e.has(d[l])||(i=l);if(null!=t||null!=i)if(a){let l=c-(null==t?-1/0:$l(h[t],jl,f,0)),e=(null==i?1/0:$l(h[i],jl,f,0))-c;l>e?e>u||(r=i):l>u||(r=t)}else r=null==i?t:null==t||o-t>i-o?i:t}else a&&ol(c-$l(h[o],jl,f,0))>u&&(r=null);return r}}const Mt=l=>{oe.event=l};oe.idxs=te,oe._lock=!1;let St=oe.points;St.show=bl(St.show),St.size=bl(St.size),St.stroke=bl(St.stroke),St.width=bl(St.width),St.fill=bl(St.fill);const Tt=k.focus=Bl({},u.focus||{alpha:.3},oe.focus),Et=Tt.prox>=0,zt=Et&&St.one;let Dt=[],Pt=[],At=[];function Wt(l,e){let t=St.show(k,e);if(t instanceof HTMLElement)return S(t,\"u-cursor-pt\"),S(t,l.class),A(t,-10,-10,Ie,Le),el.insertBefore(t,Dt[e]),t}function Yt(t,n){if(1==M||n>0){let l=1==M&&vl[t.scale].time,e=t.value;t.value=l?Ll(e)?We(Xl,Ae(e,Zl)):e||ee:e||nt,t.label=t.label||(l?\"Time\":\"Value\")}if(zt||n>0){t.width=null==t.width?1:t.width,t.paths=t.paths||Ot||yl,t.fillTo=bl(t.fillTo||gt),t.pxAlign=+Q(t.pxAlign,tl),t.pxRound=bt(t.pxAlign),t.stroke=bl(t.stroke||null),t.fill=bl(t.fill||null),t._stroke=t._fill=t._paths=t._focus=null;let l=function(l){return Al(1*(3+2*(l||1)),3)}(fl(1,t.width)),e=t.points=Bl({},{size:l,width:fl(1,.2*l),stroke:t.stroke,space:2*l,paths:Nt,_stroke:null,_fill:null},t.points);e.show=bl(e.show),e.filter=bl(e.filter),e.fill=bl(e.fill),e.stroke=bl(e.stroke),e.paths=bl(e.paths),e.pxAlign=t.pxAlign}if(se){let i=function(t,n){if(0==n&&(xe||!ie.live||2==M))return Rl;let i=[],o=z(\"tr\",\"u-series\",de,de.childNodes[n]);S(o,t.class),t.show||S(o,l);let s=z(\"th\",null,o);if(ue.show){let l=D(\"u-marker\",s);if(n>0){let e=ue.width(k,n);e&&(l.style.border=e+\"px \"+ue.dash(k,n)+\" \"+ue.stroke(k,n)),l.style.background=ue.fill(k,n)}}let r=D(e,s);for(var u in t.label instanceof HTMLElement?r.appendChild(t.label):r.textContent=t.label,n>0&&(ue.show||(r.style.color=t.width>0?ue.stroke(k,n):ue.fill(k,n)),Ce(\"click\",s,(l=>{if(oe._lock)return;Mt(l);let e=pl.indexOf(t);if((l.ctrlKey||l.metaKey)!=ie.isolate){let l=pl.some(((l,t)=>t>0&&t!=e&&l.show));pl.forEach(((t,n)=>{n>0&&oi(n,l?n==e?be:ve:be,!0,Fi.setSeries)}))}else oi(e,{show:!t.show},!0,Fi.setSeries)}),!1),Et&&Ce(d,s,(l=>{oe._lock||(Mt(l),oi(pl.indexOf(t),ai,!0,Fi.setSeries))}),!1)),pe){let l=z(\"td\",\"u-value\",o);l.textContent=\"--\",i.push(l)}return[o,i]}(t,n);me.splice(n,0,i[0]),ge.splice(n,0,i[1]),ie.values.push(null)}if(re){te.splice(n,0,null);let l=null;zt?0==n&&(l=Wt(t,n)):n>0&&(l=Wt(t,n)),Dt.splice(n,0,l),Pt.splice(n,0,0),At.splice(n,0,0)}Ci(\"addSeries\",n)}k.addSeries=function(l,e){e=null==e?pl.length:e,l=1==M?Ut(l,e,Ve,ut):Ut(l,e,{},rt),pl.splice(e,0,l),Yt(pl[e],e)},k.delSeries=function(l){if(pl.splice(l,1),se){ie.values.splice(l,1),ge.splice(l,1);let e=me.splice(l,1)[0];He(null,e.firstChild),e.remove()}re&&(te.splice(l,1),Dt.splice(l,1)[0].remove(),Pt.splice(l,1),At.splice(l,1)),Ci(\"delSeries\",l)};const Ct=[!1,!1,!1,!1];function Ht(l,e,t){let[n,i,o,s]=t,r=e%2,u=0;return 0==r&&(s||i)&&(u=0==e&&!n||2==e&&!o?rl(Ue.size/3):0),1==r&&(n||o)&&(u=1==e&&!i||3==e&&!s?rl(it.size/2):0),u}const Ft=k.padding=(u.padding||[Ht,Ht,Ht,Ht]).map((l=>bl(Q(l,Ht)))),Rt=k._padding=Ft.map(((l,e)=>l(k,e,Ct,0)));let Gt,Lt=null,en=null;const tn=1==M?pl[0].idxs:null;let nn,on,sn,rn,un,an,fn,cn,hn,dn,pn=null,mn=!1;function gn(l,e){if(k.data=k._data=g=null==l?[]:l,2==M){Gt=0;for(let l=1;pl.length>l;l++)Gt+=g[l][0].length}else{0==g.length&&(k.data=k._data=g=[[]]),pn=g[0],Gt=pn.length;let l=g;if(2==Ul){l=g.slice();let e=l[0]=Array(Gt);for(let l=0;Gt>l;l++)e[l]=l}k._data=g=l}if(An(!0),Ci(\"setData\"),2==Ul&&(mt=!0),!1!==e){let l=jl;l.auto(k,mn)?xn():ii(El,l.min,l.max),xt=xt||oe.left>=0,_t=!0,Jn()}}function xn(){let l,e;mn=!0,1==M&&(Gt>0?(Lt=tn[0]=0,en=tn[1]=Gt-1,l=g[0][Lt],e=g[0][en],2==Ul?(l=Lt,e=en):l==e&&(3==Ul?[l,e]=B(l,l,jl.log,!1):4==Ul?[l,e]=$(l,l,jl.log,!1):jl.time?e=l+rl(86400/hl):[l,e]=Z(l,e,J,!0))):(Lt=tn[0]=l=null,en=tn[1]=e=null)),ii(El,l,e)}function wn(l,e,t,n,i,o){l??=a,t??=Fl,n??=\"butt\",i??=a,o??=\"round\",l!=nn&&(K.strokeStyle=nn=l),i!=on&&(K.fillStyle=on=i),e!=sn&&(K.lineWidth=sn=e),o!=un&&(K.lineJoin=un=o),n!=an&&(K.lineCap=an=n),t!=rn&&K.setLineDash(rn=t)}function _n(l,e,t,n){e!=on&&(K.fillStyle=on=e),l!=fn&&(K.font=fn=l),t!=cn&&(K.textAlign=cn=t),n!=hn&&(K.textBaseline=hn=n)}function bn(l,e,t,n,i=0){if(n.length>0&&l.auto(k,mn)&&(null==e||null==e.min)){let e=Q(Lt,0),o=Q(en,n.length-1),s=null==t.min?function(l,e,t,n=0,i=!1){let o=i?V:U,s=i?j:N;[e,t]=o(l,e,t);let r=l[e],u=l[e];if(e>-1)if(1==n)r=l[e],u=l[t];else if(-1==n)r=l[t],u=l[e];else for(let n=e;t>=n;n++){let e=l[n];s(e)&&(r>e?r=e:e>u&&(u=e))}return[r??gl,u??-gl]}(n,e,o,i,3==l.distr):[t.min,t.max];l.min=al(l.min,t.min=s[0]),l.max=fl(l.max,t.max=s[1])}}k.setData=gn;const vn={min:null,max:null};function kn(l,e){let t=e?pl[l].points:pl[l];t._stroke=t.stroke(k,l),t._fill=t.fill(k,l)}function yn(l,e){let t=e?pl[l].points:pl[l],{stroke:n,fill:i,clip:o,flags:s,_stroke:r=t._stroke,_fill:u=t._fill,_width:a=t.width}=t._paths;a=Al(a*y,3);let f=null,c=a%2/2;e&&null==u&&(u=a>0?\"#fff\":r);let h=1==t.pxAlign&&c>0;if(h&&K.translate(c,c),!e){let l=Qe-a/2,e=lt-a/2,t=ot+a,n=st+a;f=new Path2D,f.rect(l,e,t,n)}e?Sn(r,a,t.dash,t.cap,u,n,i,s,o):function(l,e,t,n,i,o,s,r,u,a,f){let c=!1;0!=u&&Tl.forEach(((h,d)=>{if(h.series[0]==l){let l,p=pl[h.series[1]],m=g[h.series[1]],x=(p._paths||Hl).band;Gl(x)&&(x=1==h.dir?x[0]:x[1]);let w=null;p.show&&x&&function(l,e,t){for(e=Q(e,0),t=Q(t,l.length-1);t>=e;){if(null!=l[e])return!0;e++}return!1}(m,Lt,en)?(w=h.fill(k,d)||o,l=p._paths.clip):x=null,Sn(e,t,n,i,w,s,r,u,a,f,l,x),c=!0}})),c||Sn(e,t,n,i,o,s,r,u,a,f)}(l,r,a,t.dash,t.cap,u,n,i,s,f,o),h&&K.translate(-c,-c)}const Mn=3;function Sn(l,e,t,n,i,o,s,r,u,a,f,c){wn(l,e,t,n,i),(u||a||c)&&(K.save(),u&&K.clip(u),a&&K.clip(a)),c?(r&Mn)==Mn?(K.clip(c),f&&K.clip(f),En(i,s),Tn(l,o,e)):2&r?(En(i,s),K.clip(c),Tn(l,o,e)):1&r&&(K.save(),K.clip(c),f&&K.clip(f),En(i,s),K.restore(),Tn(l,o,e)):(En(i,s),Tn(l,o,e)),(u||a||c)&&K.restore()}function Tn(l,e,t){t>0&&(e instanceof Map?e.forEach(((l,e)=>{K.strokeStyle=nn=e,K.stroke(l)})):null!=e&&l&&K.stroke(e))}function En(l,e){e instanceof Map?e.forEach(((l,e)=>{K.fillStyle=on=e,K.fill(l)})):null!=e&&l&&K.fill(e)}function zn(l,e,t,n,i,o,s,r,u,a){let f=s%2/2;1==tl&&K.translate(f,f),wn(r,s,u,a,r),K.beginPath();let c,h,d,p,m=i+(0==n||3==n?-o:o);0==t?(h=i,p=m):(c=i,d=m);for(let n=0;l.length>n;n++)null!=e[n]&&(0==t?c=d=l[n]:h=p=l[n],K.moveTo(c,h),K.lineTo(d,p));K.stroke(),1==tl&&K.translate(-f,-f)}function Dn(l){let e=!0;return xl.forEach(((t,n)=>{if(!t.show)return;let i=vl[t.scale];if(null==i.min)return void(t._show&&(e=!1,t._show=!1,An(!1)));t._show||(e=!1,t._show=!0,An(!1));let o=t.side,s=o%2,{min:r,max:u}=i,[a,f]=function(l,e,t,n){let i,o=xl[l];if(n>0){let s=o._space=o.space(k,l,e,t,n);i=Zt(e,t,o._incrs=o.incrs(k,l,e,t,n,s),n,s)}else i=[0,0];return o._found=i}(n,r,u,0==s?Ie:Le);if(0==f)return;let c=t._splits=t.splits(k,n,r,u,a,f,2==i.distr),h=2==i.distr?c.map((l=>pn[l])):c,d=2==i.distr?pn[c[1]]-pn[c[0]]:a,p=t._values=t.values(k,t.filter(k,h,n,f,d),n,f,d);t._rotate=2==o?t.rotate(k,p,n,f):0;let m=t._size;t._size=ul(t.size(k,p,n,l)),null!=m&&t._size!=m&&(e=!1)})),e}function Pn(l){let e=!0;return Ft.forEach(((t,n)=>{let i=t(k,n,Ct,l);i!=Rt[n]&&(e=!1),Rt[n]=i})),e}function An(l){pl.forEach(((e,t)=>{t>0&&(e._paths=null,l&&(1==M?(e.min=null,e.max=null):e.facets.forEach((l=>{l.min=null,l.max=null}))))}))}let Wn,Yn,Cn,Hn,Fn,Rn,Gn,In,Ln,On,Nn,jn,Un=!1,Vn=!1,Bn=[];function $n(){Vn=!1;for(let l=0;Bn.length>l;l++)Ci(...Bn[l]);Bn.length=0}function Jn(){Un||(Jl(qn),Un=!0)}function qn(){if(ht&&(function(){for(let l in vl){let e=vl[l];null==Kl[l]&&(null==e.min||null!=Kl[El]&&e.auto(k,mn))&&(Kl[l]=vn)}for(let l in vl){let e=vl[l];null==Kl[l]&&null!=e.from&&null!=Kl[e.from]&&(Kl[l]=vn)}null!=Kl[El]&&An(!0);let l={};for(let e in Kl){let t=Kl[e];if(null!=t){let n=l[e]=Vl(vl[e],Nl);if(null!=t.min)Bl(n,t);else if(e!=El||2==M)if(0==Gt&&null==n.from){let l=n.range(k,null,null,e);n.min=l[0],n.max=l[1]}else n.min=gl,n.max=-gl}}if(Gt>0){pl.forEach(((e,t)=>{if(1==M){let n=e.scale,i=Kl[n];if(null==i)return;let o=l[n];if(0==t){let l=o.range(k,o.min,o.max,n);o.min=l[0],o.max=l[1],Lt=L(o.min,g[0]),en=L(o.max,g[0]),en-Lt>1&&(o.min>g[0][Lt]&&Lt++,g[0][en]>o.max&&en--),e.min=pn[Lt],e.max=pn[en]}else e.show&&e.auto&&bn(o,i,e,g[t],e.sorted);e.idxs[0]=Lt,e.idxs[1]=en}else if(t>0&&e.show&&e.auto){let[n,i]=e.facets,o=n.scale,s=i.scale,[r,u]=g[t],a=l[o],f=l[s];null!=a&&bn(a,Kl[o],n,r,n.sorted),null!=f&&bn(f,Kl[s],i,u,i.sorted),e.min=i.min,e.max=i.max}}));for(let e in l){let t=l[e],n=Kl[e];if(null==t.from&&(null==n||null==n.min)){let l=t.range(k,t.min==gl?null:t.min,t.max==-gl?null:t.max,e);t.min=l[0],t.max=l[1]}}}for(let e in l){let t=l[e];if(null!=t.from){let n=l[t.from];if(null==n.min)t.min=t.max=null;else{let l=t.range(k,n.min,n.max,e);t.min=l[0],t.max=l[1]}}}let e={},t=!1;for(let n in l){let i=l[n],o=vl[n];if(o.min!=i.min||o.max!=i.max){o.min=i.min,o.max=i.max;let l=o.distr;o._min=3==l?dl(o.min):4==l?ml(o.min,o.asinh):100==l?o.fwd(o.min):o.min,o._max=3==l?dl(o.max):4==l?ml(o.max,o.asinh):100==l?o.fwd(o.max):o.max,e[n]=t=!0}}if(t){pl.forEach(((l,t)=>{2==M?t>0&&e.y&&(l._paths=null):e[l.scale]&&(l._paths=null)}));for(let l in e)mt=!0,Ci(\"setScale\",l);re&&oe.left>=0&&(xt=_t=!0)}for(let l in Kl)Kl[l]=null}(),ht=!1),mt&&(function(){let l=!1,e=0;for(;!l;){e++;let t=Dn(e),n=Pn(e);l=e==yt||t&&n,l||(kt(k.width,k.height),pt=!0)}}(),mt=!1),pt){if(E(ll,s,Oe),E(ll,i,Ne),E(ll,t,Ie),E(ll,n,Le),E(el,s,Oe),E(el,i,Ne),E(el,t,Ie),E(el,n,Le),E(X,t,Fe),E(X,n,Ge),O.width=rl(Fe*y),O.height=rl(Ge*y),xl.forEach((({_el:e,_show:t,_size:n,_pos:i,side:o})=>{if(null!=e)if(t){let t=o%2==1;E(e,t?\"left\":\"top\",i-(3===o||0===o?n:0)),E(e,t?\"width\":\"height\",n),E(e,t?\"top\":\"left\",t?Ne:Oe),E(e,t?\"height\":\"width\",t?Le:Ie),T(e,l)}else S(e,l)})),nn=on=sn=un=an=fn=cn=hn=rn=null,dn=1,_i(!0),Oe!=je||Ne!=Ke||Ie!=Xe||Le!=Ze){An(!1);let l=Ie/Xe,e=Le/Ze;if(re&&!xt&&oe.left>=0){oe.left*=l,oe.top*=e,Cn&&A(Cn,rl(oe.left),0,Ie,Le),Hn&&A(Hn,0,rl(oe.top),Ie,Le);for(let t=0;Dt.length>t;t++){let n=Dt[t];null!=n&&(Pt[t]*=l,At[t]*=e,A(n,ul(Pt[t]),ul(At[t]),Ie,Le))}}if(ei.show&&!wt&&ei.left>=0&&ei.width>0){ei.left*=l,ei.width*=l,ei.top*=e,ei.height*=e;for(let l in ki)E(ti,l,ei[l])}je=Oe,Ke=Ne,Xe=Ie,Ze=Le}Ci(\"setSize\"),pt=!1}Fe>0&&Ge>0&&(K.clearRect(0,0,O.width,O.height),Ci(\"drawClear\"),Pl.forEach((l=>l())),Ci(\"draw\")),ei.show&&wt&&(ni(ei),wt=!1),re&&xt&&(xi(null,!0,!1),xt=!1),ie.show&&ie.live&&_t&&(mi(),_t=!1),F||(F=!0,k.status=1,Ci(\"ready\")),mn=!1,Un=!1}function Kn(l,e){let t=vl[l];if(null==t.from){if(0==Gt){let n=t.range(k,e.min,e.max,l);e.min=n[0],e.max=n[1]}if(e.min>e.max){let l=e.min;e.min=e.max,e.max=l}if(Gt>1&&null!=e.min&&null!=e.max&&1e-16>e.max-e.min)return;l==El&&2==t.distr&&Gt>0&&(e.min=L(e.min,g[0]),e.max=L(e.max,g[0]),e.min==e.max&&e.max++),Kl[l]=e,ht=!0,Jn()}}k.batch=function(l,e=!1){Un=!0,Vn=e,l(k),qn(),e&&Bn.length>0&&queueMicrotask($n)},k.redraw=(l,e)=>{mt=e||!1,!1!==l?ii(El,jl.min,jl.max):Jn()},k.setScale=Kn;let Xn=!1;const Zn=oe.drag;let Qn=Zn.x,li=Zn.y;re&&(oe.x&&(Wn=D(\"u-cursor-x\",el)),oe.y&&(Yn=D(\"u-cursor-y\",el)),0==jl.ori?(Cn=Wn,Hn=Yn):(Cn=Yn,Hn=Wn),Nn=oe.left,jn=oe.top);const ei=k.select=Bl({show:!0,over:!0,left:0,width:0,top:0,height:0},u.select),ti=ei.show?D(\"u-select\",ei.over?el:ll):null;function ni(l,e){if(ei.show){for(let e in l)ei[e]=l[e],e in ki&&E(ti,e,l[e]);!1!==e&&Ci(\"setSelect\")}}function ii(l,e,t){Kn(l,{min:e,max:t})}function oi(e,t,n,i){null!=t.focus&&function(l){if(l!=ui){let e=null==l,t=1!=Tt.alpha;pl.forEach(((n,i)=>{if(1==M||i>0){let o=e||0==i||i==l;n._focus=e?null:o,t&&function(l,e){pl[l].alpha=e,re&&null!=Dt[l]&&(Dt[l].style.opacity=e),se&&me[l]&&(me[l].style.opacity=e)}(i,o?1:Tt.alpha)}})),ui=l,t&&Jn()}}(e),null!=t.show&&pl.forEach(((n,i)=>{0>=i||e!=i&&null!=e||(n.show=t.show,function(e){if(pl[e].show)se&&T(me[e],l);else if(se&&S(me[e],l),re){let l=zt?Dt[0]:Dt[e];null!=l&&A(l,-10,-10,Ie,Le)}}(i),2==M?(ii(n.facets[0].scale,null,null),ii(n.facets[1].scale,null,null)):ii(n.scale,null,null),Jn())})),!1!==n&&Ci(\"setSeries\",e,t),i&&Ii(\"setSeries\",k,e,t)}let si,ri,ui;k.setSelect=ni,k.setSeries=oi,k.addBand=function(l,e){l.fill=bl(l.fill||null),l.dir=Q(l.dir,-1),Tl.splice(e=null==e?Tl.length:e,0,l)},k.setBand=function(l,e){Bl(Tl[l],e)},k.delBand=function(l){null==l?Tl.length=0:Tl.splice(l,1)};const ai={focus:!0};function fi(l,e,t){let n=vl[e];t&&(l=l/y-(1==n.ori?Ne:Oe));let i=Ie;1==n.ori&&(i=Le,l=i-l),-1==n.dir&&(l=i-l);let o=n._min,s=o+l/i*(n._max-o),r=n.distr;return 3==r?cl(10,s):4==r?((l,e=1)=>nl.sinh(l)*e)(s,n.asinh):100==r?n.bwd(s):s}function ci(l,e){E(ti,s,ei.left=l),E(ti,t,ei.width=e)}function hi(l,e){E(ti,i,ei.top=l),E(ti,n,ei.height=e)}se&&Et&&Ce(p,ce,(l=>{oe._lock||(Mt(l),null!=ui&&oi(null,ai,!0,Fi.setSeries))})),k.valToIdx=l=>L(l,g[0]),k.posToIdx=function(l,e){return L(fi(l,El,e),g[0],Lt,en)},k.posToVal=fi,k.valToPos=(l,e,t)=>0==vl[e].ori?P(l,vl[e],t?ot:Ie,t?Qe:0):W(l,vl[e],t?st:Le,t?lt:0),k.setCursor=(l,e,t)=>{Nn=l.left,jn=l.top,xi(null,e,t)};let di=0==jl.ori?ci:hi,pi=1==jl.ori?ci:hi;function mi(l,e){if(null!=l&&(l.idxs?l.idxs.forEach(((l,e)=>{te[e]=l})):(l=>void 0===l)(l.idx)||te.fill(l.idx),ie.idx=te[0]),se&&ie.live){for(let l=0;pl.length>l;l++)(l>0||1==M&&!xe)&&gi(l,te[l]);!function(){if(se&&ie.live)for(let l=2==M?1:0;pl.length>l;l++){if(0==l&&xe)continue;let e=ie.values[l],t=0;for(let n in e)ge[l][t++].firstChild.nodeValue=e[n]}}()}_t=!1,!1!==e&&Ci(\"setLegend\")}function gi(l,e){let t,n=pl[l],i=0==l&&2==Ul?pn:g[l];xe?t=n.values(k,l,e)??we:(t=n.value(k,null==e?null:i[e],l,e),t=null==t?we:{_:t}),ie.values[l]=t}function xi(l,e,t){let n;Ln=Nn,On=jn,[Nn,jn]=oe.move(k,Nn,jn),oe.left=Nn,oe.top=jn,re&&(Cn&&A(Cn,rl(Nn),0,Ie,Le),Hn&&A(Hn,0,rl(jn),Ie,Le)),si=gl,ri=null;let i=0==jl.ori?Ie:Le,o=1==jl.ori?Ie:Le;if(0>Nn||0==Gt||Lt>en){n=oe.idx=null;for(let l=0;pl.length>l;l++){let e=Dt[l];null!=e&&A(e,-10,-10,Ie,Le)}Et&&oi(null,ai,!0,null==l&&Fi.setSeries),ie.live&&(te.fill(n),_t=!0)}else{let l,e,t;1==M&&(l=0==jl.ori?Nn:jn,e=fi(l,El),n=oe.idx=L(e,g[0],Lt,en),t=$l(g[0][n],jl,i,0));let s=-10,r=-10,u=0,a=0,f=!0,c=\"\",h=\"\";for(let l=2==M?1:0;pl.length>l;l++){let d=pl[l],p=te[l],m=null==p?null:1==M?g[l][p]:g[l][1][p],x=oe.dataIdx(k,l,n,e),w=null==x?null:1==M?g[l][x]:g[l][1][x];if(_t=_t||w!=m||x!=p,te[l]=x,l>0&&d.show){let e=null==x?-10:x==n?t:$l(1==M?g[0][x]:g[l][0][x],jl,i,0),p=null==w?-10:ql(w,1==M?vl[d.scale]:vl[d.facets[1].scale],o,0);if(Et&&null!=w){let e=1==jl.ori?Nn:jn,t=ol(Tt.dist(k,l,x,p,e));if(si>t){let n=Tt.bias;if(0!=n){let i=fi(e,d.scale),o=0>i?-1:1;o!=(0>w?-1:1)||(1==o?1==n?i>w:w>i:1==n?w>i:i>w)||(si=t,ri=l)}else si=t,ri=l}}if(_t||zt){let t,n;0==jl.ori?(t=e,n=p):(t=p,n=e);let i,o,d,m,g,x,w=!0,_=St.bbox;if(null!=_){w=!1;let e=_(k,l);d=e.left,m=e.top,i=e.width,o=e.height}else d=t,m=n,i=o=St.size(k,l);if(x=St.fill(k,l),g=St.stroke(k,l),zt)l!=ri||si>Tt.prox||(s=d,r=m,u=i,a=o,f=w,c=x,h=g);else{let e=Dt[l];null!=e&&(Pt[l]=d,At[l]=m,H(e,i,o,w),Y(e,x,g),A(e,ul(d),ul(m),Ie,Le))}}}}if(zt){let l=Tt.prox;if(_t||(null==ui?l>=si:si>l||ri!=ui)){let l=Dt[0];null!=l&&(Pt[0]=s,At[0]=r,H(l,u,a,f),Y(l,c,h),A(l,ul(s),ul(r),Ie,Le))}}}if(ei.show&&Xn)if(null!=l){let[e,t]=Fi.scales,[n,s]=Fi.match,[r,u]=l.cursor.sync.scales,a=l.cursor.drag;if(Qn=a._x,li=a._y,Qn||li){let a,f,c,h,d,{left:p,top:m,width:g,height:x}=l.select,w=l.scales[r].ori,_=l.posToVal,b=null!=e&&n(e,r),v=null!=t&&s(t,u);b&&Qn?(0==w?(a=p,f=g):(a=m,f=x),c=vl[e],h=$l(_(a,r),c,i,0),d=$l(_(a+f,r),c,i,0),di(al(h,d),ol(d-h))):di(0,i),v&&li?(1==w?(a=p,f=g):(a=m,f=x),c=vl[t],h=ql(_(a,u),c,o,0),d=ql(_(a+f,u),c,o,0),pi(al(h,d),ol(d-h))):pi(0,o)}else yi()}else{let l=ol(Ln-Fn),e=ol(On-Rn);if(1==jl.ori){let t=l;l=e,e=t}Qn=Zn.x&&l>=Zn.dist,li=Zn.y&&e>=Zn.dist;let t,n,s=Zn.uni;null!=s?Qn&&li&&(Qn=l>=s,li=e>=s,Qn||li||(e>l?li=!0:Qn=!0)):Zn.x&&Zn.y&&(Qn||li)&&(Qn=li=!0),Qn&&(0==jl.ori?(t=Gn,n=Nn):(t=In,n=jn),di(al(t,n),ol(n-t)),li||pi(0,o)),li&&(1==jl.ori?(t=Gn,n=Nn):(t=In,n=jn),pi(al(t,n),ol(n-t)),Qn||di(0,i)),Qn||li||(di(0,0),pi(0,0))}if(Zn._x=Qn,Zn._y=li,null==l){if(t){if(null!=Ri){let[l,e]=Fi.scales;Fi.values[0]=null!=l?fi(0==jl.ori?Nn:jn,l):null,Fi.values[1]=null!=e?fi(1==jl.ori?Nn:jn,e):null}Ii(f,k,Nn,jn,Ie,Le,n)}if(Et){let l=t&&Fi.setSeries,e=Tt.prox;null==ui?si>e||oi(ri,ai,!0,l):si>e?oi(null,ai,!0,l):ri!=ui&&oi(ri,ai,!0,l)}}_t&&(ie.idx=n,mi()),!1!==e&&Ci(\"setCursor\")}k.setLegend=mi;let wi=null;function _i(l=!1){l?wi=null:(wi=el.getBoundingClientRect(),Ci(\"syncRect\",wi))}function bi(l,e,t,n,i,o){oe._lock||Xn&&null!=l&&0==l.movementX&&0==l.movementY||(vi(l,e,t,n,i,o,0,!1,null!=l),null!=l?xi(null,!0,!0):xi(e,!0,!1))}function vi(l,e,t,n,i,o,s,r,u){if(null==wi&&_i(!1),Mt(l),null!=l)t=l.clientX-wi.left,n=l.clientY-wi.top;else{if(0>t||0>n)return Nn=-10,void(jn=-10);let[l,s]=Fi.scales,r=e.cursor.sync,[u,a]=r.values,[f,c]=r.scales,[h,d]=Fi.match,p=e.axes[0].side%2==1,m=0==jl.ori?Ie:Le,g=1==jl.ori?Ie:Le,x=p?o:i,w=p?i:o,_=p?n:t,b=p?t:n;if(t=null!=f?h(l,f)?C(u,vl[l],m,0):-10:m*(_/x),n=null!=c?d(s,c)?C(a,vl[s],g,0):-10:g*(b/w),1==jl.ori){let l=t;t=n,n=l}}!u||null!=e&&e.cursor.event.type!=f||(t>1&&Ie-1>t||(t=zl(t,Ie)),n>1&&Le-1>n||(n=zl(n,Le))),r?(Fn=t,Rn=n,[Gn,In]=oe.move(k,t,n)):(Nn=t,jn=n)}Object.defineProperty(k,\"rect\",{get:()=>(null==wi&&_i(!1),wi)});const ki={width:0,height:0,left:0,top:0};function yi(){ni(ki,!1)}let Mi,Si,Ti,Ei;function zi(l,e,t,n,i,o){Xn=!0,Qn=li=Zn._x=Zn._y=!1,vi(l,e,t,n,i,o,0,!0,!1),null!=l&&(Ce(h,b,Di,!1),Ii(c,k,Gn,In,Ie,Le,null));let{left:s,top:r,width:u,height:a}=ei;Mi=s,Si=r,Ti=u,Ei=a}function Di(l,e,t,n,i,o){Xn=Zn._x=Zn._y=!1,vi(l,e,t,n,i,o,0,!1,!0);let{left:s,top:r,width:u,height:a}=ei,f=u>0||a>0,c=Mi!=s||Si!=r||Ti!=u||Ei!=a;if(f&&c&&ni(ei),Zn.setScale&&f&&c){let l=s,e=u,t=r,n=a;if(1==jl.ori&&(l=r,e=a,t=s,n=u),Qn&&ii(El,fi(l,El),fi(l+e,El)),li)for(let l in vl){let e=vl[l];l!=El&&null==e.from&&e.min!=gl&&ii(l,fi(t+n,l),fi(t,l))}yi()}else oe.lock&&(oe._lock=!oe._lock,xi(e,!0,null!=l));null!=l&&(He(h,b),Ii(h,k,Nn,jn,Ie,Le,null))}function Pi(l){oe._lock||(Mt(l),xn(),yi(),null!=l&&Ii(m,k,Nn,jn,Ie,Le,null))}function Ai(){xl.forEach(ln),vt(k.width,k.height,!0)}G(x,v,Ai);const Wi={};Wi.mousedown=zi,Wi.mousemove=bi,Wi.mouseup=Di,Wi.dblclick=Pi,Wi.setSeries=(l,e,t,n)=>{-1!=(t=(0,Fi.match[2])(k,e,t))&&oi(t,n,!0,!1)},re&&(Ce(c,el,zi),Ce(f,el,bi),Ce(d,el,(l=>{Mt(l),_i(!1)})),Ce(p,el,(function(l){if(oe._lock)return;Mt(l);let e=Xn;if(Xn){let l,e,t=!0,n=!0,i=10;0==jl.ori?(l=Qn,e=li):(l=li,e=Qn),l&&e&&(t=i>=Nn||Nn>=Ie-i,n=i>=jn||jn>=Le-i),l&&t&&(Nn=Gn>Nn?0:Ie),e&&n&&(jn=In>jn?0:Le),xi(null,!0,!0),Xn=!1}Nn=-10,jn=-10,te.fill(null),xi(null,!0,!0),e&&(Xn=e)})),Ce(m,el,Pi),It.add(k),k.syncRect=_i);const Yi=k.hooks=u.hooks||{};function Ci(l,e,t){Vn?Bn.push([l,e,t]):l in Yi&&Yi[l].forEach((l=>{l.call(null,k,e,t)}))}(u.plugins||[]).forEach((l=>{for(let e in l.hooks)Yi[e]=(Yi[e]||[]).concat(l.hooks[e])}));const Hi=(l,e,t)=>t,Fi=Bl({key:null,setSeries:!1,filters:{pub:Ml,sub:Ml},scales:[El,pl[1]?pl[1].scale:null],match:[Sl,Sl,Hi],values:[null,null]},oe.sync);2==Fi.match.length&&Fi.match.push(Hi),oe.sync=Fi;const Ri=Fi.key,Gi=dt(Ri);function Ii(l,e,t,n,i,o,s){Fi.filters.pub(l,e,t,n,i,o,s)&&Gi.pub(l,e,t,n,i,o,s)}function Li(){Ci(\"init\",u,g),gn(g||u.data,!1),Kl[El]?Kn(El,Kl[El]):xn(),wt=ei.show&&(ei.width>0||ei.height>0),xt=_t=!0,vt(u.width,u.height)}return Gi.sub(k),k.pub=function(l,e,t,n,i,o,s){Fi.filters.sub(l,e,t,n,i,o,s)&&Wi[l](null,e,t,n,i,o,s)},k.destroy=function(){Gi.unsub(k),It.delete(k),Pe.clear(),I(x,v,Ai),R.remove(),ce?.remove(),Ci(\"destroy\")},pl.forEach(Yt),xl.forEach((function(l,e){if(l._show=l.show,l.show){let t=vl[l.scale];null==t&&(l.scale=l.side%2?pl[1].scale:El,t=vl[l.scale]);let n=t.time;l.size=bl(l.size),l.space=bl(l.space),l.rotate=bl(l.rotate),Gl(l.incrs)&&l.incrs.forEach((l=>{!Wl.has(l)&&Wl.set(l,Yl(l))})),l.incrs=bl(l.incrs||(2==t.distr?ae:n?1==hl?ke:Se:fe)),l.splits=bl(l.splits||(n&&1==t.distr?Ql:3==t.distr?Je:4==t.distr?qe:$e)),l.stroke=bl(l.stroke),l.grid.stroke=bl(l.grid.stroke),l.ticks.stroke=bl(l.ticks.stroke),l.border.stroke=bl(l.border.stroke);let i=l.values;l.values=Gl(i)&&!Gl(i[0])?bl(i):n?Gl(i)?De(Xl,ze(i,Zl)):Ll(i)?function(l,e){let t=ne(e);return(e,n)=>n.map((e=>t(l(e))))}(Xl,i):i||le:i||Be,l.filter=bl(l.filter||(3>t.distr||10!=t.log?3==t.distr&&2==t.log?tt:kl:et)),l.font=Qt(l.font),l.labelFont=Qt(l.labelFont),l._size=l.size(k,null,e,0),l._space=l._rotate=l._incrs=l._found=l._splits=l._values=null,l._size>0&&(Ct[e]=!0,l._el=D(\"u-axis\",X))}})),_?_ instanceof HTMLElement?(_.appendChild(R),Li()):_(k,Li):Li(),k}en.assign=Bl,en.fmtNum=tl,en.rangeNum=Z,en.rangeLog=B,en.rangeAsinh=$,en.orient=pt,en.pxRatio=y,en.join=function(l,e){if(function(l){let e=l[0][0],t=e.length;for(let n=1;l.length>n;n++){let i=l[n][0];if(i.length!=t)return!1;if(i!=e)for(let l=0;t>l;l++)if(i[l]!=e[l])return!1}return!0}(l)){let e=l[0].slice();for(let t=1;l.length>t;t++)e.push(...l[t].slice(1));return function(l,e=100){const t=l.length;if(1>=t)return!0;let n=0,i=t-1;for(;i>=n&&null==l[n];)n++;for(;i>=n&&null==l[i];)i--;if(n>=i)return!0;const o=fl(1,sl((i-n+1)/e));for(let e=l[n],t=n+o;i>=t;t+=o){const n=l[t];if(null!=n){if(e>=n)return!1;e=n}}return!0}(e[0])||(e=function(l){let e=l[0],t=e.length,n=Array(t);for(let l=0;n.length>l;l++)n[l]=l;n.sort(((l,t)=>e[l]-e[t]));let i=[];for(let e=0;l.length>e;e++){let o=l[e],s=Array(t);for(let l=0;t>l;l++)s[l]=o[n[l]];i.push(s)}return i}(e)),e}let t=new Set;for(let e=0;l.length>e;e++){let n=l[e][0],i=n.length;for(let l=0;i>l;l++)t.add(n[l])}let n=[Array.from(t).sort(((l,e)=>l-e))],i=n[0].length,o=new Map;for(let l=0;i>l;l++)o.set(n[0][l],l);for(let t=0;l.length>t;t++){let s=l[t],r=s[0];for(let l=1;s.length>l;l++){let u=s[l],a=Array(i).fill(void 0),f=e?e[t][l]:1,c=[];for(let l=0;u.length>l;l++){let e=u[l],t=o.get(r[l]);null===e?0!=f&&(a[t]=e,2==f&&c.push(t)):a[t]=e}$l(a,c,i),n.push(a)}}return n},en.fmtDate=ne,en.tzDate=function(l,e){let t;return\"UTC\"==e||\"Etc/UTC\"==e?t=new Date(+l+6e4*l.getTimezoneOffset()):e==ie?t=l:(t=new Date(l.toLocaleString(\"en-US\",{timeZone:e})),t.setMilliseconds(l.getMilliseconds())),t},en.sync=dt;{en.addGap=function(l,e,t){let n=l[l.length-1];n&&n[0]==e?n[1]=t:l.push([e,t])},en.clipGaps=wt;let l=en.paths={points:Wt};l.linear=Ft,l.stepped=function(l){const e=Q(l.align,1),t=Q(l.ascDesc,!1),n=Q(l.alignGaps,0),i=Q(l.extend,!1);return(l,o,s,r)=>pt(l,o,((u,a,f,c,h,d,p,m,g,x,w)=>{[s,r]=U(f,s,r);let _=u.pxRound,{left:b,width:v}=l.bbox,k=l=>_(d(l,c,x,m)),M=l=>_(p(l,h,w,g)),S=0==c.ori?Mt:St;const T={stroke:new Path2D,fill:null,clip:null,band:null,gaps:null,flags:1},E=T.stroke,z=c.dir*(0==c.ori?1:-1);let D=M(f[1==z?s:r]),P=k(a[1==z?s:r]),A=P,W=P;i&&-1==e&&(W=b,S(E,W,D)),S(E,P,D);for(let l=1==z?s:r;l>=s&&r>=l;l+=z){let t=f[l];if(null==t)continue;let n=k(a[l]),i=M(t);1==e?S(E,n,D):S(E,A,i),S(E,n,i),D=i,A=n}let Y=A;i&&1==e&&(Y=b+v,S(E,Y,D));let[C,H]=mt(l,o);if(null!=u.fill||0!=C){let e=T.fill=new Path2D(E),t=M(u.fillTo(l,o,u.min,u.max,C));S(e,Y,t),S(e,W,t)}if(!u.spanGaps){let i=[];i.push(..._t(a,f,s,r,z,k,n));let h=u.width*y/2,d=t||1==e?h:-h,p=t||-1==e?-h:h;i.forEach((l=>{l[0]+=d,l[1]+=p})),T.gaps=i=u.gaps(l,o,s,r,i),T.clip=wt(i,c.ori,m,g,x,w)}return 0!=H&&(T.band=2==H?[xt(l,o,s,r,E,-1),xt(l,o,s,r,E,1)]:xt(l,o,s,r,E,H)),T}))},l.bars=function(l){const e=Q((l=l||Hl).size,[.6,gl,1]),t=l.align||0,n=l.gap||0;let i=l.radius;i=null==i?[0,0]:\"number\"==typeof i?[i,0]:i;const o=bl(i),s=1-e[0],r=Q(e[1],gl),u=Q(e[2],1),a=Q(l.disp,Hl),f=Q(l.each,(()=>{})),{fill:c,stroke:h}=a;return(l,e,i,d)=>pt(l,e,((p,m,g,x,w,_,b,v,k,M,S)=>{let T,E,z=p.pxRound,D=t,P=n*y,A=r*y,W=u*y;0==x.ori?[T,E]=o(l,e):[E,T]=o(l,e);const Y=x.dir*(0==x.ori?1:-1);let C,H,F,R=0==x.ori?Tt:Et,G=0==x.ori?f:(l,e,t,n,i,o,s)=>{f(l,e,t,i,n,s,o)},I=Q(l.bands,Fl).find((l=>l.series[0]==e)),L=p.fillTo(l,e,p.min,p.max,null!=I?I.dir:0),O=z(b(L,w,S,k)),N=M,j=z(p.width*y),U=!1,V=null,B=null,$=null,J=null;null==c||0!=j&&null==h||(U=!0,V=c.values(l,e,i,d),B=new Map,new Set(V).forEach((l=>{null!=l&&B.set(l,new Path2D)})),j>0&&($=h.values(l,e,i,d),J=new Map,new Set($).forEach((l=>{null!=l&&J.set(l,new Path2D)}))));let{x0:q,size:K}=a;if(null!=q&&null!=K){D=1,m=q.values(l,e,i,d),2==q.unit&&(m=m.map((e=>l.posToVal(v+e*M,x.key,!0))));let t=K.values(l,e,i,d);H=2==K.unit?t[0]*M:_(t[0],x,M,v)-_(0,x,M,v),N=Rt(m,g,_,x,M,v,N),F=N-H+P}else N=Rt(m,g,_,x,M,v,N),F=N*s+P,H=N-F;1>F&&(F=0),H/2>j||(j=0),5>F&&(z=vl);let X=F>0;H=z(wl(N-F-(X?j:0),W,A)),C=(0==D?H/2:D==Y?0:H)-D*Y*((0==D?P/2:0)+(X?j/2:0));const Z={stroke:null,fill:null,clip:null,band:null,gaps:null,flags:0},ll=U?null:new Path2D;let el=null;if(null!=I)el=l.data[I.series[1]];else{let{y0:t,y1:n}=a;null!=t&&null!=n&&(g=n.values(l,e,i,d),el=t.values(l,e,i,d))}let tl=T*H,nl=E*H;for(let t=1==Y?i:d;t>=i&&d>=t;t+=Y){let n=g[t];if(null==n)continue;if(null!=el){let l=el[t]??0;if(n-l==0)continue;O=b(l,w,S,k)}let i=_(2!=x.distr||null!=a?m[t]:t,x,M,v),o=b(Q(n,L),w,S,k),s=z(i-C),r=z(fl(o,O)),u=z(al(o,O)),f=r-u;if(null!=n){let i=0>n?nl:tl,o=0>n?tl:nl;U?(j>0&&null!=$[t]&&R(J.get($[t]),s,u+sl(j/2),H,fl(0,f-j),i,o),null!=V[t]&&R(B.get(V[t]),s,u+sl(j/2),H,fl(0,f-j),i,o)):R(ll,s,u+sl(j/2),H,fl(0,f-j),i,o),G(l,e,t,s-j/2,u,H+j,f)}}return j>0?Z.stroke=U?J:ll:U||(Z._fill=0==p.width?p._fill:p._stroke??p._fill,Z.width=0),Z.fill=U?B:ll,Z}))},l.spline=function(l){return function(l,e){const t=Q(e?.alignGaps,0);return(e,n,i,o)=>pt(e,n,((s,r,u,a,f,c,h,d,p,m,g)=>{[i,o]=U(u,i,o);let x,w,_,b=s.pxRound,v=l=>b(c(l,a,m,d)),k=l=>b(h(l,f,g,p));0==a.ori?(x=kt,_=Mt,w=Pt):(x=yt,_=St,w=At);const y=a.dir*(0==a.ori?1:-1);let M=v(r[1==y?i:o]),S=M,T=[],E=[];for(let l=1==y?i:o;l>=i&&o>=l;l+=y)if(null!=u[l]){let e=v(r[l]);T.push(S=e),E.push(k(u[l]))}const z={stroke:l(T,E,x,_,w,b),fill:null,clip:null,band:null,gaps:null,flags:1},D=z.stroke;let[P,A]=mt(e,n);if(null!=s.fill||0!=P){let l=z.fill=new Path2D(D),t=k(s.fillTo(e,n,s.min,s.max,P));_(l,S,t),_(l,M,t)}if(!s.spanGaps){let l=[];l.push(..._t(r,u,i,o,y,v,t)),z.gaps=l=s.gaps(e,n,i,o,l),z.clip=wt(l,a.ori,d,p,m,g)}return 0!=A&&(z.band=2==A?[xt(e,n,i,o,D,-1),xt(e,n,i,o,D,1)]:xt(e,n,i,o,D,A)),z}))}(Gt,l)}}return en}();\n";

let powermeshUPlot = null;

function loadPowermeshUPlot() {
  if (powermeshUPlot) return powermeshUPlot;
  let uPlotNavigator = typeof navigator !== "undefined" ? navigator : undefined;
  if (uPlotNavigator?.language) {
    try {
      new Intl.NumberFormat(uPlotNavigator.language);
    } catch {
      uPlotNavigator = { language: "en-US" };
    }
  }
  const run = new Function("window", "document", "navigator", "globalThis", POWMESH_UPPLOT_SOURCE + "; return uPlot;");
  powermeshUPlot = run(
    typeof window !== "undefined" ? window : globalThis,
    typeof document !== "undefined" ? document : null,
    uPlotNavigator,
    globalThis
  );
  if (typeof globalThis !== "undefined") globalThis.uPlot = powermeshUPlot;
  return powermeshUPlot;
}

function renderHistoryChart(container, geometry, series, description, previous, hass) {
  geometry.widgetHass = hass;
  if (typeof HTMLCanvasElement === "undefined") {
    return renderHistoryChartSvg(container, geometry, description);
  }
  const plot = document.createElement("powermesh-history-plot");
  plot.geometry = geometry;
  plot.description = description;
  plot.settings = previous?.settings;
  container.append(plot);
  return container;
}
export function alignedHistoryData(geometry) {
  const series = geometry.series.map((item) => {
    const points = new Map(item.points);
    const last = item.points.at(-1);
    if (last && Number.isFinite(last[1]) && last[0] < geometry.end) points.set(geometry.end, last[1]);
    return points;
  });
  const times = [...new Set(series.flatMap((points) => [...points.keys()]))].sort((left, right) => left - right);
  return [times, ...series.map((points) => times.map((time) => points.has(time)
    ? Number.isFinite(points.get(time)) ? points.get(time) : null
    : undefined))];
}

export class PowermeshHistoryPlot extends HTMLElement {
  connectedCallback() {
    if (!this.geometry) return;
    const geometryKey = JSON.stringify({ start: this.geometry.start, end: this.geometry.end, profileWeek: this.geometry.profileWeek, band: this.geometry.band });
    if (this._plot && this._geometryKey === geometryKey) return;
    if (this._plot) {
      this._plot.destroy();
      this._plot = null;
    }
    this._geometryKey = geometryKey;
    const geometry = this.geometry;
    const text = (value) => widgetText(geometry.widgetHass, value);
    this.settings ||= { area: true, range: null, hidden: [] };
    const savedRange = this.settings.range;
    const savedHidden = [...this.settings.hidden];
    const surface = el("div", "history-surface");
    surface.setAttribute("role", "img");
    surface.setAttribute("aria-label", this.description);
    const readout = el("div", "history-readout");
    const toolbar = el("div", "history-toolbar");
    const tools = el("div", "history-tools");
    const tool = (icon, label, action) => {
      const button = el("button", "history-tool");
      button.type = "button";
      button.title = label;
      button.setAttribute("aria-label", label);
      const symbol = el("ha-icon");
      symbol.setAttribute("icon", icon);
      button.append(symbol);
      button.addEventListener("click", action);
      tools.append(button);
      return button;
    };
    const zoom = (factor) => {
      const { min, max } = this._plot.scales.x;
      const span = Math.min(geometry.end - geometry.start, Math.max(60, (max - min) * factor));
      const start = Math.max(geometry.start, Math.min(geometry.end - span, (min + max - span) / 2));
      this._plot.setScale("x", { min: start, max: start + span });
    };
    let area = this.settings.area;
    const areaButton = tool("mdi:chart-areaspline", text("Fläche anzeigen"), () => {
      area = !area;
      this.settings.area = area;
      areaButton.setAttribute("aria-pressed", String(area));
      this._plot.redraw(true, false);
    });
    areaButton.setAttribute("aria-pressed", String(area));
    const zoomIn = tool("mdi:magnify-plus-outline", text("Vergrößern"), () => zoom(.5));
    const zoomOut = tool("mdi:magnify-minus-outline", text("Verkleinern"), () => zoom(2));
    const reset = tool("mdi:restore", text("Gesamten Zeitraum anzeigen"), () => this._plot.setScale("x", { min: geometry.start, max: geometry.end }));
    toolbar.append(readout, tools);
    const legend = el("div", "history-series-list");
    const tableHead = el("div", "history-table-head");
    tableHead.append(el("span", null, text("Messreihe")), el("span", null, text("Zuletzt")), el("span", "history-series-stat", "Min"), el("span", "history-series-stat", "Max"));
    legend.append(tableHead);
    const tooltip = el("div", "history-tooltip");
    tooltip.hidden = true;
    const tooltipTime = el("div", "history-tooltip-time");
    const tooltipRange = el("div", "history-tooltip-range");
    tooltipRange.hidden = true;
    tooltip.append(tooltipTime, tooltipRange);
    this.replaceChildren(toolbar, surface, legend);
    const theme = getComputedStyle(this);
    const textColor = theme.getPropertyValue("--secondary-text-color").trim() || "#737980";
    const gridColor = theme.getPropertyValue("--divider-color").trim() || "#dedede";
    const font = `11px ${theme.fontFamily}`;
    const number = new Intl.NumberFormat(geometry.language, { maximumFractionDigits: 2 });
    const clock = new Intl.DateTimeFormat(geometry.language, { hour: "2-digit", minute: "2-digit" });
    const timestamp = new Intl.DateTimeFormat(geometry.language, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const format = (value) => {
      if (!Number.isFinite(value)) return "–";
      const kilo = geometry.power && Math.abs(value) >= 1000;
      return `${number.format(kilo ? value / 1000 : value)} ${geometry.power ? kilo ? "kW" : "W" : geometry.series[0].unit || ""}`.trim();
    };
    const colors = [];
    const values = [];
    const summaries = [];
    const seriesButtons = [];
    const tooltipValues = [];
    const tooltipRows = [];
    geometry.series.forEach((item, index) => {
      const button = el("button", "history-series");
      button.type = "button";
      button.setAttribute("aria-pressed", "true");
      button.title = `${item.label}: ${text("Kurve ein-/ausblenden")}`;
      const swatch = el("span", "history-legend-swatch");
      swatch.style.backgroundColor = item.color;
      const value = el("span", "history-series-value");
      const name = el("span", "history-series-name");
      name.append(swatch, el("span", null, item.label));
      const summary = historySeriesSummary(item.points);
      const minimum = el("span", "history-series-stat", format(summary.min));
      const maximum = el("span", "history-series-stat", format(summary.max));
      button.append(name, value, minimum, maximum);
      summaries.push([minimum, maximum]);
      seriesButtons.push(button);
      legend.append(button);
      colors.push(getComputedStyle(swatch).backgroundColor);
      values.push(value);
      const tooltipRow = el("div", "history-tooltip-row");
      const tooltipName = el("span", "history-tooltip-name");
      const tooltipSwatch = el("span", "history-legend-swatch");
      tooltipSwatch.style.backgroundColor = item.color;
      tooltipName.append(tooltipSwatch, el("span", null, item.label));
      const tooltipValue = el("span", "history-tooltip-value");
      tooltipRow.append(tooltipName, tooltipValue);
      tooltip.append(tooltipRow);
      tooltipValues.push(tooltipValue);
      tooltipRows.push(tooltipRow);
      button.addEventListener("click", () => {
        const show = !this._plot.series[index + 1].show;
        this._plot.setSeries(index + 1, { show });
        button.setAttribute("aria-pressed", String(show));
        tooltipRow.hidden = !show;
        const key = item.key || item.label;
        this.settings.hidden = show ? this.settings.hidden.filter((hidden) => hidden !== key) : [...new Set([...this.settings.hidden, key])];
      });
    });
    if (geometry.profileWeek) {
      const bandKey = el("div", "history-band-key");
      const upperSwatch = el("span", "history-legend-swatch");
      upperSwatch.style.backgroundColor = ANOMALY_PROFILE_COLORS.upper;
      bandKey.append(upperSwatch, el("span", null, text("Dynamisches Normalband: Ober- und Untergrenze")));
      this.append(bandKey);
    } else if (geometry.band) {
      const bandKey = el("div", "history-band-key");
      const swatch = el("span", "history-legend-swatch");
      swatch.style.backgroundColor = ANOMALY_PROFILE_COLORS.lower;
      bandKey.append(swatch, el("span", null, `${text("Aktueller Normalbereich")} ${format(geometry.band[0])} – ${format(geometry.band[1])}`));
      this.append(bandKey);
    }
    const nativeBand = nativeHistoryBand(geometry);
    const data = nativeBand.data;
    const updateReadout = (plot) => {
      const hovered = plot.cursor.idx != null && plot.cursor.left >= 0;
      const index = hovered ? plot.cursor.idx : data[0].length - 1;
      tooltip.hidden = !hovered;
      tooltipTime.textContent = hovered ? timestamp.format(data[0][index] * 1000) : "";
      tooltipRange.hidden = !hovered;
      readout.textContent = `${clock.format(plot.scales.x.min * 1000)} – ${clock.format(plot.scales.x.max * 1000)}`;
      zoomIn.disabled = plot.scales.x.max - plot.scales.x.min <= 60;
      reset.disabled = zoomOut.disabled = plot.scales.x.min <= geometry.start && plot.scales.x.max >= geometry.end;
      if (this._plot === plot) this.settings.range = reset.disabled ? null : [plot.scales.x.min, plot.scales.x.max];
      let rangeMinimum = undefined;
      let rangeMaximum = undefined;
      if (hovered) {
        const cursorTime = data[0][index];
        if (geometry.profileWeek) {
          const point = profilePoint(geometry.profileWeek, cursorTime, geometry.timezone);
          const nextHour = profilePoint(geometry.profileWeek, cursorTime + 3600, geometry.timezone);
          if (point) {
            const hourStart = cursorTime - (cursorTime % 3600);
            const fraction = nextHour
              ? Math.max(0, Math.min(1, (cursorTime - hourStart) / 3600))
              : 0;
            rangeMinimum = point.band_low + ((nextHour?.band_low ?? point.band_low) - point.band_low) * fraction;
            rangeMaximum = point.band_high + ((nextHour?.band_high ?? point.band_high) - point.band_high) * fraction;
          } else if (geometry.band) {
            rangeMinimum = geometry.band[0];
            rangeMaximum = geometry.band[1];
          }
        } else {
          const exactValues = geometry.series
            .map((item) => item.points.find(([, value]) => Number.isFinite(value) && data[0][index] >= item.points[0]?.[0])?.[1])
            .filter(Number.isFinite);
          if (exactValues.length) {
            rangeMinimum = Math.min(...exactValues);
            rangeMaximum = Math.max(...exactValues);
          }
        }
        tooltipRange.textContent = Number.isFinite(rangeMinimum) && Number.isFinite(rangeMaximum)
          ? `${text("Minimum")}: ${format(rangeMinimum)} · ${text("Maximum")}: ${format(rangeMaximum)}`
          : "";
        let outlier = false;
        values.forEach((node, seriesIndex) => {
          let valueIndex = index;
          while (valueIndex > 0 && data[seriesIndex + 1][valueIndex] === undefined) valueIndex--;
          const cursorValue = data[seriesIndex + 1]?.[valueIndex];
          if (geometry.profileWeek && Number.isFinite(cursorValue) && Number.isFinite(rangeMinimum) && Number.isFinite(rangeMaximum)
            && (cursorValue < rangeMinimum || cursorValue > rangeMaximum)) outlier = true;
        });
        tooltipRange.classList.toggle("outside", outlier);
      }
      values.forEach((node, seriesIndex) => {
        let valueIndex = index;
        while (valueIndex > 0 && data[seriesIndex + 1][valueIndex] === undefined) valueIndex--;
        tooltipValues[seriesIndex].textContent = format(data[seriesIndex + 1][valueIndex]);
        const cursorValue = data[seriesIndex + 1]?.[valueIndex];
        tooltipValues[seriesIndex].classList.toggle("outside", geometry.profileWeek
          && Number.isFinite(cursorValue)
          && Number.isFinite(rangeMinimum)
          && Number.isFinite(rangeMaximum)
          && (cursorValue < rangeMinimum || cursorValue > rangeMaximum));
        tooltipRows[seriesIndex].hidden = !plot.series[seriesIndex + 1].show;
        let lastIndex = data[0].length - 1;
        while (lastIndex > 0 && (data[0][lastIndex] > plot.scales.x.max || data[seriesIndex + 1][lastIndex] === undefined)) lastIndex--;
        node.textContent = format(data[0][lastIndex] >= plot.scales.x.min ? data[seriesIndex + 1][lastIndex] : NaN);
      });
      if (hovered) tooltip.style.left = `${Math.max(0, Math.min(surface.clientWidth - tooltip.offsetWidth, plot.bbox.left / uPlot.pxRatio + plot.cursor.left + 16))}px`;
    };
    let uPlot;
    try {
      uPlot = loadPowermeshUPlot();
      this._plot = new uPlot({
        width: Math.max(160, Math.floor(surface.getBoundingClientRect().width)),
        height: surface.clientHeight,
        padding: [12, 16, 0, 0],
        series: [{}, ...geometry.series.map((item, index) => ({
          label: item.label, stroke: colors[index], width: 2.5, spanGaps: false,
          paths: uPlot.paths.spline(),
          points: {
            show: true, size: 7, width: 2, stroke: colors[index],
            fill: theme.getPropertyValue("--card-background-color").trim() || "#fff",
            filter: (plot) => historyMarkerIndices(item.points, data[0], plot.scales.x.min, plot.scales.x.max),
          },
          fill: (plot) => geometry.profileWeek
            ? null
            : historyAreaGradient(plot, colors[index], area),
        })), ...nativeBand.series],
        bands: nativeBand.bands,
        scales: { x: { time: true, range: (_plot, min, max) => [Math.max(geometry.start, min), Math.min(geometry.end, max)] }, y: { range: [geometry.minValue, geometry.maxValue] } },
        axes: [
          { stroke: textColor, font, size: 30, space: 65, grid: { show: false, stroke: gridColor, width: 1, dash: [3, 5] }, ticks: { show: true, stroke: textColor, width: 1 }, values: (_plot, ticks) => ticks.map((time) => clock.format(time * 1000)) },
          { stroke: textColor, font, size: Math.max(58, geometry.left + 8), space: 48, grid: { stroke: gridColor, width: 1, dash: [3, 5] }, ticks: { show: true, stroke: textColor, width: 1 }, values: (_plot, ticks) => ticks.map(format) },
        ],
        legend: { show: false },
        cursor: { show: true, x: true, y: false, drag: { x: false, y: false, setScale: false }, points: { size: 8 }, hover: { skip: [undefined], bias: -1 } },
        hooks: {
          setCursor: [updateReadout],
          setScale: [(plot, key) => {
            updateReadout(plot);
            if (key !== "x") return;
            summaries.forEach(([minimum, maximum], index) => {
              const summary = historySeriesSummary(geometry.series[index].points, plot.scales.x.min, plot.scales.x.max);
              minimum.textContent = format(summary.min);
              maximum.textContent = format(summary.max);
            });
          }],
        },
      }, data, surface);
      const wheelZoom = (event) => {
        event.preventDefault();
        const rect = surface.getBoundingClientRect();
        const fraction = Math.max(0, Math.min(1, (event.clientX - rect.left - this._plot.bbox.left / uPlot.pxRatio) / (this._plot.bbox.width / uPlot.pxRatio)));
        const { min, max } = this._plot.scales.x;
        const span = max - min;
        const nextSpan = Math.min(geometry.end - geometry.start, Math.max(60, span * (event.deltaY < 0 ? 0.8 : 1.25)));
        const anchor = min + span * fraction;
        let nextMin = anchor - nextSpan * fraction;
        nextMin = Math.max(geometry.start, Math.min(geometry.end - nextSpan, nextMin));
        this._plot.setScale("x", { min: nextMin, max: nextMin + nextSpan });
      };
      let panStart = null;
      const panDown = (event) => {
        if (event.button !== 0) return;
        panStart = { clientX: event.clientX, min: this._plot.scales.x.min, max: this._plot.scales.x.max };
      };
      const panMove = (event) => {
        if (!panStart) return;
        const rect = surface.getBoundingClientRect();
        const pixels = rect.width || 1;
        const span = panStart.max - panStart.min;
        const shift = ((event.clientX - panStart.clientX) / pixels) * span;
        let nextMin = panStart.min - shift;
        nextMin = Math.max(geometry.start, Math.min(geometry.end - span, nextMin));
        this._plot.setScale("x", { min: nextMin, max: nextMin + span });
      };
      const panUp = () => { panStart = null; };
      surface.addEventListener("wheel", wheelZoom, { passive: false });
      surface.addEventListener("pointerdown", panDown);
      surface.addEventListener("pointermove", panMove);
      surface.addEventListener("pointerup", panUp);
      surface.addEventListener("pointerleave", panUp);
      this._wheelZoom = wheelZoom;
      this._panSurface = surface;
      this._panDown = panDown;
      this._panMove = panMove;
      this._panUp = panUp;
      surface.append(tooltip);
      const range = savedRange && savedRange[1] > geometry.start && savedRange[0] < geometry.end
        ? [Math.max(geometry.start, savedRange[0]), Math.min(geometry.end, savedRange[1])]
        : [geometry.start, geometry.end];
      this._plot.setScale("x", { min: range[0], max: range[1] });
      geometry.series.forEach((item, index) => {
        if (!savedHidden.includes(item.key || item.label)) return;
        this._plot.setSeries(index + 1, { show: false });
        seriesButtons[index].setAttribute("aria-pressed", "false");
      });
      updateReadout(this._plot);
      this._resize = new ResizeObserver(() => {
        const width = Math.floor(surface.getBoundingClientRect().width);
        if (width > 0) this._plot.setSize({ width, height: surface.clientHeight });
      });
      this._resize.observe(surface);
    } catch {
      this._resize?.disconnect();
      this._plot?.destroy();
      this._plot = null;
      this.replaceChildren(el("div", "history-empty", text("Diagramm konnte nicht geladen werden. Dashboard bitte neu laden.")));
    }
  }

  disconnectedCallback() {
    if (this._wheelZoom && this._panSurface) {
      this._panSurface.removeEventListener("wheel", this._wheelZoom);
      this._panSurface.removeEventListener("pointerdown", this._panDown);
      this._panSurface.removeEventListener("pointermove", this._panMove);
      this._panSurface.removeEventListener("pointerup", this._panUp);
      this._panSurface.removeEventListener("pointerleave", this._panUp);
    }
    this._resize?.disconnect();
    this._plot?.destroy();
    this._plot = null;
  }
}

export function historyAreaGradient(plot, color, enabled) {
  if (!enabled) return null;
  const gradient = plot.ctx.createLinearGradient(0, plot.bbox.top, 0, plot.bbox.top + plot.bbox.height);
  gradient.addColorStop(0, `color-mix(in srgb, ${color} 36%, transparent)`);
  gradient.addColorStop(1, `color-mix(in srgb, ${color} 12%, transparent)`);
  return gradient;
}

function profilePoint(profileWeek, time, timezone) {
  if (!profileWeek) return null;
  let weekday;
  let hour;
  try {
    const date = new Date(time * 1000);
    const weekdayName = new Intl.DateTimeFormat("en-US", { timeZone: timezone || undefined, weekday: "long" }).format(date);
    const weekdayMap = { Monday: 0, Tuesday: 1, Wednesday: 2, Thursday: 3, Friday: 4, Saturday: 5, Sunday: 6 };
    weekday = weekdayMap[weekdayName];
    hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: timezone || undefined, hour: "2-digit", hourCycle: "h23" }).format(date));
  } catch (_) {
    const date = new Date(time * 1000);
    weekday = (date.getUTCDay() + 6) % 7;
    hour = date.getUTCHours();
  }
  const point = profileWeek[String(weekday)]?.[hour];
  return point?.ready ? point : null;
}

export function nativeHistoryBand(geometry) {
  let data = alignedHistoryData(geometry);
  if (!geometry.band && !geometry.profileWeek) return { data, series: [], bands: [] };
  if (data[0][0] > geometry.start) {
    data[0].unshift(geometry.start);
    data.slice(1).forEach((values) => values.unshift(undefined));
  }
  if (data[0].at(-1) < geometry.end) {
    data[0].push(geometry.end);
    data.slice(1).forEach((values) => values.push(undefined));
  }
  if (geometry.profileWeek) {
    const oldTimes = data[0];
    const oldSeries = data.slice(1);
    const hourlyTimes = [];
    for (let time = Math.ceil(geometry.start / 3600) * 3600; time <= geometry.end; time += 3600) {
      hourlyTimes.push(time);
    }
    const times = [...new Set([...oldTimes, geometry.start, geometry.end, ...hourlyTimes])].sort((left, right) => left - right);
    data = [times, ...oldSeries.map((values) => {
      const oldValues = new Map(oldTimes.map((time, index) => [time, values[index]]));
      return times.map((time) => oldValues.has(time) ? oldValues.get(time) : undefined);
    })];
  }
  const upperIndex = data.length;
  const lowerIndex = upperIndex + 1;
  if (!data[0].length && geometry.profileWeek) {
    data[0] = [geometry.start, geometry.end];
    data.slice(1).forEach((values) => values.splice(0, values.length, undefined, undefined));
  }
  const upper = data[0].map((time) => {
    const point = profilePoint(geometry.profileWeek, time, geometry.timezone);
    if (!point) return geometry.band?.[1];
    const nextHour = profilePoint(geometry.profileWeek, time + 3600, geometry.timezone);
    if (!nextHour) return point.band_high;
    const hourStart = time - (time % 3600);
    const fraction = Math.max(0, Math.min(1, (time - hourStart) / 3600));
    return point.band_high + (nextHour.band_high - point.band_high) * fraction;
  });
  const lower = data[0].map((time) => {
    const point = profilePoint(geometry.profileWeek, time, geometry.timezone);
    if (!point) return geometry.band?.[0];
    const nextHour = profilePoint(geometry.profileWeek, time + 3600, geometry.timezone);
    if (!nextHour) return point.band_low;
    const hourStart = time - (time % 3600);
    const fraction = Math.max(0, Math.min(1, (time - hourStart) / 3600));
    return point.band_low + (nextHour.band_low - point.band_low) * fraction;
  });
  data.push(upper, lower);
  const series = [
    { label: "Obergrenze", class: "history-boundary-upper", auto: false, width: ANOMALY_PROFILE_WIDTHS.upper, show: true,
      stroke: ANOMALY_PROFILE_COLORS.upper, dash: [7, 5], points: { show: false } },
    { label: "Untergrenze", class: "history-boundary-lower", auto: false, width: ANOMALY_PROFILE_WIDTHS.lower, show: true,
      stroke: ANOMALY_PROFILE_COLORS.lower, dash: [7, 5], points: { show: false } },
  ];
  return { data, series, bands: [{ series: [upperIndex, lowerIndex], fill: ANOMALY_PROFILE_COLORS.band }] };
}

export function historyMarkerIndices(points, times, start, end) {
  const last = points.findLast(([time]) => time <= end);
  if (!last || last[0] < start || !Number.isFinite(last[1])) return [];
  const index = times.indexOf(last[0]);
  return index < 0 ? [] : [index];
}

export function historySeriesSummary(points, start = -Infinity, end = Infinity) {
  let min = Infinity;
  let max = -Infinity;
  for (const [time, value] of points) {
    if (time < start || time > end || !Number.isFinite(value)) continue;
    min = Math.min(min, value);
    max = Math.max(max, value);
  }
  return { min: Number.isFinite(min) ? min : null, max: Number.isFinite(max) ? max : null };
}

if (!customElements.get("powermesh-history-plot")) customElements.define("powermesh-history-plot", PowermeshHistoryPlot);

function renderHistoryChartSvg(container, geometry, description) {
  const chart = svg("svg", { class: "energy-chart", viewBox: `0 0 ${HISTORY_CHART_WIDTH} ${HISTORY_CHART_HEIGHT}`, preserveAspectRatio: "none", role: "img", "aria-label": description });
  const legend = el("div", "history-legend");
  const addLegendItem = (label, color) => {
    const item = el("span", "history-legend-item");
    const swatch = el("span", "history-legend-swatch");
    swatch.style.backgroundColor = color;
    item.append(swatch, el("span", null, label));
    legend.append(item);
  };
  if (geometry.bandTop != null) {
    chart.append(svg("rect", { class: "history-band", x: geometry.left, y: geometry.bandTop, width: geometry.right - geometry.left, height: Math.max(0.5, geometry.bandBottom - geometry.bandTop) }));
  }
  geometry.grid.forEach((line) => {
    chart.append(svg("line", { class: "energy-grid", x1: geometry.left, x2: geometry.right, y1: line.y, y2: line.y }));
    const label = svg("text", { class: "energy-axis", x: geometry.left - 5, y: line.y + 3, "text-anchor": "end" });
    label.textContent = line.unit ? `${line.label} ${line.unit}` : line.label;
    chart.append(label);
  });
  geometry.ticks.forEach((tick) => {
    chart.append(svg("line", { class: "energy-grid", x1: tick.x, x2: tick.x, y1: geometry.top, y2: geometry.bottom, opacity: 0.45 }));
    const label = svg("text", { class: "energy-axis", x: tick.x, y: HISTORY_CHART_HEIGHT - 5, "text-anchor": tick.x === geometry.left ? "start" : tick.x === geometry.right ? "end" : "middle" });
    label.textContent = tick.label;
    chart.append(label);
  });
  geometry.lines.forEach((line) => {
    chart.append(svg("path", { class: "energy-line", d: line.path, stroke: line.color }));
    addLegendItem(line.label, line.color);
  });
  if (geometry.bandTop != null) addLegendItem(widgetText(geometry.widgetHass, "Normalbereich"), "var(--history-band-color)");
  container.append(chart, legend);
  return container;
}

export class PowermeshEnergyCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        ha-card { overflow: hidden; border-radius: var(--ha-card-border-radius, 8px); }
        header { display: flex; align-items: center; gap: 12px; padding: 20px 20px 12px; }
        ha-card.no-header header { display: none; }
        ha-card.no-header .values { padding-top: 12px; }
        ha-card.no-header .metric { border-top: 0; }
        header ha-icon { color: var(--primary-color); flex: none; }
        h2 { flex: 1; min-width: 0; margin: 0; font-size: 20px; font-weight: 600; letter-spacing: 0; overflow-wrap: anywhere; }
        .local { color: var(--secondary-text-color); font-size: 12px; }
        .values { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); align-items: stretch; grid-auto-rows: minmax(144px, auto); padding: 0 12px 12px; }
        .metric { display: flex; flex-direction: column; align-items: flex-start; font: inherit; color: var(--primary-text-color); text-align: left; background: transparent; border: 0; border-top: 1px solid var(--divider-color); padding: 16px 8px; min-width: 0; width: 100%; min-height: 144px; box-sizing: border-box; }
        button.metric { cursor: pointer; }
        button.metric:hover { background: var(--secondary-background-color); }
        button.metric:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
        .label { display: flex; align-items: center; gap: 6px; font-size: 14px; overflow-wrap: anywhere; }
        .label ha-icon { color: var(--metric-color); --mdc-icon-size: 20px; flex: none; }
        .source-name { display: block; max-width: 100%; color: var(--secondary-text-color); font-size: 12px; line-height: 1.4; overflow-wrap: anywhere; }
        .number { display: block; font-size: 28px; font-weight: 600; line-height: 1.5; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
        .unit { font-size: 14px; font-weight: 400; padding-left: 5px; }
        .status { display: block; color: var(--secondary-text-color); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
        .stale .status { color: var(--warning-color, #b57912); }
        .history-section { border-top: 1px solid var(--divider-color); padding: 8px 20px 16px; }
        ${HISTORY_CHART_STYLES}
        @media (max-width: 480px) { .history-section { padding-inline: 12px; } }
        @media (prefers-reduced-motion: no-preference) { .metric { transition: background-color 120ms; } }
      </style>
      <ha-card><header><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon><h2></h2><span class="local">Lokal</span></header><div class="values"></div><div class="history"></div></ha-card>`;
  }

  static getConfigElement() { return document.createElement("powermesh-energy-card-editor"); }

  static getStubConfig(hass) {
    const entity = Object.values(hass.states).find((state) => state.state === "local" && state.attributes?.roles)?.entity_id;
    return entity ? { entity, show_header: true } : { show_header: true };
  }

  setConfig(config) {
    const text = (value) => widgetText(this._hass || cardPickerHass(), value);
    if (!config || typeof config !== "object") throw new Error(text("Konfiguration fehlt"));
    for (const key of ["entity", ...roles.map(([role]) => role)]) {
      const selected = config[key];
      const entities = typeof selected === "string" ? [selected] : Array.isArray(selected) ? selected : selected == null || selected === "" ? [] : null;
      if (entities === null || entities.some((entity) => typeof entity !== "string" || !/^sensor\.[a-z0-9_]+$/.test(entity))) {
        throw new Error(text("Bitte Sensoren auswählen"));
      }
    }
    for (const key of ["grid_power_entity", "battery_power_entity"]) {
      const entity = config[key];
      if (entity != null && entity !== "" && (typeof entity !== "string" || !/^sensor\.[a-z0-9_]+$/.test(entity))) {
        throw new Error(text("Bitte einen Leistungssensor auswählen"));
      }
    }
    if (config.title != null && (typeof config.title !== "string" || config.title.length > 120)) throw new Error(text("Titel ungültig"));
    if (config.stale_after != null && (!Number.isInteger(config.stale_after) || config.stale_after < 1 || config.stale_after > 1440)) {
      throw new Error(text("Datenalter: 1 bis 1440 Minuten"));
    }
    if (config.history_hours != null && (!Number.isInteger(config.history_hours) || config.history_hours < 1 || config.history_hours > 48)) {
      throw new Error(text("Verlaufszeitraum: 1 bis 48 Stunden"));
    }
    if (config.smoothing_minutes != null && (!Number.isInteger(config.smoothing_minutes) || config.smoothing_minutes < 0 || config.smoothing_minutes > 60)) {
      throw new Error(text("Glättung: 0 bis 60 Minuten"));
    }
    if (config.history_colors != null && (typeof config.history_colors !== "object" || Array.isArray(config.history_colors)
      || Object.values(config.history_colors).some((color) => typeof color !== "string" || !HISTORY_HEX_COLOR.test(color)))) {
      throw new Error(text("Kurvenfarben: Bitte Hex-Farben im Format #RRGGBB verwenden"));
    }
    this._config = { ...HISTORY_DEFAULTS, ...config };
    this.render();
  }

  set hass(hass) { this._hass = hass; this.render(); }

  connectedCallback() {
    if (!this._timer) this._timer = window.setInterval(() => this.render(), 30000);
  }

  disconnectedCallback() { window.clearInterval(this._timer); this._timer = null; }

  getCardSize() { return 4; }

  async _loadPowerHistory(sources) {
    const hours = this._config.history_hours;
    const entityIds = [...new Set(sources.map((item) => item.entity))].sort();
    const key = `${hours}|${entityIds.join(",")}`;
    if (this._historyLoading || (this._historyKey === key && Date.now() - this._historyAt < HISTORY_REFRESH_MS)) return;
    this._historyLoading = true;
    const end = Date.now();
    const start = end - hours * 3600000;
    try {
      const result = await this._hass.callWS({
        type: "history/history_during_period", start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
        entity_ids: entityIds, minimal_response: true, no_attributes: true, significant_changes_only: false,
      });
      this._powerHistory = { start: start / 1000, end: end / 1000, result };
    } catch {
      this._powerHistory = { error: true };
    } finally {
      this._historyKey = key;
      this._historyAt = Date.now();
      this._historyLoading = false;
      this.render();
    }
  }

  _renderPowerHistory(sources, language) {
    const section = el("section", "history-section");
    const smoothing = this._config.smoothing_minutes;
    const text = (value) => widgetText(this._hass, value);
    section.append(historyHeading(text("Leistungsverlauf"), this._config, this._hass));
    if (!sources.length) {
      section.append(el("div", "history-empty", text("Keine Leistungssensoren ausgewählt.")));
      return section;
    }
    if (this._historyLoading || !this._powerHistory) {
      section.append(el("div", "history-empty", text("Verlauf wird geladen …")));
      return section;
    }
    if (this._powerHistory.error) {
      section.append(el("div", "history-empty", text("Verlauf nicht verfügbar.")));
      return section;
    }
    const series = sources.map((source) => {
      const state = this._hass.states[source.entity];
      const unit = state?.attributes?.unit_of_measurement;
      const entries = Array.isArray(this._powerHistory.result?.[source.entity]) ? this._powerHistory.result[source.entity] : [];
      const points = entries.map((item) => {
        const rawValue = numericState(item.s ?? item.state);
        const value = source.signedDirection === "positive"
          ? rawValue >= 0 ? rawValue : NaN
          : source.signedDirection === "negative"
            ? rawValue < 0 ? Math.abs(rawValue) : NaN
            : rawValue;
        return [Number(item.lu ?? item.lc ?? Date.parse(item.last_updated ?? item.last_changed) / 1000), value >= 0 ? value : NaN];
      });
      return { ...source, unit, points };
    });
    const geometry = powerHistoryGeometry(series, this._powerHistory.start, this._powerHistory.end, HISTORY_CHART_WIDTH, HISTORY_CHART_HEIGHT, smoothing * 60, language);
    if (!geometry) {
      section.append(el("div", "history-empty", text("Keine Werte im gewählten Zeitraum.")));
      return section;
    }
    const chartContainer = el("div", "history-chart");
    const description = widgetLanguage(this._hass) === "en" ? `Power history for the last ${this._config.history_hours} hours` : `Leistungsverlauf der letzten ${this._config.history_hours} Stunden`;
    renderHistoryChart(chartContainer, geometry, series, description, this.shadowRoot.querySelector?.("powermesh-history-plot"), this._hass);
    section.append(chartContainer);
    return section;
  }

  render() {
    if (!this._config || !this._hass) return;
    const showHeader = Boolean(this._config.show_header ?? this._config.show_title ?? true);
    const cardEl = this.shadowRoot.querySelector("ha-card");
    if (cardEl) cardEl.classList.toggle("no-header", !showHeader);
    const focusedRole = this.shadowRoot.activeElement?.dataset.key;
    const text = (value) => widgetText(this._hass, value);
    this.shadowRoot.querySelector("h2").textContent = this._config.title || text("Powermesh Energie");
    const local = this.shadowRoot.querySelector(".local");
    if (local) local.textContent = text("Lokal");
    const configured = this._hass.states[this._config.entity]?.attributes?.roles || {};
    const combinedGrid = Boolean(this._config.grid_power_entity);
    const sources = this._config.show_history
      ? energyHistorySources(this._config, this._hass.states, this._hass).filter(({ entity }) => this._hass.states[entity])
      : [];
    if (this._config.show_history && sources.length) this._loadPowerHistory(sources);
    const children = configuredEnergyRoles(this._config, configured)
      .filter(([role]) => !(combinedGrid && ["grid_import_power", "grid_export_power"].includes(role)))
      .flatMap(([role, label, icon, color]) => {
      const entities = roleEntities(this._config, configured, role);
      const grouped = this._config.sum_by_area && role !== "battery_soc" || this._config.average_battery_soc && role === "battery_soc";
      label = text(label);
      const aggregationLabel = text(role === "battery_soc" ? "Mittelwert" : "Summe");
      const aggregate = role === "battery_soc" ? averagedSourceValue : summedSourceValue;
      const groups = grouped ? [[null, aggregate(entities.map((entity) => this._hass.states[entity]), role, Date.now(), this._config.stale_after ?? 15)]] : entities.map((entity) => [entity, sourceValue(this._hass.states[entity], role, Date.now(), this._config.stale_after ?? 15)]);
      return groups.map(([entity, result], index) => {
      const state = entity ? this._hass.states[entity] : null;
      const metric = document.createElement(state ? "button" : "div");
      const key = entity || `${role}:sum`;
      metric.dataset.key = key;
      metric.className = `metric${result.stale ? " stale" : ""}`;
      metric.style.setProperty("--metric-color", color);
      if (state) {
        metric.type = "button";
        metric.title = `${text(label)}: ${state.attributes?.friendly_name || entity}`;
        metric.addEventListener("click", () => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: entity }, bubbles: true, composed: true })));
      }
      const heading = document.createElement("span");
      heading.className = "label";
      const symbol = document.createElement("ha-icon");
      symbol.setAttribute("icon", icon);
      heading.append(symbol, document.createTextNode(grouped ? `${label} · ${aggregationLabel}` : label));
      const sourceName = document.createElement("span");
      sourceName.className = "source-name";
      sourceName.textContent = grouped ? `${entities.length} ${text("Sensoren")}` : state?.attributes?.friendly_name || entity;
      const value = document.createElement("span");
      value.className = "number";
      value.textContent = result.value == null ? "–" : new Intl.NumberFormat(this._hass.locale?.language || "de", { maximumFractionDigits: result.unit === "kW" ? 2 : 0 }).format(result.value);
      const unit = document.createElement("span");
      unit.className = "unit";
      unit.textContent = result.unit || "";
      value.append(unit);
      const status = document.createElement("span");
      status.className = "status";
      status.textContent = widgetStatus(this._hass, result.status);
      metric.append(heading, sourceName, value, status);
      return metric;
      });
    });
    const signedMetric = ({ entity, key, label, icon, color, negativeDirection, positiveDirection, negativeIsNegative }) => {
      const state = this._hass.states[entity];
      const result = state
        ? signedPowerValue(state, negativeDirection, positiveDirection, negativeIsNegative, Date.now(), this._config.stale_after ?? 15)
        : { value: null, status: "Nicht verfügbar" };
      const metric = document.createElement(state ? "button" : "div");
      metric.dataset.key = key;
      metric.className = `metric${result.stale ? " stale" : ""}`;
      metric.style.setProperty("--metric-color", color);
      if (state) {
        metric.type = "button";
        metric.title = `${text(label)}: ${state.attributes?.friendly_name || entity}`;
        metric.addEventListener("click", () => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: entity }, bubbles: true, composed: true })));
      }
      const heading = document.createElement("span");
      heading.className = "label";
      const symbol = document.createElement("ha-icon");
      symbol.setAttribute("icon", icon);
      heading.append(symbol, document.createTextNode(text(label)));
      const sourceName = document.createElement("span");
      sourceName.className = "source-name";
      sourceName.textContent = state?.attributes?.friendly_name || entity;
      const value = document.createElement("span");
      value.className = "number";
      value.textContent = result.value == null ? "–" : new Intl.NumberFormat(this._hass.locale?.language || "de", { maximumFractionDigits: result.unit === "kW" ? 2 : 0 }).format(result.value);
      const unit = document.createElement("span");
      unit.className = "unit";
      unit.textContent = result.unit || "";
      value.append(unit);
      const status = document.createElement("span");
      status.className = "status";
      status.textContent = widgetStatus(this._hass, result.status);
      metric.append(heading, sourceName, value, status);
      return metric;
    };
    if (this._config.grid_power_entity) {
      children.push(signedMetric({
        entity: this._config.grid_power_entity,
        key: "grid_power_entity",
        label: "Kombinierter Netzfluss",
        icon: "mdi:transmission-tower",
        color: "#22766d",
        negativeDirection: "Einspeisung",
        positiveDirection: "Netzbezug",
        negativeIsNegative: this._config.grid_negative_is_export ?? true,
      }));
    }
    if (this._config.battery_power_entity) {
      children.push(signedMetric({
        entity: this._config.battery_power_entity,
        key: "battery_power_entity",
        label: "Batterieleistung",
        icon: "mdi:battery-charging",
        color: "#5974a5",
        negativeDirection: "Entladen",
        positiveDirection: "Laden",
        negativeIsNegative: this._config.battery_negative_is_discharge ?? true,
      }));
    }
    this.shadowRoot.querySelector(".values").replaceChildren(...children);
    const history = this.shadowRoot.querySelector(".history");
    const nextHistory = this._config.show_history ? this._renderPowerHistory(sources, this._hass.locale?.language || "de") : null;
    history.replaceChildren(...(nextHistory ? [nextHistory] : []));
    if (focusedRole) [...this.shadowRoot.querySelectorAll("button.metric")].find((metric) => metric.dataset.key === focusedRole)?.focus({ preventScroll: true });
  }
}

export class PowermeshEnergyCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._form = document.createElement("ha-form");
    this._form.schema = [
      { name: "title", selector: { text: {} } },
      { name: "show_header", selector: { boolean: {} } },
      { name: "entity", selector: { entity: { domain: "sensor", integration: "powermesh_energy" } } },
      ...roles.map(([role]) => ({
        name: role,
        selector: {
          entity: {
            multiple: true,
            filter: [{
              domain: "sensor",
              device_class: role === "battery_soc" ? ["battery"] : ["power"],
              unit_of_measurement: role === "battery_soc" ? ["%"] : ["W", "kW"],
            }],
          },
        },
      })),
      ...["grid_power_entity", "battery_power_entity"].map((name) => ({
        name,
        selector: {
          entity: {
            filter: [{ domain: "sensor", device_class: ["power"], unit_of_measurement: ["W", "kW"] }],
          },
        },
      })),
      { name: "stale_after", selector: { number: { min: 1, max: 1440, mode: "box", unit_of_measurement: "min" } } },
      { name: "sum_by_area", selector: { boolean: {} } },
      { name: "average_battery_soc", selector: { boolean: {} } },
      { name: "grid_negative_is_export", selector: { boolean: {} } },
      { name: "battery_negative_is_discharge", selector: { boolean: {} } },
      { name: "show_history", selector: { boolean: {} } },
      { name: "history_hours", selector: { number: { min: 1, max: 48, mode: "box", unit_of_measurement: "h" } } },
      { name: "smoothing_minutes", selector: { number: { min: 0, max: 60, mode: "box", unit_of_measurement: "min" } } },
    ];
    this._form.computeLabel = ({ name }) => widgetText(this._hass, ({
      title: "Titel", show_header: "Kopfbereich mit Titel anzeigen", entity: "Lokale Energieübersicht", stale_after: "Veraltet nach", sum_by_area: "Leistung je Bereich summieren", average_battery_soc: "Akkustände mitteln",
      grid_power_entity: "Kombinierter Netzsensor (ersetzt getrennte Sensoren)", grid_negative_is_export: "Negative Netzwerte bedeuten Einspeisung",
      battery_power_entity: "Batterieleistung (Laden/Entladen)", battery_negative_is_discharge: "Negative Batteriewerte bedeuten Entladen",
      show_history: "Leistungsverlauf anzeigen", history_hours: "Verlaufszeitraum", smoothing_minutes: "Glättung (0 = aus)",
    })[name] || roles.find(([role]) => role === name)?.[1] || name);
    this._form.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      this._config = { ...this._config, ...event.detail.value };
      this._renderHistoryColors();
      this._emitConfig();
    });
    this._colorFields = el("fieldset");
    this._colorFields.hidden = true;
    this._colorRows = el("div");
    this._colorFields.append(el("legend", null, "Kurvenfarben"), this._colorRows);
    const style = el("style", null, `
      fieldset { margin: 16px 0 0; min-width: 0; border: 1px solid var(--divider-color); border-radius: 6px; }
      .color-row { display: grid; grid-template-columns: minmax(0, 1fr) 44px 36px; align-items: center; gap: 8px; min-height: 44px; }
      label { overflow-wrap: anywhere; cursor: pointer; }
      input { width: 44px; height: 36px; padding: 2px; box-sizing: border-box; cursor: pointer; }
      button { display: grid; place-items: center; width: 36px; height: 36px; border: 0; border-radius: 4px; background: transparent; color: var(--primary-text-color); cursor: pointer; }
      button:not(:disabled):hover { background: var(--secondary-background-color); }
      button:disabled { opacity: 0.35; cursor: default; }
      button:focus-visible, input:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    `);
    this.shadowRoot.append(style, this._form, this._colorFields);
  }
  setConfig(config) {
    const rolesConfig = Object.fromEntries(roles.flatMap(([role]) => {
      const selected = config[role];
      return selected == null ? [] : [[role, typeof selected === "string" ? [selected] : selected]];
    }));
    this._config = { show_header: true, ...HISTORY_DEFAULTS, sum_by_area: false, average_battery_soc: false, grid_negative_is_export: true, battery_negative_is_discharge: true, ...config, ...rolesConfig };
    this._form.data = this._config;
    this._renderHistoryColors();
  }

  set hass(hass) {
    this._hass = hass;
    this._form.hass = hass;
    this._colorFields.querySelector("legend").textContent = widgetText(hass, "Kurvenfarben");
    this._renderHistoryColors();
  }

  _emitConfig() {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
  }

  _setHistoryColor(key, color) {
    const colors = { ...this._config.history_colors };
    if (color == null) delete colors[key];
    else colors[key] = color;
    const { history_colors, ...config } = this._config;
    this._config = Object.keys(colors).length ? { ...config, history_colors: colors } : config;
    this._form.data = this._config;
    this._renderHistoryColors();
    this._emitConfig();
  }

  _renderHistoryColors() {
    const sources = this._config?.show_history ? energyHistorySources(this._config, this._hass?.states || {}, this._hass) : [];
    this._colorFields.hidden = !sources.length;
    const signature = JSON.stringify(sources.map(({ key, label }) => [key, label]));
    if (this._colorRowsSignature !== signature) {
      this._colorRowsSignature = signature;
      this._colorInputs = sources.map(({ key, label }, index) => {
        const row = el("div", "color-row");
        const input = el("input");
        input.type = "color";
        input.id = `history-color-${index}`;
        input.addEventListener("change", () => this._setHistoryColor(key, input.value));
        const fieldLabel = el("label", null, label);
        fieldLabel.htmlFor = input.id;
        const reset = el("button");
        reset.type = "button";
        reset.title = widgetText(this._hass, "Standardfarbe wiederherstellen");
        reset.setAttribute("aria-label", `${reset.title}: ${label}`);
        const icon = el("ha-icon");
        icon.setAttribute("icon", "mdi:restore");
        reset.append(icon);
        reset.addEventListener("click", () => { input.focus(); this._setHistoryColor(key, null); });
        row.append(fieldLabel, input, reset);
        return { row, input, reset };
      });
      this._colorRows.replaceChildren(...this._colorInputs.map(({ row }) => row));
    }
    sources.forEach(({ key, color, defaultColor }, index) => {
      const { input, reset } = this._colorInputs[index];
      const value = typeof color === "string" && HISTORY_HEX_COLOR.test(color) ? color.toLowerCase() : defaultColor;
      if (input.value !== value) input.value = value;
      reset.disabled = !Object.hasOwn(this._config.history_colors || {}, key);
    });
  }
}

if (!customElements.get("powermesh-energy-card")) customElements.define("powermesh-energy-card", PowermeshEnergyCard);
if (!customElements.get("powermesh-energy-card-editor")) customElements.define("powermesh-energy-card-editor", PowermeshEnergyCardEditor);

export function bandGeometry(value, low, high) {
  if (![low, high].every(Number.isFinite) || high < low) return null;
  const span = Math.max(high - low, Math.abs(high) * 0.01, 1e-6);
  let min = low - span * 0.5;
  let max = high + span * 0.5;
  const known = Number.isFinite(value);
  if (known) { min = Math.min(min, value); max = Math.max(max, value); }
  const pos = (x) => Math.round(((x - min) / (max - min)) * 1000) / 10;
  return {
    bandStart: pos(low),
    bandEnd: pos(high),
    marker: known ? pos(value) : null,
    outside: known && (value < low || value > high),
  };
}

const round1 = (value) => Math.round(value * 10) / 10;

export function numericState(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : NaN;
  return typeof value === "string" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value) ? Number(value) : NaN;
}

export function smoothHistory(points, windowSeconds) {
  const ordered = points.filter(([time]) => Number.isFinite(time)).slice().sort(([left], [right]) => left - right);
  if (!Number.isFinite(windowSeconds) || windowSeconds <= 0) return ordered;
  let segments = [];
  let head = 0;
  let weighted = 0;
  let covered = 0;
  let previous;
  return ordered.map(([time, value]) => {
    if (!Number.isFinite(value)) {
      segments = [];
      head = weighted = covered = 0;
      previous = undefined;
      return [time, NaN];
    }
    if (previous && time > previous[0]) {
      segments.push({ start: previous[0], end: time, value: previous[1] });
      weighted += previous[1] * (time - previous[0]);
      covered += time - previous[0];
    }
    const cutoff = time - windowSeconds;
    while (head < segments.length && segments[head].end <= cutoff) {
      const segment = segments[head++];
      weighted -= segment.value * (segment.end - segment.start);
      covered -= segment.end - segment.start;
    }
    if (head < segments.length && segments[head].start < cutoff) {
      const segment = segments[head];
      weighted -= segment.value * (cutoff - segment.start);
      covered -= cutoff - segment.start;
      segment.start = cutoff;
    }
    previous = [time, value];
    return [time, covered > 0 ? weighted / covered : value];
  });
}

// Zeichnet die Linie als weiche, durch alle Stichpunkte führende Kurve
// (kubische Bézier-Näherung einer Catmull-Rom-Spline) statt kantiger Stufen,
// sodass die Anzeige „weich" bleibt und dennoch jeden Messpunkt trifft.
export function smoothCurvePath(points, x, y, extendTo = null) {
  const samples = points
    .map(([time, value]) => ({ time, value, X: x(time), Y: Number.isFinite(value) ? y(value) : NaN }))
    .filter((p) => Number.isFinite(p.time));
  const runs = [];
  let run = [];
  for (const p of samples) {
    if (Number.isFinite(p.value)) run.push(p);
    else { if (run.length) runs.push(run); run = []; }
  }
  if (run.length) runs.push(run);
  const parts = [];
  for (const run of runs) {
    if (!run.length) continue;
    if (run.length === 1) { parts.push(`M${run[0].X} ${run[0].Y}`); continue; }
    parts.push(`M${run[0].X} ${run[0].Y}`);
    for (let i = 0; i < run.length - 1; i++) {
      const p0 = i === 0 ? run[0] : run[i - 1];
      const p1 = run[i];
      const p2 = run[i + 1];
      const p3 = i + 2 >= run.length ? run[run.length - 1] : run[i + 2];
      const cp1x = round1(p1.X + (p2.X - p0.X) / 6);
      const cp1y = round1(p1.Y + (p2.Y - p0.Y) / 6);
      const cp2x = round1(p2.X - (p3.X - p1.X) / 6);
      const cp2y = round1(p2.Y - (p3.Y - p1.Y) / 6);
      parts.push(`C${cp1x} ${cp1y} ${cp2x} ${cp2y} ${round1(p2.X)} ${round1(p2.Y)}`);
    }
  }
  if (extendTo != null && parts.length) parts.push(`H${round1(extendTo)}`);
  return parts.join(" ");
}

export function powerHistoryGeometry(series, start, end, width, height, smoothingSeconds = 0, language, { signed = false, band, profileWeek, timezone } = {}) {
  const watts = series.filter(({ unit }) => unit === "W" || unit === "kW").map((item) => ({
    ...item, points: item.points.map(([time, value]) => [time, signed || value >= 0 ? value * (item.unit === "kW" ? 1000 : 1) : NaN]),
  }));
  const powerBand = band?.map((value) => Number.isFinite(value) ? value * (series[0]?.unit === "kW" ? 1000 : 1) : NaN);
  const powerProfileWeek = profileWeek ? Object.fromEntries(Object.entries(profileWeek).map(([weekday, hours]) => [weekday, hours.map((point) => point.ready ? {
    ...point,
    band_low: point.band_low * (series[0]?.unit === "kW" ? 1000 : 1),
    band_high: point.band_high * (series[0]?.unit === "kW" ? 1000 : 1),
  } : point)])) : null;
  return historyGeometry(watts, start, end, width, height, smoothingSeconds, language, { power: true, band: powerBand, profileWeek: powerProfileWeek, timezone });
}

export function historyGeometry(series, start, end, width, height, smoothingSeconds = 0, language, { power = false, band, profileWeek, timezone } = {}) {
  if (!(end > start) || !series.length) return null;
  const right = width - 8;
  const top = 8;
  const bottom = height - 24;
  const plotHeight = bottom - top;
  const normalized = series.map((item) => {
    const smoothed = smoothHistory(item.points.filter(([time]) => time <= end), smoothingSeconds);
    const visible = smoothed.filter(([time]) => time >= start);
    const previous = smoothed.findLast(([time]) => time < start);
    if (previous && (!visible.length || visible[0][0] > start)) visible.unshift([start, previous[1]]);
    return { ...item, points: visible };
  }).filter((item) => item.points.some(([, value]) => Number.isFinite(value)));
  if (!normalized.length) return null;
  const hasBand = band?.every(Number.isFinite) && band[1] >= band[0];
  let minValue = hasBand ? band[0] : Infinity;
  let maxValue = hasBand ? band[1] : -Infinity;
  if (profileWeek) {
    for (const hours of Object.values(profileWeek)) {
      for (const point of hours) {
        if (!point?.ready) continue;
        if (Number.isFinite(point.band_low)) minValue = Math.min(minValue, point.band_low);
        if (Number.isFinite(point.band_high)) maxValue = Math.max(maxValue, point.band_high);
      }
    }
  }
  for (const item of normalized) {
    for (const [, value] of item.points) {
      if (!Number.isFinite(value)) continue;
      minValue = Math.min(minValue, value);
      maxValue = Math.max(maxValue, value);
    }
  }
  if (power) {
    minValue = Math.min(0, minValue);
    maxValue = Math.max(0, maxValue);
    const roughStep = (maxValue - minValue || 1) / 4;
    const magnitude = 10 ** Math.floor(Math.log10(roughStep));
    const fraction = roughStep / magnitude;
    const step = (fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10) * magnitude;
    minValue = Math.floor(minValue / step) * step;
    maxValue = Math.ceil(maxValue / step) * step;
    if (maxValue === minValue) maxValue += step;
  } else {
    const pad = (maxValue - minValue) * 0.05 || Math.max(Math.abs(minValue) * 0.01, 1e-6);
    minValue -= pad;
    maxValue += pad;
  }
  const span = maxValue - minValue;
  const formatValue = new Intl.NumberFormat(language, {
    maximumFractionDigits: power ? 1 : Math.max(0, Math.min(20, 1 - Math.floor(Math.log10(span / 4)))),
  });
  const grid = Array.from({ length: 5 }, (_, index) => {
    const value = minValue + span * (4 - index) / 4;
    const kilowatts = power && Math.abs(value) >= 1000;
    return { y: round1(top + plotHeight * index / 4), label: formatValue.format(kilowatts ? value / 1000 : value), unit: power ? kilowatts ? "kW" : "W" : normalized[0].unit };
  });
  const left = Math.max(42, Math.min(width / 3, Math.max(...grid.map(({ label, unit }) => `${label} ${unit || ""}`.length)) * 6 + 8));
  const plotWidth = right - left;
  const x = (time) => round1(left + Math.min(1, Math.max(0, (time - start) / (end - start))) * plotWidth);
  const y = (value) => round1(bottom - Math.min(1, Math.max(0, (value - minValue) / span)) * plotHeight);
  const ticks = [0, 0.5, 1].map((fraction) => {
    const time = start + (end - start) * fraction;
    return { x: round1(left + plotWidth * fraction), label: new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit" }).format(time * 1000) };
  });
  const lines = normalized.map((item) => {
    const last = item.points[item.points.length - 1];
    const path = smoothCurvePath(item.points, x, y, last && Number.isFinite(last[1]) ? right : null);
    return path ? { role: item.role, label: item.label, color: item.color, path } : null;
  }).filter((item) => item);
  return { left, right, top, bottom, grid, ticks, lines, minValue, maxValue, start, end, language, power, series: normalized, band: hasBand ? band : null, profileWeek: profileWeek || null, timezone: timezone || null, bandTop: hasBand && !profileWeek ? y(band[1]) : null, bandBottom: hasBand && !profileWeek ? y(band[0]) : null };
}

function historyHeading(title, config, hass) {
  const heading = el("div", "history-heading");
  const smoothing = config.smoothing_minutes;
  const caption = widgetLanguage(hass) === "en"
    ? `Last ${config.history_hours} h${smoothing ? ` · smoothed ${smoothing} min` : ""}`
    : `Letzte ${config.history_hours} h${smoothing ? ` · geglättet ${smoothing} min` : ""}`;
  heading.append(el("h3", null, title), el("span", "history-caption", caption));
  return heading;
}



/** Horizontal timeline segments in percent of the window; open findings last until `end`. */
export function timelineSegments(findings, start, end) {
  if (!(end > start)) return [];
  return findings.flatMap((finding) => {
    const from = Date.parse(finding.since) / 1000;
    const to = finding.resolved ? Date.parse(finding.resolved) / 1000 : end;
    if (!Number.isFinite(from) || !Number.isFinite(to) || to < start || from > end) return [];
    const left = Math.max(0, (Math.max(from, start) - start) / (end - start)) * 100;
    const right = Math.min(1, (Math.min(to, end) - start) / (end - start)) * 100;
    return [{ left: round1(left), width: round1(Math.max(0.5, right - left)), type: finding.type, category: finding.category, open: !finding.resolved }];
  });
}

const findingTexts = {
  deviation: "Außerhalb des Normalbereichs",
  counter_glitch: "Zählersprung (kurzzeitig gesunken)",
  counter_decrease: "Zählerstand gesunken",
  no_data: "Keine Werte",
};
const statusTexts = {
  ok: ["OK", "var(--success-color, #427a3b)"],
  learning: ["Lernt", "var(--info-color, #22766d)"],
  checking: ["Wird geprüft", "var(--warning-color, #b57912)"],
  problem: ["Auffällig", "var(--error-color, #b34f55)"],
  acknowledged: ["Bestätigt", "var(--secondary-text-color)"],
  no_data: ["Keine Werte", "var(--warning-color, #b57912)"],
  unsupported: ["Nicht unterstützt", "var(--secondary-text-color)"],
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function svg(tag, attributes = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  return node;
}

const HISTORY_DEFAULTS = { show_history: false, history_hours: 6, smoothing_minutes: 0 };
const ANOMALY_DEFAULTS = { show_header: true, show_monitors: true, show_recent: true, ...HISTORY_DEFAULTS, show_learning_bar: false, show_timeline: false, timeline_days: 7 };
const HISTORY_REFRESH_MS = 300000;

function formatTime(iso, language) {
  const stamp = Date.parse(iso);
  return Number.isFinite(stamp) ? new Intl.DateTimeFormat(language, { dateStyle: "short", timeStyle: "short" }).format(stamp) : "";
}

export class PowermeshAnomalyCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        ha-card { overflow: hidden; }
        header { display: flex; align-items: center; gap: 12px; padding: 20px 20px 8px; }
        ha-card.no-header header { display: none; }
        ha-card.no-header .body { padding-top: 12px; }
        header ha-icon { color: var(--primary-color); flex: none; }
        h2 { flex: 1; min-width: 0; margin: 0; font-size: 20px; font-weight: 600; overflow-wrap: anywhere; }
        .count { font-size: 12px; padding: 2px 8px; border-radius: 12px; background: var(--secondary-background-color); }
        .count.alert { background: var(--error-color, #b34f55); color: var(--text-primary-color, #fff); }
        section { padding: 4px 16px 12px; }
        h3 { margin: 8px 0 4px; font-size: 14px; font-weight: 600; color: var(--secondary-text-color); }
        .finding, .monitor { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; padding: 10px 4px; border-top: 1px solid var(--divider-color); }
        .name { font-weight: 500; overflow-wrap: anywhere; }
        .meta { grid-column: 1 / -1; color: var(--secondary-text-color); font-size: 12px; overflow-wrap: anywhere; }
        .badge { font-size: 12px; align-self: start; color: var(--badge-color); }
        button { font: inherit; font-size: 13px; border-radius: 4px; border: 1px solid var(--primary-color); color: var(--primary-color); background: transparent; padding: 4px 10px; cursor: pointer; align-self: start; }
        button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
        .gauge { grid-column: 1 / -1; height: 14px; position: relative; border-radius: 7px; background: var(--secondary-background-color); }
        .band { position: absolute; top: 0; bottom: 0; border-radius: 7px; background: color-mix(in srgb, var(--success-color, #427a3b) 35%, transparent); }
        .marker { position: absolute; top: -2px; bottom: -2px; width: 3px; margin-left: -1px; border-radius: 2px; background: var(--primary-text-color); }
        .marker.outside { background: var(--error-color, #b34f55); }
        .empty { color: var(--secondary-text-color); font-size: 14px; padding: 8px 4px; }
        details summary { cursor: pointer; color: var(--secondary-text-color); font-size: 14px; padding: 8px 4px; }
        .progress { grid-column: 1 / -1; height: 6px; border-radius: 3px; background: var(--secondary-background-color); overflow: hidden; }
        .progress > div { height: 100%; background: var(--info-color, #22766d); }
        .monitor-history { grid-column: 1 / -1; min-width: 0; margin-top: 8px; --history-band-color: color-mix(in srgb, var(--success-color, #427a3b) 30%, transparent); }
        ${HISTORY_CHART_STYLES}
        .timeline { position: relative; height: 18px; margin: 4px 4px 2px; border-radius: 4px; background: var(--secondary-background-color); }
        .timeline span { position: absolute; top: 3px; bottom: 3px; border-radius: 3px; background: var(--error-color, #b34f55); }
        .timeline span.data_quality { background: var(--warning-color, #b57912); }
        .timeline span.done { opacity: 0.55; }
        .timeline-axis { display: flex; justify-content: space-between; color: var(--secondary-text-color); font-size: 11px; padding: 0 4px 4px; }
        .legend { display: flex; flex-wrap: wrap; gap: 12px; color: var(--secondary-text-color); font-size: 11px; padding: 0 4px; }
        .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 4px; vertical-align: -1px; background: var(--error-color, #b34f55); }
        .legend i.data_quality { background: var(--warning-color, #b57912); }
      </style>
      <ha-card><header><ha-icon icon="mdi:alert-decagram-outline"></ha-icon><h2></h2><span class="count"></span></header><div class="body"></div></ha-card>`;
  }

  static getConfigElement() { return document.createElement("powermesh-anomaly-card-editor"); }

  static getStubConfig(hass) {
    const entity = Object.values(hass.states).find((state) => Array.isArray(state.attributes?.monitors) && Array.isArray(state.attributes?.findings))?.entity_id;
    return entity ? { entity, show_header: true } : { show_header: true };
  }

  setConfig(config) {
    const text = (value) => widgetText(this._hass || cardPickerHass(), value);
    if (!config || typeof config !== "object") throw new Error(text("Konfiguration fehlt"));
    if (config.entity != null && config.entity !== "" && (typeof config.entity !== "string" || !/^sensor\.[a-z0-9_]+$/.test(config.entity))) {
      throw new Error(text("Bitte den Sensor „Offene Auffälligkeiten“ auswählen"));
    }
    if (config.title != null && (typeof config.title !== "string" || config.title.length > 120)) throw new Error(text("Titel ungültig"));
    if (config.history_hours != null && (!Number.isInteger(config.history_hours) || config.history_hours < 1 || config.history_hours > 48)) {
      throw new Error(text("Verlauf: 1 bis 48 Stunden"));
    }
    if (config.smoothing_minutes != null && (!Number.isInteger(config.smoothing_minutes) || config.smoothing_minutes < 0 || config.smoothing_minutes > 60)) {
      throw new Error(text("Glättung: 0 bis 60 Minuten"));
    }
    if (config.timeline_days != null && (!Number.isInteger(config.timeline_days) || config.timeline_days < 1 || config.timeline_days > 30)) {
      throw new Error(text("Zeitleiste: 1 bis 30 Tage"));
    }
    this._config = { ...ANOMALY_DEFAULTS, ...config };
    this.render();
  }

  set hass(hass) { this._hass = hass; this.render(); }

  getCardSize() { return 5; }

  _acknowledge(findingId) {
    this._hass.callService("powermesh_energy", "acknowledge", { finding_id: findingId });
  }

  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  async _loadHistory(entityIds) {
    const hours = this._config.history_hours;
    const key = `${hours}|${entityIds.join(",")}`;
    if (this._historyLoading || (this._historyKey === key && Date.now() - this._historyAt < HISTORY_REFRESH_MS)) return;
    this._historyLoading = true;
    const end = Date.now();
    const start = end - hours * 3600000;
    try {
      // Reads Home Assistant's own recorder history; nothing is stored or sent elsewhere.
      const result = await this._hass.callWS({
        type: "history/history_during_period", start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
        entity_ids: entityIds, minimal_response: true, no_attributes: true, significant_changes_only: false,
      });
      const series = {};
      for (const id of entityIds) {
        series[id] = (Array.isArray(result?.[id]) ? result[id] : []).map((item) => [
          Number(item.lu ?? item.lc ?? Date.parse(item.last_updated ?? item.last_changed) / 1000),
          numericState(item.s ?? item.state),
        ]);
      }
      this._history = { start: start / 1000, end: end / 1000, series };
    } catch {
      this._history = { error: true };
    } finally {
      this._historyKey = key;
      this._historyAt = Date.now();
      this._historyLoading = false;
      this.render();
    }
  }

  _renderProfileCurve(container, monitor, profileWeek, language) {
    if (!profileWeek) return;
    const text = (value) => widgetText(this._hass, value);
    const weekday = Object.keys(profileWeek).map((key) => Number(key)).includes(monitor.profile_key ? Number(monitor.profile_key.split("-")[0]) : -1)
      ? monitor.profile_key.split("-")[0]
      : Object.keys(profileWeek)[0];
    const points = (profileWeek[weekday] || []).filter((point) => point.ready);
    if (!points.length) return;

    const width = 360;
    const height = 156;
    const left = 42;
    const right = width - 8;
    const top = 8;
    const bottom = height - 24;
    const values = points.flatMap((point) => [point.band_low, point.reference, point.band_high].filter(Number.isFinite));
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const x = (index) => left + (index / 23) * (right - left);
    const y = (value) => bottom - ((value - min) / span) * (bottom - top);

    const svgChart = svg("svg", { class: "energy-chart", viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: "none", role: "img", "aria-label": `${text("Dynamischer Normalbereich")}: ${monitor.name || monitor.entity_id}` });
    for (let index = 0; index <= 4; index++) {
      const yLine = top + ((bottom - top) * index / 4);
      svgChart.append(svg("line", { class: "energy-grid", x1: left, x2: right, y1: yLine, y2: yLine, opacity: 0.45 }));
    }

    const bandPath = [
      ...points.map((point, index) => `${index === 0 ? "M" : "L"} ${x(index)} ${y(point.band_high)}`),
      ...points.slice().reverse().map((point, index) => `L ${x(points.length - 1 - index)} ${y(point.band_low)}`),
      "Z",
    ].join(" ");
    svgChart.append(svg("path", { class: "profile-band", d: bandPath, fill: ANOMALY_PROFILE_COLORS.band, "fill-opacity": "1" }));

    const line = (field, className) => {
      const path = points.map((point, index) => `${index === 0 ? "M" : "L"} ${x(index)} ${y(point[field])}`).join(" ");
      svgChart.append(svg("path", { class: className, d: path, fill: "none" }));
    };
    line("band_high", "profile-upper");
    line("reference", "profile-reference");
    line("band_low", "profile-lower");

    [0, 6, 12, 18, 23].forEach((hour) => {
      const label = svg("text", { class: "energy-axis", x: x(hour), y: height - 5, "text-anchor": hour === 0 ? "start" : hour === 23 ? "end" : "middle" });
      label.textContent = `${String(hour).padStart(2, "0")}:00`;
      svgChart.append(label);
    });

    const legend = el("div", "history-legend");
    legend.append(
      el("span", "history-legend-item", `${text("Obergrenze")}: ${text("dynamisch")}`),
      el("span", "history-legend-item", `${text("Untergrenze")}: ${text("dynamisch")}`),
    );
    container.append(svgChart, legend);
  }

  _renderMonitorHistory(monitor, language) {
    const container = el("div", "monitor-history");
    if (typeof container.style?.setProperty === "function") {
      container.style.setProperty("--anomaly-profile-upper", ANOMALY_PROFILE_COLORS.upper);
      container.style.setProperty("--anomaly-profile-reference", ANOMALY_PROFILE_COLORS.reference);
      container.style.setProperty("--anomaly-profile-lower", ANOMALY_PROFILE_COLORS.lower);
      container.style.setProperty("--anomaly-profile-band", ANOMALY_PROFILE_COLORS.band);
    }
    const text = (value) => widgetText(this._hass, value);
    container.append(historyHeading(text("Verlauf"), this._config, this._hass));
    const message = (text) => {
      container.append(el("div", "history-empty", text));
      return container;
    };
    let history = this._history;
    const rawProfileWeek = monitor.profile_week ?? monitor.profileWeek ?? (monitor.profile_day ? Object.fromEntries(Array.from({ length: 7 }, (_, weekday) => [String(weekday), monitor.profile_day])) : null);
    const hasReadyProfile = Boolean(rawProfileWeek && Object.values(rawProfileWeek).some((hours) => Array.isArray(hours) && hours.some((point) => point?.ready)));
    const profileWeek = hasReadyProfile ? rawProfileWeek : null;
    const buildProfileFallback = () => {
      const end = Date.now() / 1000;
      const start = end - this._config.history_hours * 3600;
      const fallbackPoints = [];
      for (let time = start; time <= end; time += 3600) {
        const profile = profilePoint(profileWeek, time, this._hass?.config?.time_zone);
        if (profile?.ready) fallbackPoints.push([time, profile.reference]);
      }
      return { start, end, points: fallbackPoints };
    };
    const hasHistory = Boolean(history && this._historyKey?.split("|")[1]?.split(",").includes(monitor.entity_id));
    let points = [];
    let usedProfileFallback = false;
    if (!hasHistory) {
      if (this._historyLoading || !profileWeek) return message(text("Verlauf wird geladen …"));
      const fallback = buildProfileFallback();
      points = fallback.points;
      history = { start: fallback.start, end: fallback.end, series: { [monitor.entity_id]: points } };
      usedProfileFallback = true;
    } else {
      points = history.error ? [] : (history.series[monitor.entity_id] || []);
      if (!points.some(([, value]) => Number.isFinite(value)) && profileWeek) {
        const fallback = buildProfileFallback();
        points = fallback.points;
        history = { start: fallback.start, end: fallback.end, series: { [monitor.entity_id]: points } };
        usedProfileFallback = true;
      }
    }
    const label = monitor.name || monitor.entity_id;
    if (history.error && !points.length) return message(text("Verlauf nicht verfügbar."));
    const series = [{ label: usedProfileFallback ? `${text("Gelernter Verlauf")}: ${label}` : label, unit: monitor.unit, color: ANOMALY_PROFILE_COLORS.reference, points }];
    const band = monitor.kind === "baseline" ? [monitor.band_low, monitor.band_high] : undefined;
    const geometryForUnit = monitor.unit === "W" || monitor.unit === "kW" ? powerHistoryGeometry : historyGeometry;
    const geometry = geometryForUnit(series, history.start, history.end, HISTORY_CHART_WIDTH, HISTORY_CHART_HEIGHT, this._config.smoothing_minutes * 60, language, { signed: true, band, profileWeek, timezone: this._hass?.config?.time_zone });
    if (!geometry) return message(text("Keine Werte im Zeitraum."));
    const chartContainer = el("div", "history-chart");
    const description = `${text("Verlauf")}: ${label}${geometry.bandTop != null ? ` ${text("mit Normalbereich")}` : ""}`;
    const previous = [...(this.shadowRoot.querySelectorAll?.("powermesh-history-plot") || [])].find((plot) => plot.description === description);
    renderHistoryChart(chartContainer, geometry, series, description, previous, this._hass);
    container.append(chartContainer);
    return container;
  }

  _timeline(findings, language) {
    const end = Date.now() / 1000;
    const start = end - this._config.timeline_days * 86400;
    const section = el("section");
    const text = (value) => widgetText(this._hass, value);
    section.append(el("h3", null, `${text("Zeitleiste")} (${this._config.timeline_days} ${text("Tage")})`));
    const bar = el("div", "timeline");
    bar.setAttribute("role", "img");
    const segments = timelineSegments(findings, start, end);
    bar.setAttribute("aria-label", `${segments.length} ${text("Auffälligkeiten im Zeitraum")}`);
    findings.forEach((finding) => {
      const [segment] = timelineSegments([finding], start, end);
      if (!segment) return;
      const span = el("span", `${segment.category === "data_quality" ? "data_quality" : "behavior"}${segment.open ? "" : " done"}`);
      span.style.left = `${segment.left}%`;
      span.style.width = `${segment.width}%`;
      span.title = `${finding.name || finding.entity_id}: ${text(findingTexts[finding.type] || finding.type)}, ${formatTime(finding.since, language)}`;
      bar.append(span);
    });
    const axis = el("div", "timeline-axis");
    const date = (seconds) => new Intl.DateTimeFormat(language, { dateStyle: "short" }).format(seconds * 1000);
    axis.append(el("span", null, date(start)), el("span", null, text("jetzt")));
    const legend = el("div", "legend");
    const item = (category, text) => { const entry = el("span"); entry.append(el("i", category), document.createTextNode(text)); return entry; };
    legend.append(item("behavior", text("Verhalten")), item("data_quality", text("Datenqualität")), el("span", null, text("blass = beendet")));
    section.append(bar, axis, legend);
    return section;
  }

  _finding(finding, language) {
    const text = (value) => widgetText(this._hass, value);
    const row = el("div", "finding");
    row.append(el("span", "name", finding.name || finding.entity_id));
    if (finding.acknowledged) {
      row.append(el("span", "badge", text("Bestätigt")));
    } else {
      const button = el("button", null, text("Bestätigen"));
      button.type = "button";
      button.addEventListener("click", () => this._acknowledge(finding.id));
      row.append(button);
    }
    const parts = [text(findingTexts[finding.type] || finding.type), finding.area, `${text("seit")} ${formatTime(finding.since, language)}`];
    if (finding.type === "deviation" && Number.isFinite(finding.band_low)) {
      parts.push(`${text("Normal")} ${finding.band_low} – ${finding.band_high} ${finding.unit || ""}`.trim());
    }
    if (finding.resolved) parts.push(`${text("beendet")} ${formatTime(finding.resolved, language)}`);
    row.append(el("span", "meta", parts.filter(Boolean).join(" · ")));
    return row;
  }

  _monitor(monitor, language) {
    const text = (value) => widgetText(this._hass, value);
    const row = el("div", "monitor");
    const name = el("span", "name", monitor.name || monitor.entity_id);
    name.style.cursor = "pointer";
    name.addEventListener("click", () => this._moreInfo(monitor.entity_id));
    const [label, color] = statusTexts[monitor.status] || [monitor.status, "var(--secondary-text-color)"];
    const badge = el("span", "badge", text(label));
    badge.style.setProperty("--badge-color", color);
    row.append(name, badge);
    const state = this._hass.states[monitor.entity_id];
    const value = state && !["unknown", "unavailable"].includes(state.state) ? Number(state.state) : NaN;
    const parts = [monitor.area];
    if (Number.isFinite(value)) parts.push(`${new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(value)} ${monitor.unit || ""}`.trim());
    if (monitor.status === "learning" && Number.isFinite(monitor.learning)) parts.push(`${text("Lernfortschritt")} ${Math.round(monitor.learning * 100)} %`);
    if (monitor.kind === "counter") parts.push(text("Zählerprüfung"));
    row.append(el("span", "meta", parts.filter(Boolean).join(" · ")));
    if (this._config.show_learning_bar && monitor.status === "learning" && Number.isFinite(monitor.learning)) {
      const progress = el("div", "progress");
      progress.setAttribute("role", "progressbar");
      progress.setAttribute("aria-valuemin", "0");
      progress.setAttribute("aria-valuemax", "100");
      progress.setAttribute("aria-valuenow", String(Math.round(monitor.learning * 100)));
      progress.setAttribute("aria-label", text("Lernfortschritt"));
      const fill = el("div");
      fill.style.width = `${Math.min(100, Math.max(0, monitor.learning * 100))}%`;
      progress.append(fill);
      row.append(progress);
    }
    const geometry = monitor.kind === "baseline" ? bandGeometry(value, monitor.band_low, monitor.band_high) : null;
    if (geometry) {
      const gauge = el("div", "gauge");
      gauge.title = `${text("Normalbereich")} ${monitor.band_low} – ${monitor.band_high} ${monitor.unit || ""}`.trim();
      const band = el("div", "band");
      band.style.left = `${geometry.bandStart}%`;
      band.style.width = `${geometry.bandEnd - geometry.bandStart}%`;
      gauge.append(band);
      if (geometry.marker != null) {
        const marker = el("div", `marker${geometry.outside ? " outside" : ""}`);
        marker.style.left = `${geometry.marker}%`;
        gauge.append(marker);
      }
      row.append(gauge);
    }
    if (this._config.show_history) row.append(this._renderMonitorHistory(monitor, language));
    return row;
  }

  render() {
    if (!this._config || !this._hass) return;
    const showHeader = Boolean(this._config.show_header ?? this._config.show_title ?? true);
    const cardEl = this.shadowRoot.querySelector("ha-card");
    if (cardEl) cardEl.classList.toggle("no-header", !showHeader);
    const language = this._hass.locale?.language || "de";
    const text = (value) => widgetText(this._hass, value);
    const state = this._hass.states[this._config.entity];
    const attributes = state?.attributes || {};
    this.shadowRoot.querySelector("h2").textContent = this._config.title || text("Powermesh Auffälligkeiten");
    const active = Number(state?.state) || 0;
    const count = this.shadowRoot.querySelector(".count");
    count.textContent = state ? `${active} ${text("offen")}` : "";
    count.classList.toggle("alert", active > 0);
    const sections = [];
    if (!state) {
      sections.push(el("div", "empty", text("Sensor „Offene Auffälligkeiten“ auswählen.")));
    } else {
      const findings = el("section");
      findings.append(el("h3", null, text("Auffälligkeiten")));
      const list = Array.isArray(attributes.findings) ? attributes.findings : [];
      if (list.length) list.forEach((finding) => findings.append(this._finding(finding, language)));
      else findings.append(el("div", "empty", text("Keine offenen Auffälligkeiten.")));
      sections.push(findings);
      const monitors = Array.isArray(attributes.monitors) ? attributes.monitors : [];
      if (this._config.show_monitors && this._config.show_history && monitors.length) {
        this._loadHistory(monitors.map((monitor) => monitor.entity_id).filter((id) => /^sensor\.[a-z0-9_]+$/.test(id)).sort());
      }
      if (this._config.show_monitors && monitors.length) {
        const section = el("section");
        section.append(el("h3", null, text("Überwachte Sensoren")));
        monitors.forEach((monitor) => section.append(this._monitor(monitor, language)));
        sections.push(section);
      }
      const recent = Array.isArray(attributes.recent) ? attributes.recent : [];
      if (this._config.show_timeline) sections.push(this._timeline([...list, ...recent], language));
      if (this._config.show_recent && recent.length) {
        const details = el("details");
        details.open = this._recentOpen === true;
        details.addEventListener("toggle", () => { this._recentOpen = details.open; });
        details.append(el("summary", null, `${text("Zuletzt beendet")} (${recent.length})`));
        recent.forEach((finding) => details.append(this._finding({ ...finding, acknowledged: true }, language)));
        const section = el("section");
        section.append(details);
        sections.push(section);
      }
    }
    this.shadowRoot.querySelector(".body").replaceChildren(...sections);
  }
}

class PowermeshAnomalyCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._form = document.createElement("ha-form");
    this._form.schema = [
      { name: "title", selector: { text: {} } },
      { name: "show_header", selector: { boolean: {} } },
      { name: "entity", selector: { entity: { domain: "sensor", integration: "powermesh_energy" } } },
      { name: "show_monitors", selector: { boolean: {} } },
      { name: "show_recent", selector: { boolean: {} } },
      { name: "show_learning_bar", selector: { boolean: {} } },
      { name: "show_history", selector: { boolean: {} } },
      { name: "history_hours", selector: { number: { min: 1, max: 48, mode: "box", unit_of_measurement: "h" } } },
      { name: "smoothing_minutes", selector: { number: { min: 0, max: 60, mode: "box", unit_of_measurement: "min" } } },
      { name: "show_timeline", selector: { boolean: {} } },
      { name: "timeline_days", selector: { number: { min: 1, max: 30, mode: "box", unit_of_measurement: "d" } } },
    ];
    this._form.computeLabel = ({ name }) => widgetText(this._hass, ({
      title: "Titel", show_header: "Kopfbereich mit Titel anzeigen", entity: "Offene Auffälligkeiten", show_monitors: "Überwachte Sensoren zeigen", show_recent: "Beendete Auffälligkeiten zeigen",
      show_learning_bar: "Lernfortschritt als Balken", show_history: "Verlaufsdiagramm mit Normalbereich", history_hours: "Verlaufszeitraum", smoothing_minutes: "Glättung (0 = aus)",
      show_timeline: "Zeitleiste der Auffälligkeiten", timeline_days: "Zeitleistenzeitraum",
    })[name] || name);
    this._form.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      this._config = { ...this._config, ...event.detail.value };
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
    });
    this.shadowRoot.append(this._form);
  }
  setConfig(config) { this._config = { ...ANOMALY_DEFAULTS, ...config }; this._form.data = this._config; }
  set hass(hass) { this._hass = hass; this._form.hass = hass; }
}

if (!customElements.get("powermesh-anomaly-card")) customElements.define("powermesh-anomaly-card", PowermeshAnomalyCard);
if (!customElements.get("powermesh-anomaly-card-editor")) customElements.define("powermesh-anomaly-card-editor", PowermeshAnomalyCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "powermesh-anomaly-card")) {
  window.customCards.push({ type: "powermesh-anomaly-card", get name() { return cardPickerText("Powermesh Auffälligkeiten"); }, get description() { return cardPickerText("Lokale Auffälligkeiten und Normalbereiche"); }, preview: true });
}
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "powermesh-energy-card")) {
  window.customCards.push({ type: "powermesh-energy-card", get name() { return cardPickerText("Powermesh Energie"); }, get description() { return cardPickerText("Lokale Energieübersicht"); }, preview: true });
}


export const VFD_SEGMENTS = {
  "0": ["a", "b", "c", "d", "e", "f"],
  "1": ["b", "c"],
  "2": ["a", "b", "d", "e", "g"],
  "3": ["a", "b", "c", "d", "g"],
  "4": ["b", "c", "f", "g"],
  "5": ["a", "c", "d", "f", "g"],
  "6": ["a", "c", "d", "e", "f", "g"],
  "7": ["a", "b", "c"],
  "8": ["a", "b", "c", "d", "e", "f", "g"],
  "9": ["a", "b", "c", "d", "f", "g"],
  "-": ["g"],
};

export function formatMeterDigits(value, decimals = 1, minIntegerDigits = 6, language = "de") {
  if (value == null || !Number.isFinite(Number(value))) return null;
  const num = Number(value);
  const clampedDec = Math.max(0, Math.min(3, Math.round(Number(decimals) || 0)));
  const factor = 10 ** clampedDec;
  const rounded = Math.round(num * factor) / factor;
  const parts = rounded.toFixed(clampedDec).split(".");
  const intStr = parts[0].padStart(minIntegerDigits, "0");
  const decStr = parts[1] || "";

  const scaled = num * factor;
  const fractional = scaled - Math.floor(scaled);

  const digits = [];
  for (let i = 0; i < intStr.length; i++) {
    digits.push({ char: intStr[i], isDecimal: false, isRed: false, role: "integer", progress: 0 });
  }
  if (clampedDec > 0) {
    for (let i = 0; i < decStr.length; i++) {
      const isLast = i === decStr.length - 1;
      digits.push({
        char: decStr[i],
        isDecimal: true,
        isRed: true,
        role: "decimal",
        progress: isLast && fractional > 0.01 && fractional < 0.99 ? Math.round(fractional * 100) / 100 : 0,
      });
    }
  } else if (fractional > 0.01 && fractional < 0.99 && digits.length > 0) {
    digits[digits.length - 1].progress = Math.round(fractional * 100) / 100;
  }
  return {
    raw: num,
    intStr,
    decStr,
    clampedDec,
    formatted: clampedDec > 0 ? `${intStr}${new Intl.NumberFormat(language).formatToParts(1.1).find((part) => part.type === "decimal").value}${decStr}` : intStr,
    digits,
  };
}

export function ferrarisSpeed(powerWatts) {
  if (powerWatts == null || !Number.isFinite(Number(powerWatts))) {
    return { duration: 0, reverse: false, active: false, power: 0 };
  }
  const power = Number(powerWatts);
  const abs = Math.abs(power);
  if (abs < 2) return { duration: 0, reverse: false, active: false, power };
  const duration = Math.max(0.8, Math.min(30, 2400 / abs));
  return {
    duration: Math.round(duration * 10) / 10,
    reverse: power < 0,
    active: true,
    power,
  };
}

export function computeFerrarisDrumPositions(rawValue, decimals = 1, minIntegerDigits = 6) {
  if (rawValue == null || !Number.isFinite(Number(rawValue))) return null;
  const clampedDec = Math.max(0, Math.min(3, Math.round(Number(decimals) || 0)));
  const factor = 10 ** clampedDec;
  const absVal = Math.abs(Number(rawValue));
  const intFloor = Math.floor(absVal);
  const intDigitsCount = Math.max(minIntegerDigits, String(intFloor).length);
  const totalDrums = intDigitsCount + clampedDec;
  const scaled = absVal * factor;

  const positions = new Array(totalDrums);
  for (let idx = totalDrums - 1; idx >= 0; idx--) {
    const placeFromRight = totalDrums - 1 - idx;
    if (placeFromRight === 0) {
      const rem = scaled % 10;
      positions[idx] = rem < 0.005 ? 0 : rem > 9.995 ? 0 : Math.round(rem * 1000) / 1000;
    } else {
      const divisor = 10 ** placeFromRight;
      // Add tiny epsilon to avoid float floor drift like 2.9999999999999996
      const baseDigit = Math.floor((scaled + 1e-9) / divisor) % 10;
      const rightPos = positions[idx + 1];
      const carry = rightPos > 9 ? rightPos - 9 : 0;
      positions[idx] = Math.round((baseDigit + carry) * 1000) / 1000;
    }
  }
  return positions;
}

export function ferrarisSerialNumber(seedText) {
  const str = String(seedText || "powermesh.ferraris");
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const sixDigits = String((hash >>> 0) % 1000000).padStart(6, "0");
  return `21 ${sixDigits.slice(0, 3)} ${sixDigits.slice(3, 6)}`;
}

export function energyToWh(value, unit) {
  if (value == null || !Number.isFinite(Number(value))) return null;
  const num = Number(value);
  const u = unit == null || unit === "" ? "kWh" : String(unit).trim();
  if (u === "Wh") return num;
  if (u === "kWh") return num * 1000;
  if (u === "MWh") return num * 1000000;
  if (u === "GWh") return num * 1000000000;
  if (u === "GJ") return num * (1000000 / 3.6);
  if (u === "MJ") return num * (1000 / 3.6);
  return null;
}

function decayedEstimatedPower(entry, nowMs) {
  if (!entry || entry.estimatedWatts == null) return null;
  if (entry.estimatedWatts === 0) return 0;
  const last = entry.samples[entry.samples.length - 1];
  if (!last) return null;
  const elapsedSec = Math.max(0, (nowMs - last.time) / 1000);
  if (elapsedSec > 3600) return 0;
  const holdSec = Math.min(1800, Math.max(45, (entry.lastIntervalSec || 60) * 1.5));
  if (elapsedSec <= holdSec) return entry.estimatedWatts;
  const decayed = entry.estimatedWatts * (holdSec / elapsedSec);
  return Math.abs(decayed) < 2 ? 0 : decayed;
}

export function estimatePowerFromEnergyChanges(store, entityId, currentVal, unit, options = {}) {
  if (!store || !entityId) return null;
  const nowMs = Number.isFinite(options.nowMs) ? options.nowMs : Date.now();
  const existing = store.get(entityId);
  if (currentVal == null || !Number.isFinite(Number(currentVal))) {
    return decayedEstimatedPower(existing, nowMs);
  }
  const currentWh = energyToWh(currentVal, unit);
  if (currentWh == null) return null;

  const rawStamp = options.sampleTimeMs;
  const stamp = Number.isFinite(rawStamp) && rawStamp <= nowMs + 60000 ? rawStamp : nowMs;
  if (!existing || !Array.isArray(existing.samples) || existing.samples.length === 0) {
    store.set(entityId, {
      samples: [{ val: Number(currentVal), wh: currentWh, time: stamp }],
      estimatedWatts: null,
      lastStepWh: null,
      lastIntervalSec: null,
    });
    return null;
  }

  const last = existing.samples[existing.samples.length - 1];
  if (Math.abs(currentWh - last.wh) < 1e-6) {
    return decayedEstimatedPower(existing, nowMs);
  }

  const effectiveTime = stamp > last.time ? stamp : nowMs > last.time ? nowMs : last.time;
  let anchor = null;
  for (let i = existing.samples.length - 1; i >= 0; i--) {
    if ((effectiveTime - existing.samples[i].time) / 1000 >= 0.5) {
      anchor = existing.samples[i];
      break;
    }
  }

  if (!anchor) {
    return decayedEstimatedPower(existing, nowMs);
  }

  const dtSec = (effectiveTime - anchor.time) / 1000;
  if (dtSec > 7200) {
    existing.samples = [{ val: Number(currentVal), wh: currentWh, time: effectiveTime }];
    existing.estimatedWatts = null;
    existing.lastStepWh = null;
    existing.lastIntervalSec = null;
    return null;
  }

  const deltaWh = currentWh - anchor.wh;
  if (deltaWh < 0 && (options.stateClass === "total_increasing" || currentWh < anchor.wh * 0.5)) {
    existing.samples = [{ val: Number(currentVal), wh: currentWh, time: effectiveTime }];
    existing.estimatedWatts = 0;
    existing.lastStepWh = null;
    return 0;
  }

  const instantWatts = (deltaWh * 3600) / dtSec;
  if (!Number.isFinite(instantWatts) || Math.abs(instantWatts) > 100000) {
    existing.samples = [{ val: Number(currentVal), wh: currentWh, time: effectiveTime }];
    return decayedEstimatedPower(existing, nowMs);
  }

  const prior = decayedEstimatedPower(existing, effectiveTime);
  const smoothed = prior != null && Math.abs(prior) >= 2 && Math.sign(prior) === Math.sign(instantWatts)
    ? instantWatts * 0.7 + prior * 0.3
    : instantWatts;

  existing.samples.push({ val: Number(currentVal), wh: currentWh, time: effectiveTime });
  if (existing.samples.length > 8) existing.samples.shift();
  existing.lastStepWh = Math.abs(deltaWh);
  existing.lastIntervalSec = dtSec;
  existing.estimatedWatts = smoothed;
  return decayedEstimatedPower(existing, nowMs);
}

export function isPowerSensor(state) {
  if (!state) return false;
  const devClass = state.attributes?.device_class;
  const unit = state.attributes?.unit_of_measurement;
  return devClass === "power" || ["W", "kW", "VA", "var"].includes(unit);
}

export function extractWatts(state) {
  if (!state || ["unknown", "unavailable"].includes(state.state)) return null;
  const val = Number(state.state);
  if (!Number.isFinite(val)) return null;
  const unit = state.attributes?.unit_of_measurement;
  if (unit === "kW") return val * 1000;
  return val;
}

export function resolveGridImportPower(hass, item) {
  if (!hass?.states) return null;

  // 1. Explicitly configured disk_power_entity
  if (item?.disk_power_entity && hass.states[item.disk_power_entity]) {
    const w = extractWatts(hass.states[item.disk_power_entity]);
    if (w != null) return w;
  }

  const allEntries = Object.entries(hass.states).map(([id, s]) => ({
    id: (s?.entity_id || id || "").toLowerCase(),
    state: s,
    friendlyName: (s?.attributes?.friendly_name || "").toLowerCase(),
  }));

  // 2. Look for configured grid_import_power in Powermesh overview sensors
  for (const { state: s } of allEntries) {
    const roles = s?.attributes?.roles;
    if (Array.isArray(roles?.grid_import_power) && roles.grid_import_power.length > 0) {
      let sum = 0;
      let found = false;
      for (const id of roles.grid_import_power) {
        const w = extractWatts(hass.states[id]);
        if (w != null) {
          sum += w;
          found = true;
        }
      }
      if (found) return sum;
    }
  }

  // 3. Sibling power sensor if item.entity is set (matching base device name)
  if (item?.entity) {
    const rawId = item.entity.replace(/^sensor\./, "").toLowerCase();
    const baseId = rawId.replace(/_?(total_in|total|energy|energie|kwh|zaehlerstand|zaehler|meter|consumption|bezug)_?/gi, "");
    if (baseId && baseId !== rawId) {
      const sibling = allEntries.find((e) => {
        if (!isPowerSensor(e.state)) return false;
        return e.id.includes(baseId) && (e.id.includes("power") || e.id.includes("leistung") || e.id.includes("watt") || e.id.includes("current"));
      });
      if (sibling) {
        const w = extractWatts(sibling.state);
        if (w != null) return w;
      }
    }
  }

  // 4. Dedicated Netzbezug / grid import power sensors
  const netzbezugCandidate = allEntries.find((e) => {
    if (!isPowerSensor(e.state)) return false;
    return (
      e.id.includes("grid_import") ||
      e.id.includes("netzbezug") ||
      e.id.includes("strom_bezug") ||
      e.id.includes("strombezug") ||
      e.friendlyName.includes("netzbezug") ||
      e.friendlyName.includes("grid import") ||
      e.friendlyName.includes("strombezug")
    );
  });
  if (netzbezugCandidate) {
    const w = extractWatts(netzbezugCandidate.state);
    if (w != null) return w;
  }

  // 5. General grid power sensor
  const gridPowerCandidate = allEntries.find((e) => {
    if (!isPowerSensor(e.state)) return false;
    return (
      e.id.includes("grid_power") ||
      e.id.includes("netzleistung") ||
      e.id.includes("leistung_netz") ||
      e.friendlyName.includes("netzleistung") ||
      e.friendlyName.includes("grid power")
    );
  });
  if (gridPowerCandidate) {
    const w = extractWatts(gridPowerCandidate.state);
    if (w != null) return w;
  }

  // 6. If item.entity itself is already a power sensor
  if (item?.entity && hass.states[item.entity]) {
    const s = hass.states[item.entity];
    if (isPowerSensor(s)) {
      return extractWatts(s);
    }
  }

  return null;
}

export function simulateDiscPhysics(currentVelocity, targetVelocity, dt, tau = 1.8) {
  const clampedDt = Math.max(0, Math.min(dt, 1.0));
  const alpha = 1 - Math.exp(-clampedDt / Math.max(0.01, tau));
  let v = currentVelocity + (targetVelocity - currentVelocity) * alpha;
  if (Math.abs(v) < 0.05 && targetVelocity === 0) {
    v = 0;
  }
  return v;
}

const safeRaf = typeof requestAnimationFrame === "function"
  ? requestAnimationFrame
  : (cb) => setTimeout(() => cb((typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now()), 16);
const safeCaf = typeof cancelAnimationFrame === "function"
  ? cancelAnimationFrame
  : (id) => clearTimeout(id);

export function meterStyleConfig(config) {
  if (!config) return [];
  if (Array.isArray(config.entities) && config.entities.length > 0) {
    return config.entities.map((item) => (typeof item === "string" ? { entity: item } : item));
  }
  if (config.entity) {
    return [{
      entity: config.entity,
      name: config.name,
      style: config.style,
      disk_power_entity: config.disk_power_entity,
      decimals: config.decimals,
      unit: config.unit,
    }];
  }
  return [];
}

export function renderVfdDigitSvg(char) {
  const active = VFD_SEGMENTS[char] || [];
  const seg = (id, points) => `<polygon class="seg ${active.includes(id) ? "on" : "off"}" points="${points}" />`;
  return `<svg viewBox="0 0 24 38" preserveAspectRatio="xMidYMid meet">` +
    seg("a", "4,2 18,2 16,5 6,5") +
    seg("b", "19,3 21,5 19,18 17,16 17,5") +
    seg("c", "19,20 21,22 19,35 17,33 17,22") +
    seg("d", "4,36 18,36 16,33 6,33") +
    seg("e", "3,20 5,22 5,33 3,35 1,33 1,22") +
    seg("f", "3,3 5,5 5,16 3,18 1,16 1,5") +
    seg("g", "4,19 6,17 16,17 18,19 16,21 6,21") +
    `</svg>`;
}


const FERRARIS_DRUM_HEIGHT = 32;
const FERRARIS_HISTORY_LOOKBACK_MS = 2 * 3600 * 1000;

function createFerrarisSvg(viewBox, innerMarkup, className = "") {
  const wrap = document.createElement("span");
  if (className) wrap.className = className;
  wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML = `<svg viewBox="${viewBox}" focusable="false">${innerMarkup}</svg>`;
  return wrap;
}

export function drawFerrarisDiscCanvas(canvas, position = 0, velocity = 0, reverse = false) {
  if (!canvas || typeof canvas.getContext !== "function") return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const cssW = canvas.clientWidth || 220;
  const cssH = canvas.clientHeight || 22;
  const dpr = Math.min(3, (typeof window !== "undefined" && window.devicePixelRatio) || 2);
  const pw = Math.max(120, Math.round(cssW * dpr));
  const ph = Math.max(16, Math.round(cssH * dpr));
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }

  const W = pw / dpr;
  const H = ph / dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  // 1. Deep recessed black cavity
  const cavityGrad = ctx.createLinearGradient(0, 0, 0, H);
  cavityGrad.addColorStop(0, "#010203");
  cavityGrad.addColorStop(0.3, "#090b0e");
  cavityGrad.addColorStop(0.7, "#090b0e");
  cavityGrad.addColorStop(1, "#010203");
  ctx.fillStyle = cavityGrad;
  ctx.fillRect(0, 0, W, H);

  const cx = W / 2;
  const R = W * 0.475;
  const discH = Math.max(7.5, Math.min(10.2, H * 0.72));
  const discTop = (H - discH) / 2;
  const discBottom = discTop + discH;

  // 2. Subtle vertical rotor spindle / axle in cavity above/below disc
  const shaftW = 2.4;
  const shaftGrad = ctx.createLinearGradient(cx - shaftW / 2, 0, cx + shaftW / 2, 0);
  shaftGrad.addColorStop(0, "#101216");
  shaftGrad.addColorStop(0.5, "#464b54");
  shaftGrad.addColorStop(1, "#0e1014");
  ctx.fillStyle = shaftGrad;
  ctx.fillRect(cx - shaftW / 2, 0.5, shaftW, H - 1);

  // 3. Front 3D cylindrical machined aluminum disc rim
  ctx.save();
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(cx - R, discTop, R * 2, discH, 0.8);
  } else {
    ctx.rect(cx - R, discTop, R * 2, discH);
  }
  ctx.clip();

  const rimGrad = ctx.createLinearGradient(cx - R, 0, cx + R, 0);
  rimGrad.addColorStop(0.0, "#34383f");
  rimGrad.addColorStop(0.05, "#a6acb5");
  rimGrad.addColorStop(0.22, "#f3f5f8");
  rimGrad.addColorStop(0.42, "#cfd4dc");
  rimGrad.addColorStop(0.54, "#b8bec8");
  rimGrad.addColorStop(0.78, "#f4f6f9");
  rimGrad.addColorStop(0.95, "#9ea4ae");
  rimGrad.addColorStop(1.0, "#2f333a");
  ctx.fillStyle = rimGrad;
  ctx.fillRect(cx - R, discTop, R * 2, discH);

  // Rotation angle: forward consumption (velocity < 0 -> position decreases) rotates left-to-right (+angle)
  const angle = (-position / 50) * Math.PI * 2;
  const normAngle = Math.atan2(Math.sin(angle), Math.cos(angle));
  const speedAbs = Math.abs(velocity);

  // 4. Fine circumferential milled knurling graduations (160 divisions around 360°)
  const toothContrast = Math.max(0.14, 1 - Math.min(0.84, speedAbs / 70));
  const teethCount = 160;
  for (let k = 0; k < teethCount; k++) {
    const theta = angle + (k / teethCount) * Math.PI * 2;
    const cosT = Math.cos(theta);
    if (cosT <= 0.03) continue;
    const sinT = Math.sin(theta);
    const x = cx + R * sinT;
    const pitch = ((Math.PI * 2 * R) / teethCount) * cosT;

    const grooveAlpha = 0.78 * toothContrast * (0.35 + 0.65 * cosT);
    ctx.fillStyle = `rgba(16, 18, 22, ${grooveAlpha.toFixed(3)})`;
    ctx.fillRect(x - pitch * 0.25, discTop + 0.35, Math.max(0.45, pitch * 0.34), discH - 0.7);

    const ridgeAlpha = 0.62 * toothContrast * (0.25 + 0.75 * cosT);
    ctx.fillStyle = `rgba(255, 255, 255, ${ridgeAlpha.toFixed(3)})`;
    ctx.fillRect(x + pitch * 0.1, discTop + 0.35, Math.max(0.4, pitch * 0.30), discH - 0.7);
  }

  // 5. Crisp lacquer calibration mark (Eichmarke) painted onto the milled rim
  const halfArc = 0.155;
  const markStart = Math.max(-Math.PI / 2, normAngle - halfArc);
  const markEnd = Math.min(Math.PI / 2, normAngle + halfArc);
  if (markEnd > markStart) {
    const x1 = cx + R * Math.sin(markStart);
    const x2 = cx + R * Math.sin(markEnd);
    const trail = Math.min(14, speedAbs * 0.14);
    const drawLeft = velocity < 0 ? x1 - trail : x1;
    const drawRight = velocity > 0 ? x2 + trail : x2;
    const markW = Math.max(1.5, drawRight - drawLeft);
    const markGrad = ctx.createLinearGradient(drawLeft, 0, drawRight, 0);
    if (trail > 1.2 && velocity < 0) {
      markGrad.addColorStop(0, "rgba(175, 28, 28, 0.05)");
      markGrad.addColorStop(Math.min(0.45, trail / markW), "rgba(175, 28, 28, 0.85)");
      markGrad.addColorStop(0.75, "#b91c1c");
      markGrad.addColorStop(1, "#7f1d1d");
    } else if (trail > 1.2 && velocity > 0) {
      markGrad.addColorStop(0, "#7f1d1d");
      markGrad.addColorStop(0.25, "#b91c1c");
      markGrad.addColorStop(Math.max(0.55, 1 - trail / markW), "rgba(175, 28, 28, 0.85)");
      markGrad.addColorStop(1, "rgba(175, 28, 28, 0.05)");
    } else {
      markGrad.addColorStop(0, "#5c1414");
      markGrad.addColorStop(0.12, "#a31d1d");
      markGrad.addColorStop(0.5, "#c52222");
      markGrad.addColorStop(0.88, "#9e1b1b");
      markGrad.addColorStop(1, "#5c1414");
    }
    ctx.fillStyle = markGrad;
    ctx.fillRect(drawLeft, discTop + 0.3, markW, discH - 0.6);

    // Subtle milled texture showing faintly through the painted lacquer
    for (let k = 0; k < teethCount; k++) {
      const theta = angle + (k / teethCount) * Math.PI * 2;
      const rel = Math.atan2(Math.sin(theta - normAngle), Math.cos(theta - normAngle));
      if (Math.abs(rel) > halfArc || Math.cos(theta) <= 0.05) continue;
      const tx = cx + R * Math.sin(theta);
      ctx.fillStyle = `rgba(0, 0, 0, ${(0.22 * toothContrast).toFixed(3)})`;
      ctx.fillRect(tx, discTop + 0.5, 0.6, discH - 1.0);
    }
  }

  // Spun-metal horizontal motion sheen at higher velocities
  if (speedAbs > 12) {
    const sheenAlpha = Math.min(0.3, (speedAbs - 12) / 140);
    const sheenGrad = ctx.createLinearGradient(0, discTop, 0, discBottom);
    sheenGrad.addColorStop(0, `rgba(255,255,255,${(sheenAlpha * 0.85).toFixed(3)})`);
    sheenGrad.addColorStop(0.5, `rgba(240,244,248,${sheenAlpha.toFixed(3)})`);
    sheenGrad.addColorStop(1, `rgba(0,0,0,${(sheenAlpha * 0.7).toFixed(3)})`);
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(cx - R, discTop, R * 2, discH);
  }

  // Crisp metallic top & bottom edge bevels
  const rimVert = ctx.createLinearGradient(0, discTop, 0, discBottom);
  rimVert.addColorStop(0, "rgba(255, 255, 255, 0.62)");
  rimVert.addColorStop(0.16, "rgba(255, 255, 255, 0.08)");
  rimVert.addColorStop(0.8, "rgba(0, 0, 0, 0.08)");
  rimVert.addColorStop(1, "rgba(0, 0, 0, 0.68)");
  ctx.fillStyle = rimVert;
  ctx.fillRect(cx - R, discTop, R * 2, discH);

  // Subtle curved falloff only at the outermost 8% tangent ends
  const edgeShadeL = ctx.createLinearGradient(cx - R, 0, cx - R + R * 0.1, 0);
  edgeShadeL.addColorStop(0, "rgba(8, 9, 12, 0.75)");
  edgeShadeL.addColorStop(1, "rgba(8, 9, 12, 0)");
  ctx.fillStyle = edgeShadeL;
  ctx.fillRect(cx - R, discTop, R * 0.1, discH);

  const edgeShadeR = ctx.createLinearGradient(cx + R - R * 0.1, 0, cx + R, 0);
  edgeShadeR.addColorStop(0, "rgba(8, 9, 12, 0)");
  edgeShadeR.addColorStop(1, "rgba(8, 9, 12, 0.75)");
  ctx.fillStyle = edgeShadeR;
  ctx.fillRect(cx + R - R * 0.1, discTop, R * 0.1, discH);

  ctx.restore();

  // 6. Crisp recessed slot lip shadow
  const slotShadow = ctx.createLinearGradient(0, 0, 0, H);
  slotShadow.addColorStop(0, "rgba(0, 0, 0, 0.7)");
  slotShadow.addColorStop(0.18, "rgba(0, 0, 0, 0)");
  slotShadow.addColorStop(0.84, "rgba(0, 0, 0, 0)");
  slotShadow.addColorStop(1, "rgba(0, 0, 0, 0.6)");
  ctx.fillStyle = slotShadow;
  ctx.fillRect(0, 0, W, H);
}

export class PowermeshMeterCard extends HTMLElement {
  constructor() {
    super();
    this._discAnimations = new Map();
    this._energyEstimator = new Map();
    this._seededHistoryEntities = new Set();
    this._historyLoadingEntities = new Set();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        ha-card { overflow: hidden; border-radius: var(--ha-card-border-radius, 12px); box-sizing: border-box; }
        header { display: flex; align-items: center; gap: 12px; padding: 16px 20px 10px; }
        header ha-icon { color: var(--primary-color); flex: none; }
        h2 { flex: 1; min-width: 0; margin: 0; font-size: 18px; font-weight: 600; overflow-wrap: anywhere; }
        .mode-badge { font-size: 11px; font-weight: 500; padding: 3px 8px; border-radius: 10px; background: var(--secondary-background-color); color: var(--secondary-text-color); text-transform: uppercase; letter-spacing: 0.5px; }
        .meters-body { padding: 4px 16px 16px; display: flex; flex-direction: column; gap: 16px; container-type: inline-size; }
        ha-card.no-header header { display: none; }
        ha-card.no-header .meters-body { padding: 16px; }
        @media (max-width: 390px) {
          .meters-body { padding: 4px 8px 12px; }
          ha-card.no-header .meters-body { padding: 8px; }
        }
        .meter-card-empty { padding: 24px 16px; text-align: center; color: var(--secondary-text-color); font-size: 14px; }

        .style-modern { background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #e0e0e0); border-radius: 8px; padding: 16px 20px; display: flex; flex-direction: column; gap: 8px; cursor: pointer; }
        .modern-header { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: var(--secondary-text-color); }
        .modern-display { display: flex; align-items: baseline; gap: 8px; font-variant-numeric: tabular-nums; }
        .modern-value { font-size: 34px; font-weight: 700; line-height: 1.1; color: var(--primary-text-color); letter-spacing: -0.5px; }
        .modern-unit { font-size: 16px; font-weight: 600; color: var(--secondary-text-color); }
        .modern-meta { display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--secondary-text-color); border-top: 1px solid var(--divider-color, #eee); padding-top: 8px; margin-top: 4px; }
        .modern-power-badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 12px; background: var(--secondary-background-color); font-weight: 500; }
        .modern-power-badge.export { color: var(--success-color, #10b981); }

        /* Style 1: Authentic Ferraris Induktionszähler (Bakelite housing & brushed silver dial plate) */
        .style-ferraris {
          background:
            radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.16) 0%, transparent 55%),
            linear-gradient(168deg, #24272c 0%, #111316 14%, #08090b 65%, #14161a 100%);
          border: 1.5px solid #2b2e34;
          border-radius: 18px;
          padding: 17px 18px 19px;
          box-shadow:
            inset 0 2px 3px rgba(255, 255, 255, 0.30),
            inset 0 -4px 8px rgba(0, 0, 0, 0.92),
            inset 3px 0 4px rgba(255, 255, 255, 0.09),
            inset -3px 0 4px rgba(255, 255, 255, 0.06),
            0 10px 24px rgba(0, 0, 0, 0.48);
          position: relative;
          user-select: none;
          cursor: pointer;
          box-sizing: border-box;
          font-family: "DIN Alternate", "Bahnschrift", "Roboto Condensed", "Arial Narrow", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .style-ferraris::before {
          content: "";
          position: absolute;
          top: 3px;
          left: 16px;
          right: 16px;
          height: 3.5px;
          border-radius: 4px;
          background: linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.28) 22%, rgba(255,255,255,0.38) 50%, rgba(255,255,255,0.28) 78%, rgba(255,255,255,0.04) 100%);
          pointer-events: none;
        }
        .ferraris-bezel {
          background: linear-gradient(180deg, #030405 0%, #171a1e 100%);
          border-radius: 11px;
          padding: 4px;
          box-shadow: 0 1px 1px rgba(255, 255, 255, 0.16), inset 0 3px 7px rgba(0, 0, 0, 0.98);
        }
        .ferraris-faceplate {
          position: relative;
          overflow: hidden;
          border-radius: 8px;
          background:
            repeating-linear-gradient(90deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, rgba(0,0,0,0.012) 1px, rgba(0,0,0,0.012) 2px),
            radial-gradient(ellipse at 50% 22%, #e6e8e9 0%, #dadde0 56%, #c8cdd1 100%);
          box-shadow:
            inset 0 5px 11px rgba(0, 0, 0, 0.36),
            inset 0 -4px 9px rgba(0, 0, 0, 0.22),
            inset 4px 0 9px rgba(0, 0, 0, 0.20),
            inset -4px 0 9px rgba(0, 0, 0, 0.20);
          padding: 14px 16px 12px;
          color: #1c1e22;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .ferraris-glass-reflection {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 4;
          background: linear-gradient(124deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.07) 26%, rgba(255,255,255,0) 37%, rgba(255,255,255,0) 78%, rgba(255,255,255,0.08) 100%);
        }
        .ferraris-register-row {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 10px;
          margin-top: 2px;
        }
        .ferraris-safety-marks {
          justify-self: end;
          margin-right: 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          color: #202327;
        }
        .ferraris-safety-marks svg { width: 17px; height: 36px; display: block; }
        .ferraris-register-col {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .ferraris-odometer-housing {
          display: inline-flex;
          align-items: stretch;
          background: #1d2024;
          border-radius: 2px;
          box-shadow: 0 1px 0 rgba(255,255,255,0.55), 0 2px 5px rgba(0,0,0,0.28);
          position: relative;
        }
        .ferraris-drums-int-wrap {
          padding: 5px 3px 5px 6px;
          background: #202327;
          display: flex;
          align-items: center;
          position: relative;
        }
        .ferraris-drums-int-wrap.all-integer {
          padding-right: 6px;
        }
        .ferraris-drums-dec-wrap {
          padding: 5px 10px 5px 3px;
          background: #bf2c27;
          display: flex;
          align-items: center;
          position: relative;
        }
        /* White/silver graduation ticks on the right red decimal border */
        .ferraris-drums-dec-wrap::after {
          content: "";
          position: absolute;
          right: 1.5px;
          top: 9px;
          bottom: 9px;
          width: 4px;
          background: linear-gradient(
            180deg,
            transparent 0%,
            transparent 18%,
            rgba(240,242,244,0.88) 18%,
            rgba(240,242,244,0.88) 24%,
            transparent 24%,
            transparent 47%,
            rgba(240,242,244,0.95) 47%,
            rgba(240,242,244,0.95) 53%,
            transparent 53%,
            transparent 76%,
            rgba(240,242,244,0.88) 76%,
            rgba(240,242,244,0.88) 82%,
            transparent 82%
          );
          pointer-events: none;
        }
        /* Angled white comma mark at bottom seam between integer and decimal frames */
        .ferraris-comma-wedge {
          position: absolute;
          bottom: 0;
          left: -2.5px;
          width: 3px;
          height: 8px;
          background: #eef0f2;
          transform: skewX(-20deg);
          z-index: 3;
          pointer-events: none;
          box-shadow: 0 0 1px rgba(0,0,0,0.5);
        }
        .ferraris-drums {
          display: flex;
          gap: 2px;
          background: #08090b;
          padding: 2px 3px;
          box-shadow: inset 0 2px 5px rgba(0,0,0,0.95);
        }
        .ferraris-drum {
          --drum-win-h: 30px;
          --drum-step: 24px;
          width: 20px;
          height: var(--drum-win-h);
          position: relative;
          overflow: hidden;
          border-radius: 1px;
          background-color: #16181b;
          color: #f3f4f6;
          box-shadow: inset 0 0 2px rgba(0,0,0,0.75);
          font-size: 20.5px;
          font-weight: 700;
          line-height: var(--drum-step);
          text-align: center;
          font-variant-numeric: tabular-nums;
        }
        .ferraris-drum::after {
          content: "";
          position: absolute;
          left: 1px;
          bottom: 1px;
          width: 2px;
          height: 3px;
          background: rgba(215, 220, 226, 0.42);
          border-radius: 0.5px;
          pointer-events: none;
          z-index: 2;
        }
        .ferraris-drum-ribbon {
          display: flex;
          flex-direction: column;
          position: absolute;
          top: calc((var(--drum-win-h) - var(--drum-step)) / 2 - var(--drum-step));
          left: 0;
          right: 0;
          will-change: transform;
        }
        .ferraris-drum-ribbon.animated { transition: transform 0.55s cubic-bezier(0.22, 0.8, 0.32, 1); }
        .ferraris-digit-cell { height: var(--drum-step); line-height: var(--drum-step); text-align: center; flex: none; }
        .ferraris-drum-shade {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 2;
          background-image: linear-gradient(
            180deg,
            rgba(0,0,0,0.72) 0%,
            rgba(0,0,0,0.16) 22%,
            rgba(255,255,255,0.07) 36%,
            transparent 50%,
            rgba(0,0,0,0.18) 76%,
            rgba(0,0,0,0.76) 100%
          );
        }
        .ferraris-unit-tag {
          justify-self: start;
          color: #1c1e22;
          font-weight: 800;
          font-size: 18px;
          letter-spacing: -0.2px;
          padding-left: 2px;
          white-space: nowrap;
        }
        .ferraris-keeper-tab {
          width: 24px;
          height: 7px;
          margin-top: 7px;
          background: linear-gradient(180deg, #0d0e11 0%, #0d0e11 45%, #8a7b58 46%, #a89872 76%, #5d523a 100%);
          border-radius: 1px;
          box-shadow: inset 0 1px 2px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.55);
        }

        .ferraris-nameplate {
          display: flex;
          flex-direction: column;
          gap: 3px;
          margin-top: 1px;
        }
        .ferraris-brand-row {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: end;
          gap: 8px;
        }
        .ferraris-brand {
          font-size: 16px;
          font-weight: 800;
          letter-spacing: -0.3px;
          color: #191b1f;
          line-height: 1.05;
        }
        .ferraris-designation {
          font-size: 12.5px;
          font-weight: 700;
          color: #1f2226;
          text-align: center;
          line-height: 1.15;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        .ferraris-ptb-box {
          border: 1px solid #25282c;
          font-size: 8.5px;
          font-weight: 700;
          line-height: 1.1;
          color: #1f2226;
          text-align: center;
          font-variant-numeric: tabular-nums;
        }
        .ferraris-ptb-box div { padding: 1px 3px; }
        .ferraris-ptb-box div + div { border-top: 1px solid #25282c; }
        .ferraris-rule {
          height: 1.2px;
          background: #23262a;
          width: 100%;
        }
        .ferraris-specs-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          color: #1c1f23;
          padding-top: 1px;
        }
        .ferraris-amp-badge {
          background: rgba(247, 248, 249, 0.62);
          border-radius: 3px;
          padding: 1px 6px;
          font-weight: 600;
          box-shadow: inset 0 0 0 0.5px rgba(0,0,0,0.08);
        }

        .ferraris-rotor-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 3px 0 1px;
        }
        .ferraris-rotor-row {
          width: 100%;
          display: grid;
          grid-template-columns: minmax(28px, 1fr) minmax(150px, 64%) minmax(28px, 1fr);
          align-items: center;
        }
        .ferraris-arrow {
          display: flex;
          align-items: center;
          color: #1b1e22;
          height: 14px;
        }
        .ferraris-arrow svg { width: 100%; height: 14px; display: block; overflow: visible; }
        .ferraris-chamber {
          width: 100%;
          background: #17191d;
          border: 1.5px solid #121417;
          border-radius: 1px;
          padding: 4.5px 9px;
          box-sizing: border-box;
          box-shadow: 0 1px 0 rgba(255,255,255,0.5), inset 0 1px 3px rgba(0,0,0,0.95);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .ferraris-chamber.solar-export {
          border-color: #1f6f54;
          box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.38), inset 0 1px 3px rgba(0,0,0,0.95);
        }
        .ferraris-window {
          width: 100%;
          height: 13px;
          position: relative;
          overflow: hidden;
          border-radius: 0.5px;
          background: #040507;
        }
        .ferraris-disc-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          z-index: 2;
        }
        .ferraris-window-glass {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 3;
          background: linear-gradient(180deg, rgba(255,255,255,0.16) 0%, transparent 42%, rgba(0,0,0,0.28) 100%);
        }
        .ferraris-disc-track {
          position: absolute;
          top: 6px;
          bottom: 6px;
          left: 5%;
          width: 180%;
          display: flex;
          will-change: transform;
          transform: translate3d(0, 0, 0);
          z-index: 1;
          opacity: 0.9;
        }
        .ferraris-disc-half {
          width: 50%;
          height: 100%;
          position: relative;
          background: repeating-linear-gradient(90deg, #d8dce2 0px, #d8dce2 2px, #2b2e33 2px, #2b2e33 4px);
        }
        .ferraris-mark { position: absolute; top: 0; bottom: 0; left: 45%; width: 12px; background: #b71c1c; }
        .ferraris-center-tick {
          width: 3px;
          height: 8px;
          background: #1b1e22;
          margin-top: 0;
        }

        .ferraris-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 10px;
          margin-top: 2px;
        }
        .ferraris-serial-col {
          display: flex;
          flex-direction: column;
          gap: 2px;
          font-size: 11px;
          font-weight: 600;
          color: #202327;
          line-height: 1.22;
        }
        .ferraris-nr-line {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 1px;
        }
        .ferraris-nr-plate {
          background: #1d2024;
          color: #f1f3f5;
          padding: 1px 6px;
          border-radius: 1px;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.5px;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
          box-shadow: inset 0 1px 2px rgba(0,0,0,0.7);
        }
        .ferraris-serial-origin {
          font-size: 7.5px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          color: #363a40;
          margin-top: 1px;
        }
        .ferraris-right-col {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 5px;
          min-width: 0;
        }
        .ferraris-power-info {
          font-size: 10.5px;
          font-weight: 700;
          color: #1f2328;
          background: rgba(248, 249, 250, 0.56);
          border: 1px solid rgba(32, 35, 39, 0.18);
          border-radius: 3px;
          padding: 2px 6px;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .ferraris-power-info.export {
          color: #115e3b;
          background: rgba(209, 250, 229, 0.65);
          border-color: rgba(17, 94, 59, 0.32);
        }
        .ferraris-power-info.estimated {
          font-weight: 600;
        }
        .ferraris-compliance {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .ferraris-sticker-badge {
          background: rgba(244, 246, 247, 0.68);
          border: 1px solid rgba(0, 0, 0, 0.09);
          border-radius: 3px;
          padding: 2px 4px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #23262a;
        }
        .ferraris-sticker-badge svg { height: 18px; width: auto; display: block; }

        @media (max-width: 390px) {
          .style-ferraris { padding: 9px; }
          .ferraris-faceplate { padding: 9px 7px; gap: 7px; }
          .ferraris-register-row { grid-template-columns: auto minmax(0, auto) auto; justify-content: center; gap: 5px; }
          .ferraris-safety-marks { margin-right: 0; }
          .ferraris-safety-marks svg { width: 13px; height: 28px; }
          .ferraris-drums-int-wrap { padding: 4px 2px 4px 4px; }
          .ferraris-drums-dec-wrap { padding: 4px 7px 4px 2px; }
          .ferraris-drum { --drum-win-h: 24px; --drum-step: 19px; width: 14px; font-size: 15px; }
          .ferraris-unit-tag { font-size: 13px; padding-left: 0; }
          .ferraris-specs-row { font-size: 10px; }
          .ferraris-rotor-row { grid-template-columns: minmax(18px, 1fr) minmax(130px, 66%) minmax(18px, 1fr); }
          .ferraris-bottom-row { gap: 6px; }
          .ferraris-serial-col { font-size: 10px; }
          .ferraris-nr-plate { font-size: 10px; padding: 1px 4px; }
          .ferraris-power-info { font-size: 9.5px; padding: 2px 5px; }
        }
        @container (max-width: 330px) {
          .style-ferraris { padding: 9px; }
          .ferraris-faceplate { padding: 9px 7px; gap: 7px; }
          .ferraris-register-row { grid-template-columns: auto minmax(0, auto) auto; justify-content: center; gap: 5px; }
          .ferraris-safety-marks { margin-right: 0; }
          .ferraris-safety-marks svg { width: 13px; height: 28px; }
          .ferraris-drums-int-wrap { padding: 4px 2px 4px 4px; }
          .ferraris-drums-dec-wrap { padding: 4px 7px 4px 2px; }
          .ferraris-drum { --drum-win-h: 24px; --drum-step: 19px; width: 14px; font-size: 15px; }
          .ferraris-unit-tag { font-size: 13px; padding-left: 0; }
          .ferraris-specs-row { font-size: 10px; }
          .ferraris-rotor-row { grid-template-columns: minmax(18px, 1fr) minmax(130px, 66%) minmax(18px, 1fr); }
          .ferraris-bottom-row { gap: 6px; }
          .ferraris-serial-col { font-size: 10px; }
          .ferraris-nr-plate { font-size: 10px; padding: 1px 4px; }
          .ferraris-power-info { font-size: 9.5px; padding: 2px 5px; }
        }

        .style-nixie { max-width: 100%; box-sizing: border-box; background: radial-gradient(ellipse at 50% 20%, #1c1108 0%, #0d0703 60%, #050301 100%); border: 2px solid #3d2310; border-radius: 10px; padding: 16px 18px 20px; box-shadow: inset 0 2px 8px rgba(0,0,0,0.9), 0 6px 16px rgba(0,0,0,0.5); display: flex; flex-direction: column; align-items: center; gap: 12px; cursor: pointer; }
        .nixie-title { color: #ff9d42; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; text-shadow: 0 0 6px rgba(255, 120, 0, 0.4); }
        .nixie-display { max-width: 100%; box-sizing: border-box; display: inline-flex; align-items: flex-end; gap: 4px; padding: 8px 12px; background: #080402; border: 1px solid #281406; border-radius: 8px; box-shadow: inset 0 4px 12px rgba(0,0,0,0.95), 0 0 15px rgba(255, 100, 0, 0.15); }
        .nixie-tube { width: 28px; height: 48px; border-radius: 14px 14px 4px 4px; background: radial-gradient(ellipse at 50% 30%, rgba(255, 140, 40, 0.15) 0%, rgba(20, 10, 5, 0.85) 100%); border: 1px solid rgba(255, 170, 70, 0.3); box-shadow: inset 0 0 8px rgba(255, 100, 0, 0.25), 0 0 10px rgba(255, 80, 0, 0.15); position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; }
        .nixie-tube-glass { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 40%, rgba(0,0,0,0.4) 100%); pointer-events: none; z-index: 2; }
        .nixie-mesh { position: absolute; top: 4px; left: 4px; right: 4px; bottom: 4px; background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,160,80,0.06) 2px, rgba(255,160,80,0.06) 4px); pointer-events: none; z-index: 1; }
        .nixie-digit { font-family: "Courier New", Courier, monospace; font-size: 32px; font-weight: 700; color: #ffebc0; text-shadow: 0 0 4px #ff9500, 0 0 12px #ff5900, 0 0 24px rgba(255, 68, 0, 0.9); position: relative; z-index: 1; animation: nixie-flicker 4s infinite alternate; }
        @keyframes nixie-flicker { 0%, 100% { opacity: 1; text-shadow: 0 0 4px #ff9500, 0 0 12px #ff5900, 0 0 24px rgba(255, 68, 0, 0.9); } 50% { opacity: 0.96; text-shadow: 0 0 3px #ff9500, 0 0 10px #ff5900, 0 0 20px rgba(255, 68, 0, 0.75); } 92% { opacity: 0.98; } 94% { opacity: 0.88; } }
        .nixie-dot-tube { width: 12px; height: 24px; border-radius: 6px; background: rgba(20, 10, 5, 0.85); border: 1px solid rgba(255, 170, 70, 0.25); display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
        .nixie-dot { width: 6px; height: 6px; border-radius: 50%; background: #ffebc0; box-shadow: 0 0 4px #ff9500, 0 0 10px #ff5900; }
        .nixie-unit { color: #ff8a00; font-size: 14px; font-weight: 700; letter-spacing: 1px; text-shadow: 0 0 8px #ff5900; padding-left: 6px; align-self: center; white-space: nowrap; }
        .style-vfd { max-width: 100%; box-sizing: border-box; background: #04090b; border: 2px solid #0c2024; border-radius: 8px; padding: 16px 20px; box-shadow: inset 0 3px 12px rgba(0,0,0,0.95), 0 4px 14px rgba(0,0,0,0.6); display: flex; flex-direction: column; gap: 10px; position: relative; overflow: hidden; cursor: pointer; }
        .vfd-grid-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0, 245, 212, 0.02) 3px, rgba(0, 245, 212, 0.02) 4px); pointer-events: none; z-index: 2; }
        .vfd-header { display: flex; justify-content: space-between; align-items: center; font-size: 11px; letter-spacing: 1.5px; color: #00ffd5; text-shadow: 0 0 4px rgba(0, 255, 213, 0.5); text-transform: uppercase; z-index: 1; }
        .vfd-display { max-width: 100%; box-sizing: border-box; display: inline-flex; align-items: flex-end; gap: 4px; padding: 10px 14px; background: #020608; border: 1px solid #0a1f23; border-radius: 6px; box-shadow: inset 0 2px 8px rgba(0,0,0,0.9), 0 0 12px rgba(0, 245, 212, 0.1); z-index: 1; }
        .vfd-digit { width: 24px; height: 38px; }
        .vfd-digit svg { width: 100%; height: 100%; filter: drop-shadow(0 0 4px rgba(0, 245, 212, 0.7)); }
        .vfd-digit .seg.on { fill: #00f5d4; }
        .vfd-digit .seg.off { fill: rgba(0, 245, 212, 0.06); }
        .vfd-dot { width: 6px; height: 6px; border-radius: 50%; background: #00f5d4; box-shadow: 0 0 6px #00f5d4; margin: 0 2px 4px 2px; }
        .vfd-unit { color: #00f5d4; font-size: 14px; font-weight: 700; letter-spacing: 1px; text-shadow: 0 0 6px rgba(0, 245, 212, 0.7); align-self: center; padding-left: 6px; white-space: nowrap; }
        /* Style 5: EBZ Digitalzähler */
        .style-ebz { box-sizing: border-box; overflow: hidden; background: linear-gradient(180deg, #eaecef 0%, #d8dce0 100%); border: 2px solid #b8c0c8; border-radius: 10px; padding: 14px 16px; box-shadow: inset 0 1px 1px rgba(255,255,255,0.8), 0 4px 12px rgba(0,0,0,0.3); color: #2c3437; display: flex; flex-direction: column; gap: 10px; cursor: pointer; }
        .ebz-header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #c0c8d0; padding-bottom: 4px; }
        .ebz-brand { font-size: 13px; font-weight: 800; letter-spacing: 0.5px; color: #1a2327; }
        .ebz-sub { font-size: 10px; color: #5a646a; letter-spacing: 0.5px; }
        .ebz-main { display: flex; gap: 12px; align-items: center; }
        .ebz-optical-port { width: 40px; height: 40px; border-radius: 50%; background: radial-gradient(circle, #555 0%, #222 45%, #999 50%, #bbb 65%, #666 75%, #333 100%); box-shadow: inset 0 2px 4px rgba(0,0,0,0.8), 0 1px 2px rgba(255,255,255,0.6); display: flex; align-items: center; justify-content: center; gap: 6px; flex: none; }
        .ebz-diode { width: 5px; height: 5px; border-radius: 50%; background: #111; box-shadow: inset 0 0 2px rgba(0,0,0,0.9); }
        .ebz-lcd { flex: 1; min-width: 0; box-sizing: border-box; overflow: hidden; background: #c5d4a4; border: 2px solid #8e9b73; border-radius: 5px; padding: 6px 10px; box-shadow: inset 0 2px 6px rgba(0,0,0,0.25); display: flex; flex-direction: column; gap: 4px; font-family: "Courier New", Courier, monospace; }
        .ebz-lcd-top { display: flex; align-items: baseline; justify-content: space-between; gap: 4px; min-width: 0; border-bottom: 1px dotted rgba(30, 40, 20, 0.4); padding-bottom: 2px; }
        .ebz-obis { font-size: clamp(9px, 3cqi, 11px); font-weight: 700; color: #253318; letter-spacing: 0.5px; white-space: nowrap; }
        .ebz-digits { font-size: clamp(15px, 5.8cqi, 26px); font-weight: 800; color: #15220c; letter-spacing: 0.5px; white-space: nowrap; }
        .ebz-unit { font-size: clamp(10px, 3.4cqi, 13px); font-weight: 700; color: #253318; padding-left: 4px; white-space: nowrap; }
        .ebz-lcd-bottom { display: flex; justify-content: space-between; align-items: center; font-size: 11px; font-weight: 700; color: #253318; }
        .ebz-phases { letter-spacing: 1px; color: #2f4020; }
        .ebz-power { color: #15220c; }
        .ebz-power.export { color: #1a5e20; }
        .ebz-specs-footer { font-size: 9px; color: #68737a; display: flex; justify-content: space-between; }

        /* Style 6: EMH Smart Meter */
        .style-emh { box-sizing: border-box; overflow: hidden; background: linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%); border: 2px solid #ced4da; border-radius: 10px; padding: 14px 16px; box-shadow: inset 0 1px 1px rgba(255,255,255,0.9), 0 4px 12px rgba(0,0,0,0.25); color: #212529; display: flex; flex-direction: column; gap: 10px; cursor: pointer; position: relative; }
        .emh-stripe { position: absolute; top: 0; left: 16px; right: 16px; height: 3px; background: #0066b2; border-radius: 0 0 3px 3px; }
        .emh-header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #dee2e6; padding-bottom: 4px; margin-top: 2px; }
        .emh-logo { font-size: 13px; font-weight: 900; color: #0066b2; letter-spacing: 0.5px; }
        .emh-model { font-size: 10px; color: #6c757d; font-weight: 600; letter-spacing: 0.5px; }
        .emh-main { display: flex; gap: 12px; align-items: center; }
        .emh-optics { display: flex; flex-direction: column; align-items: center; gap: 4px; flex: none; }
        .emh-led { width: 7px; height: 7px; border-radius: 50%; background: #ff1744; box-shadow: 0 0 5px rgba(255, 23, 68, 0.8); animation: emh-pulse 1.8s infinite; }
        .emh-led-label { font-size: 8px; color: #6c757d; font-weight: 700; letter-spacing: 0.2px; }
        @keyframes emh-pulse { 0%, 100% { opacity: 0.3; transform: scale(0.9); } 50% { opacity: 1; transform: scale(1.1); } }
        .emh-optical-port { width: 34px; height: 34px; border-radius: 50%; background: radial-gradient(circle, #222 0%, #111 60%, #888 70%, #444 100%); border: 1px solid #777; display: flex; align-items: center; justify-content: center; color: #aaa; font-size: 13px; }
        .emh-lcd { flex: 1; min-width: 0; box-sizing: border-box; overflow: hidden; background: #d4dde2; border: 2px solid #9aa8b2; border-radius: 6px; padding: 6px 10px; box-shadow: inset 0 2px 6px rgba(0,0,0,0.2); display: flex; flex-direction: column; gap: 4px; font-family: "Courier New", Courier, monospace; }
        .emh-lcd-top { display: flex; align-items: baseline; justify-content: space-between; gap: 4px; min-width: 0; border-bottom: 1px solid rgba(24, 34, 38, 0.2); padding-bottom: 2px; }
        .emh-lcd-top > div { display: inline-flex; align-items: baseline; flex: none; }
        .emh-tariff { font-size: 9px; font-weight: 800; padding: 1px 3px; background: rgba(24, 34, 38, 0.15); border-radius: 2px; color: #182226; }
        .emh-obis { font-size: clamp(9px, 2.9cqi, 11px); font-weight: 700; color: #182226; margin-left: 3px; white-space: nowrap; }
        .emh-digits { font-size: clamp(14px, 5.4cqi, 26px); font-weight: 800; color: #0f1619; letter-spacing: 0.5px; white-space: nowrap; }
        .emh-unit { font-size: clamp(10px, 3.2cqi, 13px); font-weight: 700; color: #182226; padding-left: 4px; white-space: nowrap; }
        .emh-lcd-bottom { display: flex; justify-content: space-between; align-items: center; font-size: 11px; font-weight: 700; color: #182226; }
        .emh-power { display: flex; align-items: center; gap: 4px; }
        .emh-power.export { color: #00796b; }
        .emh-specs-footer { font-size: 9px; color: #6c757d; display: flex; justify-content: space-between; }

        @media (max-width: 390px) {
          .style-nixie { padding: 12px 8px 14px; }
          .nixie-display { padding: 6px; gap: 2px; justify-content: center; }
          .nixie-tube { width: 20px; height: 36px; border-radius: 10px 10px 3px 3px; flex: 0 1 20px; }
          .nixie-digit { font-size: 22px; }
          .nixie-dot-tube { width: 8px; height: 18px; flex: none; }
          .nixie-unit { font-size: 11px; padding-left: 3px; }
          .style-vfd { padding: 12px 8px; }
          .vfd-display { padding: 8px 6px; gap: 2px; justify-content: center; }
          .vfd-digit { width: 18px; height: 30px; flex: 0 1 18px; }
          .vfd-unit { font-size: 11px; padding-left: 3px; }
          .style-ebz { padding: 10px; }
          .ebz-main { gap: 8px; }
          .ebz-optical-port { width: 30px; height: 30px; }
          .ebz-lcd { padding: 5px 7px; }
          .ebz-lcd-bottom { font-size: 10px; gap: 4px; flex-wrap: wrap; }
          .style-emh { padding: 10px; }
          .emh-main { gap: 8px; }
          .emh-optical-port { width: 28px; height: 28px; font-size: 11px; }
          .emh-led-label { font-size: 7px; }
          .emh-lcd { padding: 5px 7px; }
          .emh-lcd-bottom { font-size: 10px; gap: 4px; flex-wrap: wrap; }
        }
        @container (max-width: 330px) {
          .style-nixie { padding: 12px 8px 14px; }
          .nixie-display { padding: 6px; gap: 2px; justify-content: center; }
          .nixie-tube { width: 20px; height: 36px; border-radius: 10px 10px 3px 3px; flex: 0 1 20px; }
          .nixie-digit { font-size: 22px; }
          .nixie-dot-tube { width: 8px; height: 18px; flex: none; }
          .nixie-unit { font-size: 11px; padding-left: 3px; }
          .style-vfd { padding: 12px 8px; }
          .vfd-display { padding: 8px 6px; gap: 2px; justify-content: center; }
          .vfd-digit { width: 18px; height: 30px; flex: 0 1 18px; }
          .vfd-unit { font-size: 11px; padding-left: 3px; }
          .style-ebz { padding: 10px; }
          .ebz-main { gap: 8px; }
          .ebz-optical-port { width: 30px; height: 30px; }
          .ebz-lcd { padding: 5px 7px; }
          .ebz-lcd-bottom { font-size: 10px; gap: 4px; flex-wrap: wrap; }
          .style-emh { padding: 10px; }
          .emh-main { gap: 8px; }
          .emh-optical-port { width: 28px; height: 28px; font-size: 11px; }
          .emh-led-label { font-size: 7px; }
          .emh-lcd { padding: 5px 7px; }
          .emh-lcd-bottom { font-size: 10px; gap: 4px; flex-wrap: wrap; }
        }

      </style>
      <ha-card>
        <header>
          <ha-icon icon="mdi:counter"></ha-icon>
          <h2></h2>
          <span class="mode-badge">Zähler</span>
        </header>
        <div class="meters-body"></div>
      </ha-card>`;
  }

  static getConfigElement() { return document.createElement("powermesh-meter-card-editor"); }

  static getStubConfig(hass) {
    const candidates = hass && hass.states ? Object.values(hass.states) : [];
    const energyEntity = candidates.find(
      (s) => s.attributes?.device_class === "energy" || s.attributes?.unit_of_measurement === "kWh"
    )?.entity_id;
    const powerEntity = candidates.find(
      (s) => s.attributes?.device_class === "power" || ["W", "kW"].includes(s.attributes?.unit_of_measurement)
    )?.entity_id;
    return {
      entity: energyEntity || "",
      name: widgetText(hass, "Netzbezug"),
      style: "ferraris",
      decimals: 1,
      disk_power_entity: powerEntity || "",
      animate_digits: true,
      animate_disc: true,
      show_header: true,
    };
  }

  setConfig(config) {
    if (!config) throw new Error(widgetText(this._hass || cardPickerHass(), "Ungültige Kartenkonfiguration"));
    this._config = { show_header: true, animate_disc: true, ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  connectedCallback() {
    if (!this._estimateTimer && typeof window !== "undefined" && typeof window.setInterval === "function") {
      this._estimateTimer = window.setInterval(() => {
        if (this._config && this._hass) this._render();
      }, 10000);
    }
    if (this._config) this._render();
  }

  disconnectedCallback() {
    if (this._estimateTimer != null && typeof window !== "undefined" && typeof window.clearInterval === "function") {
      window.clearInterval(this._estimateTimer);
    }
    this._estimateTimer = null;
    this._stopDiscAnimations();
  }

  _calcTargetVelocity(speed) {
    if (!speed || !speed.active || !speed.duration) return 0;
    const v = 50 / Math.max(0.8, speed.duration);
    return speed.reverse ? v : -v;
  }

  _attachDiscAnimation(track, speed, canvas = null, animate = true) {
    if (!track) return;
    if (!this._discAnimations) this._discAnimations = new Map();
    let anim = this._discAnimations.get(track);
    if (!anim) {
      anim = {
        track,
        canvas,
        position: 0,
        currentVelocity: 0,
        targetVelocity: 0,
        reverse: Boolean(speed?.reverse),
        animate: Boolean(animate),
        lastTimestamp: 0,
        rafId: null,
        resizeObserver: null,
      };
      if (canvas && typeof ResizeObserver === "function") {
        const ro = new ResizeObserver(() => {
          drawFerrarisDiscCanvas(anim.canvas, anim.position, anim.currentVelocity, anim.reverse);
        });
        ro.observe(canvas);
        anim.resizeObserver = ro;
      }
      this._discAnimations.set(track, anim);
    } else {
      anim.animate = Boolean(animate);
      if (canvas) anim.canvas = canvas;
    }
    if (anim.animate === false) {
      anim.reverse = Boolean(speed?.reverse);
      anim.targetVelocity = 0;
      anim.currentVelocity = 0;
      anim.position = 0;
      anim.rafId = null;
      if (anim.track) anim.track.style.transform = "translate3d(0, 0, 0)";
      if (anim.canvas) drawFerrarisDiscCanvas(anim.canvas, 0, 0, anim.reverse);
      return;
    }
    if (anim.canvas) {
      drawFerrarisDiscCanvas(anim.canvas, anim.position, anim.currentVelocity, Boolean(speed?.reverse));
      safeRaf(() => {
        if (anim.canvas) drawFerrarisDiscCanvas(anim.canvas, anim.position, anim.currentVelocity, anim.reverse);
      });
    }
    this._updateDiscAnimation(track, speed);
  }

  _updateDiscAnimation(track, speed) {
    if (!this._discAnimations) return;
    const anim = this._discAnimations.get(track);
    if (!anim) return;
    anim.reverse = Boolean(speed?.reverse);
    if (anim.animate === false) {
      anim.targetVelocity = 0;
      anim.currentVelocity = 0;
      anim.position = 0;
      anim.rafId = null;
      if (anim.track) anim.track.style.transform = "translate3d(0, 0, 0)";
      if (anim.canvas) drawFerrarisDiscCanvas(anim.canvas, 0, 0, anim.reverse);
      return;
    }
    anim.targetVelocity = this._calcTargetVelocity(speed);
    if (anim.rafId == null && (anim.targetVelocity !== 0 || Math.abs(anim.currentVelocity) > 0.01)) {
      anim.lastTimestamp = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
      anim.rafId = safeRaf((now) => this._stepDiscAnimation(anim, now));
    } else if (anim.canvas) {
      drawFerrarisDiscCanvas(anim.canvas, anim.position, anim.currentVelocity, anim.reverse);
    }
  }

  _stepDiscAnimation(anim, now) {
    if (anim.track && anim.track.isConnected === false) {
      anim.rafId = null;
      return;
    }
    const dt = anim.lastTimestamp ? Math.min((now - anim.lastTimestamp) / 1000, 0.1) : 0.016;
    anim.lastTimestamp = now;

    anim.currentVelocity = simulateDiscPhysics(anim.currentVelocity, anim.targetVelocity, dt, 1.8);

    if (anim.currentVelocity === 0 && anim.targetVelocity === 0) {
      if (anim.canvas) drawFerrarisDiscCanvas(anim.canvas, anim.position, 0, anim.reverse);
      anim.rafId = null;
      return;
    }

    anim.position += anim.currentVelocity * dt;
    while (anim.position <= -50) anim.position += 50;
    while (anim.position > 0) anim.position -= 50;

    if (anim.track) {
      anim.track.style.transform = `translate3d(${anim.position.toFixed(2)}%, 0, 0)`;
    }
    if (anim.canvas) {
      drawFerrarisDiscCanvas(anim.canvas, anim.position, anim.currentVelocity, anim.reverse);
    }
    anim.rafId = safeRaf((nextNow) => this._stepDiscAnimation(anim, nextNow));
  }

  _stopDiscAnimations() {
    if (this._discAnimations) {
      for (const anim of this._discAnimations.values()) {
        if (anim.rafId != null) {
          safeCaf(anim.rafId);
          anim.rafId = null;
        }
        if (anim.resizeObserver) {
          anim.resizeObserver.disconnect();
          anim.resizeObserver = null;
        }
      }
      this._discAnimations.clear();
    }
  }

  _cleanupOrphanedDiscAnimations() {
    if (!this._discAnimations || !this.shadowRoot) return;
    for (const [track, anim] of this._discAnimations.entries()) {
      if (!this.shadowRoot.contains(track)) {
        if (anim.rafId != null) safeCaf(anim.rafId);
        if (anim.resizeObserver) anim.resizeObserver.disconnect();
        this._discAnimations.delete(track);
      }
    }
  }

  async _seedEnergyHistory(entityId, unit, stateClass) {
    if (!entityId || typeof this._hass?.callWS !== "function") return;
    if (!this._seededHistoryEntities) this._seededHistoryEntities = new Set();
    if (!this._historyLoadingEntities) this._historyLoadingEntities = new Set();
    if (this._seededHistoryEntities.has(entityId) || this._historyLoadingEntities.has(entityId)) return;

    this._historyLoadingEntities.add(entityId);
    const endMs = Date.now();
    const startMs = endMs - FERRARIS_HISTORY_LOOKBACK_MS;
    try {
      const result = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(startMs).toISOString(),
        end_time: new Date(endMs).toISOString(),
        entity_ids: [entityId],
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      });
      const entries = Array.isArray(result?.[entityId]) ? result[entityId] : [];
      if (entries.length >= 2) {
        const tempStore = new Map();
        for (const entry of entries) {
          const val = numericState(entry.s ?? entry.state);
          const tsSec = Number(entry.lu ?? entry.lc ?? Date.parse(entry.last_updated ?? entry.last_changed) / 1000);
          if (!Number.isFinite(val) || !Number.isFinite(tsSec)) continue;
          const tsMs = tsSec * 1000;
          estimatePowerFromEnergyChanges(tempStore, entityId, val, unit, {
            sampleTimeMs: tsMs,
            nowMs: tsMs,
            stateClass,
          });
        }
        const seeded = tempStore.get(entityId);
        if (seeded && seeded.samples.length >= 2) {
          if (!this._energyEstimator) this._energyEstimator = new Map();
          const currentLive = this._energyEstimator.get(entityId);
          if (!currentLive || currentLive.samples.length < 2) {
            this._energyEstimator.set(entityId, seeded);
          }
        }
      }
    } catch {
      // Recorder history is optional; live state changes continue to estimate power.
    } finally {
      this._historyLoadingEntities.delete(entityId);
      this._seededHistoryEntities.add(entityId);
      if (this._config && this._hass) this._render();
    }
  }

  _estimatePowerForItem(item, state, rawVal, unit) {
    if (!item?.entity) return null;
    if (isPowerSensor(state)) {
      return extractWatts(state);
    }
    if (!this._energyEstimator) this._energyEstimator = new Map();
    const stateClass = state?.attributes?.state_class || null;
    this._seedEnergyHistory(item.entity, unit, stateClass);
    const rawStamp = Date.parse(state?.last_changed || state?.last_updated || "");
    const sampleTimeMs = Number.isFinite(rawStamp) ? rawStamp : undefined;
    return estimatePowerFromEnergyChanges(this._energyEstimator, item.entity, rawVal, unit, {
      sampleTimeMs,
      nowMs: Date.now(),
      stateClass,
    });
  }

  _render() {
    if (!this._config || !this.shadowRoot) return;
    const cardEl = this.shadowRoot.querySelector("ha-card");
    const showHeader = Boolean(this._config.show_header ?? this._config.show_title ?? true);
    if (cardEl) cardEl.classList.toggle("no-header", !showHeader);

    const text = (value) => widgetText(this._hass, value);
    const title = this._config.title || text("Powermesh Zähler");
    const headerEl = this.shadowRoot.querySelector("header h2");
    if (headerEl) headerEl.textContent = title;
    const badge = this.shadowRoot.querySelector(".mode-badge");
    if (badge) badge.textContent = text("Zähler");
    const body = this.shadowRoot.querySelector(".meters-body");
    if (!body) return;

    const items = meterStyleConfig(this._config);
    if (!items.length) {
      body.replaceChildren(el("div", "meter-card-empty", text("Zähler-Sensor in den Karteneinstellungen auswählen.")));
      return;
    }

    const language = this._hass?.locale?.language || "de";
    const existingChildren = [...body.children];
    const sections = items.map((item, idx) => {
      const state = this._hass?.states?.[item.entity];
      const style = item.style || "modern";
      const name = item.name || state?.attributes?.friendly_name || item.entity || text("Zähler");
      const unit = item.unit || state?.attributes?.unit_of_measurement || "kWh";
      const decimals = item.decimals != null ? item.decimals : 1;
      const rawVal = state && !["unknown", "unavailable"].includes(state.state) ? Number(state.state) : NaN;
      const digits = formatMeterDigits(rawVal, decimals, 6, language);

      let powerWatts = null;
      let powerEstimated = false;
      const hasExplicitPowerEntity = Boolean(item.disk_power_entity);
      if (hasExplicitPowerEntity) {
        if (this._hass?.states?.[item.disk_power_entity]) {
          powerWatts = extractWatts(this._hass.states[item.disk_power_entity]);
        }
      } else {
        powerWatts = this._estimatePowerForItem(item, state, rawVal, unit);
        powerEstimated = !isPowerSensor(state);
      }
      const speed = ferrarisSpeed(powerWatts);
      speed.estimated = powerEstimated;
      speed.hasPowerValue = powerWatts != null;
      const animate = item.animate_digits ?? this._config.animate_digits ?? true;
      const animateDisc = item.animate_disc ?? this._config.animate_disc ?? true;

      const existing = existingChildren[idx];
      if (
        style === "ferraris" &&
        existing &&
        existing.dataset?.style === "ferraris" &&
        existing.dataset?.entity === item.entity &&
        existing.dataset?.decimals === String(decimals) &&
        digits &&
        existing.querySelectorAll(".ferraris-drum-ribbon").length === digits.digits.length &&
        existing.dataset?.animateDigits === String(animate) &&
        existing.dataset?.animateDisc === String(animateDisc)
      ) {
        return this._updateFerraris(existing, item, name, state, digits, speed, unit, rawVal, decimals);
      }

      let section;
      if (style === "ferraris") {
        section = this._renderFerraris(item, name, state, digits, speed, unit, rawVal, decimals);
        section.dataset.decimals = String(decimals);
      } else if (style === "ebz") {
        section = this._renderEbz(item, name, state, digits, speed, unit);
      } else if (style === "emh") {
        section = this._renderEmh(item, name, state, digits, speed, unit);
      } else if (style === "nixie") {
        section = this._renderNixie(item, name, state, digits, unit);
      } else if (style === "vfd") {
        section = this._renderVfd(item, name, state, digits, unit);
      } else {
        section = this._renderModern(item, name, state, digits, speed, unit, language);
      }
      section.dataset.style = style;
      section.dataset.entity = item.entity;

      if (state && item.entity) {
        section.addEventListener("click", () => {
          this.dispatchEvent(new CustomEvent("hass-more-info", {
            detail: { entityId: item.entity },
            bubbles: true,
            composed: true,
          }));
        });
      }
      return section;
    });

    if (sections.some((s, i) => s !== existingChildren[i]) || sections.length !== existingChildren.length) {
      body.replaceChildren(...sections);
      this._cleanupOrphanedDiscAnimations();
    }
  }

  _renderModern(item, name, state, digits, speed, unit, language) {
    const card = el("div", "style-modern");
    const header = el("div", "modern-header");
    header.append(el("span", null, name));
    if (speed.active) {
      const approx = speed.estimated ? "~ " : "";
      const pText = `${speed.power < 0 ? "🌿 " : "⚡ "}${approx}${Math.abs(Math.round(speed.power))} W`;
      const pBadge = el("span", `modern-power-badge${speed.power < 0 ? " export" : ""}`, pText);
      header.append(pBadge);
    }
    const display = el("div", "modern-display");
    const valText = digits ? digits.formatted : "–";
    display.append(el("span", "modern-value", valText), el("span", "modern-unit", unit));
    const meta = el("div", "modern-meta");
    const stamp = state?.last_updated ? formatTime(state.last_updated, language) : widgetText(this._hass, "Nicht verfügbar");
    meta.append(el("span", null, `${widgetText(this._hass, "Stand")}: ${stamp}`));
    card.append(header, display, meta);
    return card;
  }

  _formatFerrarisPowerInfo(item, speed) {
    const translate = (value) => widgetText(this._hass, value);
    const isExport = speed.active && speed.power < 0;
    const absW = Math.abs(Math.round(speed.power || 0));
    if (item.disk_power_entity) {
      const powerText = !speed.active
        ? `0 W · ${translate("Stillstand")}`
        : isExport
          ? `–${absW} W · ${translate("Rücklauf")}`
          : `${absW} W`;
      return { text: powerText, isExport, estimated: false };
    }
    if (speed.active) {
      const powerText = isExport
        ? `~ –${absW} W · ${translate("geschätzt")}`
        : `~ ${absW} W · ${translate("geschätzt")}`;
      return { text: powerText, isExport, estimated: true };
    }
    return {
      text: speed.hasPowerValue ? `~ 0 W · ${translate("Stillstand")}` : `0 W · ${translate("Stillstand")}`,
      isExport: false,
      estimated: true,
    };
  }

  _renderFerraris(item, name, state, digits, speed, unit, rawVal, decimals) {
    const animate = item.animate_digits ?? this._config.animate_digits ?? true;
    const animateDisc = item.animate_disc ?? this._config.animate_disc ?? true;
    const card = el("div", "style-ferraris");
    const bezel = el("div", "ferraris-bezel");
    const faceplate = el("div", "ferraris-faceplate");
    faceplate.append(el("div", "ferraris-glass-reflection"));

    // 1. Register row: Schutzklasse II & double-circle marks | Odometer + keeper tab | Unit (kWh)
    const registerRow = el("div", "ferraris-register-row");
    const safetyMarks = createFerrarisSvg(
      "0 0 20 42",
      `<rect x="2" y="1.5" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      `<rect x="5.5" y="5" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
      `<circle cx="10" cy="31" r="7.5" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
      `<circle cx="10" cy="31" r="4.6" fill="none" stroke="currentColor" stroke-width="1.3"/>`,
      "ferraris-safety-marks"
    );

    const registerCol = el("div", "ferraris-register-col");
    const odoHousing = el("div", "ferraris-odometer-housing");
    const drumPositions = computeFerrarisDrumPositions(rawVal, decimals, 6);

    const makeDrumNode = (d, idx, pos) => {
      const drum = el("div", `ferraris-drum ${d.isRed ? "decimal" : "integer"}`);
      drum.dataset.drumIndex = String(idx);
      const num = Number(d.char);
      if (Number.isInteger(num) && num >= 0 && num <= 9 && pos != null) {
        const ribbon = el("div", `ferraris-drum-ribbon${animate ? " animated" : ""}`);
        ribbon.dataset.current = String(Math.floor(pos + 1e-6) % 10);
        ribbon.dataset.pos = String(pos);
        ribbon.append(el("div", "ferraris-digit-cell", "9"));
        for (let digit = 0; digit <= 9; digit++) {
          ribbon.append(el("div", "ferraris-digit-cell", String(digit)));
        }
        ribbon.append(el("div", "ferraris-digit-cell", "0"));
        ribbon.append(el("div", "ferraris-digit-cell", "1"));
        ribbon.style.transform = `translateY(calc(${-pos} * var(--drum-step, 24px)))`;
        drum.append(ribbon);
      } else {
        drum.append(el("div", "ferraris-digit-cell", d.char));
      }
      drum.append(el("div", "ferraris-drum-shade"));
      return drum;
    };

    if (digits) {
      const intList = digits.digits.filter((d) => d.role !== "decimal");
      const decList = digits.digits.filter((d) => d.role === "decimal");

      const intWrap = el("div", `ferraris-drums-int-wrap${decList.length === 0 ? " all-integer" : ""}`);
      const intDrums = el("div", "ferraris-drums");
      intList.forEach((d, i) => {
        const pos = drumPositions ? drumPositions[i] : Number(d.char);
        intDrums.append(makeDrumNode(d, i, pos));
      });
      intWrap.append(intDrums);
      odoHousing.append(intWrap);

      if (decList.length > 0) {
        const decWrap = el("div", "ferraris-drums-dec-wrap");
        decWrap.append(el("span", "ferraris-comma-wedge"));
        const decDrums = el("div", "ferraris-drums");
        decList.forEach((d, j) => {
          const idx = intList.length + j;
          const pos = drumPositions ? drumPositions[idx] : Number(d.char);
          decDrums.append(makeDrumNode(d, idx, pos));
        });
        decWrap.append(decDrums);
        odoHousing.append(decWrap);
      }
    } else {
      const intWrap = el("div", "ferraris-drums-int-wrap all-integer");
      const intDrums = el("div", "ferraris-drums");
      for (let i = 0; i < 6; i++) {
        const drum = el("div", "ferraris-drum integer");
        drum.append(el("div", "ferraris-digit-cell", "–"), el("div", "ferraris-drum-shade"));
        intDrums.append(drum);
      }
      intWrap.append(intDrums);
      odoHousing.append(intWrap);
    }

    registerCol.append(odoHousing, el("div", "ferraris-keeper-tab"));
    registerRow.append(safetyMarks, registerCol, el("span", "ferraris-unit-tag", unit));

    // 2. Nameplate: Brand + Designation + PTB box, divider line, technical ratings
    const nameplate = el("div", "ferraris-nameplate");
    const brandRow = el("div", "ferraris-brand-row");
    const ptbBox = el("div", "ferraris-ptb-box");
    ptbBox.append(el("div", null, "20.14"), el("div", null, "79.02"));
    brandRow.append(
      el("span", "ferraris-brand", "Powermesh"),
      el("span", "ferraris-designation", name),
      ptbBox
    );

    const specsRow = el("div", "ferraris-specs-row");
    specsRow.append(
      el("span", null, "Type E72F"),
      el("span", null, "230 V"),
      el("span", "ferraris-amp-badge", "10(40)A"),
      el("span", null, "50 Hz")
    );
    nameplate.append(brandRow, el("div", "ferraris-rule"), specsRow);

    // 3. Rotor disc window flanked by classic fletched rotation arrow + center index mark
    const rotorSection = el("div", "ferraris-rotor-section");
    const rotorRow = el("div", "ferraris-rotor-row");
    const leftArrow = createFerrarisSvg(
      "0 0 68 14",
      `<polygon points="2,2 22,2 27,7 22,12 2,12 7,7" fill="currentColor"/>` +
      `<line x1="25" y1="7" x2="68" y2="7" stroke="currentColor" stroke-width="2"/>`,
      "ferraris-arrow left"
    );
    const rightArrow = createFerrarisSvg(
      "0 0 68 14",
      `<line x1="0" y1="7" x2="45" y2="7" stroke="currentColor" stroke-width="2"/>` +
      `<polygon points="41,2 66,7 41,12 45,7" fill="currentColor"/>`,
      "ferraris-arrow right"
    );

    const chamber = el("div", `ferraris-chamber${speed.reverse ? " solar-export" : ""}`);
    const win = el("div", "ferraris-window");
    const canvas = el("canvas", "ferraris-disc-canvas");
    canvas.setAttribute("width", "240");
    canvas.setAttribute("height", "13");
    win.append(canvas, el("div", "ferraris-window-glass"));

    const track = el("div", "ferraris-disc-track");
    track.style.setProperty("--disc-duration", `${speed.duration}s`);
    track.style.setProperty("--disc-direction", speed.reverse ? "reverse" : "normal");
    track.style.setProperty("--disc-play-state", (speed.active && animateDisc) ? "running" : "paused");
    const half1 = el("div", "ferraris-disc-half");
    half1.append(el("div", "ferraris-mark"));
    const half2 = el("div", "ferraris-disc-half");
    half2.append(el("div", "ferraris-mark"));
    track.append(half1, half2);
    win.append(track);
    chamber.append(win);

    rotorRow.append(leftArrow, chamber, rightArrow);
    rotorSection.append(rotorRow, el("div", "ferraris-center-tick"));

    // 4. Bottom row: Serial number + meter constant on left, power info + WEEE/CE marks on right
    const bottomRow = el("div", "ferraris-bottom-row");
    const serialCol = el("div", "ferraris-serial-col");
    const nrLine = el("div", "ferraris-nr-line");
    nrLine.append(el("span", null, "Nr."), el("span", "ferraris-nr-plate", ferrarisSerialNumber(item.entity || name)));
    serialCol.append(
      nrLine,
      el("div", null, "375 U/kWh"),
      el("div", null, "Schltg. 1000")
    );

    const rightCol = el("div", "ferraris-right-col");
    const powerInfo = this._formatFerrarisPowerInfo(item, speed);
    const powerClasses = [
      "ferraris-power-info",
      powerInfo.isExport ? "export" : "",
      powerInfo.estimated ? "estimated" : "",
    ].filter(Boolean).join(" ");
    rightCol.append(el("div", powerClasses, powerInfo.text));

    const compliance = el("div", "ferraris-compliance");
    const weeeBadge = createFerrarisSvg(
      "0 0 22 24",
      `<line x1="2" y1="2" x2="20" y2="20" stroke="currentColor" stroke-width="1.3"/>` +
      `<line x1="20" y1="2" x2="2" y2="20" stroke="currentColor" stroke-width="1.3"/>` +
      `<path d="M6.5 6.5 H15.5 L14.5 17.5 H7.5 Z" fill="none" stroke="currentColor" stroke-width="1.3"/>` +
      `<path d="M5.5 6.5 Q11 4.2 16.5 6.5" fill="none" stroke="currentColor" stroke-width="1.3"/>` +
      `<circle cx="14.2" cy="17.5" r="1.5" fill="currentColor"/>` +
      `<rect x="5" y="21" width="12" height="2.2" fill="currentColor"/>`,
      "ferraris-sticker-badge"
    );
    const ceBadge = createFerrarisSvg(
      "0 0 30 20",
      `<path d="M12.5 4.2 A6 6 0 1 0 12.5 15.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="butt"/>` +
      `<path d="M26.5 4.2 A6 6 0 1 0 26.5 15.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="butt"/>` +
      `<line x1="20.2" y1="10" x2="25.2" y2="10" stroke="currentColor" stroke-width="2.1"/>`,
      "ferraris-sticker-badge"
    );
    compliance.append(weeeBadge, ceBadge);
    rightCol.append(compliance);

    bottomRow.append(serialCol, rightCol);

    faceplate.append(registerRow, nameplate, rotorSection, bottomRow);
    bezel.append(faceplate);
    card.append(bezel);
    this._attachDiscAnimation(track, speed, canvas, animateDisc);
    card.dataset.animateDigits = String(animate);
    card.dataset.animateDisc = String(animateDisc);
    return card;
  }

  _updateFerraris(existingCard, item, name, state, digits, speed, unit, rawVal, decimals) {
    const animate = item.animate_digits ?? this._config.animate_digits ?? true;
    const animateDisc = item.animate_disc ?? this._config.animate_disc ?? true;
    const desigEl = existingCard.querySelector(".ferraris-designation");
    if (desigEl && desigEl.textContent !== name) desigEl.textContent = name;
    const unitEl = existingCard.querySelector(".ferraris-unit-tag");
    if (unitEl && unitEl.textContent !== unit) unitEl.textContent = unit;

    if (digits) {
      const drums = existingCard.querySelectorAll(".ferraris-drum");
      const drumPositions = computeFerrarisDrumPositions(rawVal, decimals, 6);
      digits.digits.forEach((d, idx) => {
        const drum = drums[idx];
        if (!drum) return;
        const ribbon = drum.querySelector(".ferraris-drum-ribbon");
        const pos = drumPositions ? drumPositions[idx] : Number(d.char);
        if (ribbon && Number.isFinite(pos)) {
          const prevPos = Number(ribbon.dataset.pos ?? pos);
          if (Math.abs(prevPos - pos) >= 0.002) {
            const oldBase = Math.floor(prevPos + 1e-6) % 10;
            const newBase = Math.floor(pos + 1e-6) % 10;
            ribbon.dataset.current = String(newBase);
            ribbon.dataset.pos = String(pos);
            if (animate) {
              ribbon.classList.add("animated");
              if (oldBase === 9 && newBase === 0 && pos < 1) {
                ribbon.style.transform = `translateY(calc(${-(10 + pos)} * var(--drum-step, 24px)))`;
                ribbon.addEventListener("transitionend", () => {
                  ribbon.classList.remove("animated");
                  ribbon.style.transform = `translateY(calc(${-pos} * var(--drum-step, 24px)))`;
                }, { once: true });
              } else {
                ribbon.style.transform = `translateY(calc(${-pos} * var(--drum-step, 24px)))`;
              }
            } else {
              ribbon.classList.remove("animated");
              ribbon.style.transform = `translateY(calc(${-pos} * var(--drum-step, 24px)))`;
            }
          }
        }
      });
    }

    const track = existingCard.querySelector(".ferraris-disc-track");
    if (track) {
      track.style.setProperty("--disc-duration", `${speed.duration}s`);
      track.style.setProperty("--disc-direction", speed.reverse ? "reverse" : "normal");
      track.style.setProperty("--disc-play-state", (speed.active && animateDisc) ? "running" : "paused");
      this._attachDiscAnimation(track, speed, existingCard.querySelector(".ferraris-disc-canvas"), animateDisc);
    }
    const chamber = existingCard.querySelector(".ferraris-chamber");
    if (chamber) {
      chamber.classList.toggle("solar-export", speed.reverse);
    }
    const info = existingCard.querySelector(".ferraris-power-info");
    if (info) {
      const powerInfo = this._formatFerrarisPowerInfo(item, speed);
      info.textContent = powerInfo.text;
      info.className = [
        "ferraris-power-info",
        powerInfo.isExport ? "export" : "",
        powerInfo.estimated ? "estimated" : "",
      ].filter(Boolean).join(" ");
    }
    return existingCard;
  }

  _renderEbz(item, name, state, digits, speed, unit) {
    const card = el("div", "style-ebz");
    const header = el("div", "ebz-header");
    header.append(el("span", "ebz-brand", "EBZ · DD3 2R06"), el("span", "ebz-sub", name));

    const main = el("div", "ebz-main");
    const port = el("div", "ebz-optical-port");
    port.append(el("div", "ebz-diode"), el("div", "ebz-diode"));

    const lcd = el("div", "ebz-lcd");
    const top = el("div", "ebz-lcd-top");
    const obis = speed.reverse ? "2.8.0" : "1.8.0";
    const valText = digits ? digits.formatted : "–";
    top.append(el("span", "ebz-obis", obis), el("span", "ebz-digits", valText), el("span", "ebz-unit", unit));

    const bottom = el("div", "ebz-lcd-bottom");
    bottom.append(el("span", "ebz-phases", "L1 L2 L3"));
    if (item.disk_power_entity || speed.hasPowerValue) {
      const approx = speed.estimated ? "~" : "";
      const pText = speed.active
        ? `${speed.power < 0 ? "-A " : "+A "}${approx}${Math.abs(Math.round(speed.power))} W`
        : "0 W";
      bottom.append(el("span", `ebz-power${speed.power < 0 ? " export" : ""}`, pText));
    } else {
      bottom.append(el("span", "ebz-power", "+A"));
    }
    lcd.append(top, bottom);
    main.append(port, lcd);

    const footer = el("div", "ebz-specs-footer");
    footer.append(el("span", null, "3x230/400V 50Hz · Cl. A"), el("span", null, "DTA - SMZ"));

    card.append(header, main, footer);
    return card;
  }

  _renderEmh(item, name, state, digits, speed, unit) {
    const card = el("div", "style-emh");
    card.append(el("div", "emh-stripe"));

    const header = el("div", "emh-header");
    header.append(el("span", "emh-logo", "EMH metering"), el("span", "emh-model", `mMe4.0 · ${name}`));

    const main = el("div", "emh-main");
    const optics = el("div", "emh-optics");
    optics.append(el("div", "emh-led"), el("span", "emh-led-label", "10.000 Imp."), el("div", "emh-optical-port", "🔦"));

    const lcd = el("div", "emh-lcd");
    const top = el("div", "emh-lcd-top");
    const obis = speed.reverse ? "2.8.0" : "1.8.0";
    const valText = digits ? digits.formatted : "–";
    const obisWrap = el("div", null);
    obisWrap.append(el("span", "emh-tariff", "T1"), el("span", "emh-obis", obis));
    top.append(obisWrap, el("span", "emh-digits", valText), el("span", "emh-unit", unit));

    const bottom = el("div", "emh-lcd-bottom");
    bottom.append(el("span", null, "L1 L2 L3"));
    if (item.disk_power_entity || speed.hasPowerValue) {
      const approx = speed.estimated ? "~" : "";
      const pText = speed.active
        ? `${speed.power < 0 ? "◀ -P " : "▶ +P "}${approx}${Math.abs(Math.round(speed.power))} W`
        : "P = 0 W";
      bottom.append(el("span", `emh-power${speed.power < 0 ? " export" : ""}`, pText));
    } else {
      bottom.append(el("span", "emh-power", "▶ +P"));
    }
    bottom.append(el("span", "emh-lock", "🔓"));
    lcd.append(top, bottom);
    main.append(optics, lcd);

    const footer = el("div", "emh-specs-footer");
    footer.append(el("span", null, "3x230/400V · 5(60)A · 50Hz"), el("span", null, "ED300L"));

    card.append(header, main, footer);
    return card;
  }

  _renderNixie(item, name, state, digits, unit) {
    const card = el("div", "style-nixie");
    card.append(el("div", "nixie-title", name));
    const display = el("div", "nixie-display");

    if (digits) {
      digits.digits.forEach((d) => {
        if (d.role === "decimal" && d === digits.digits.find((x) => x.role === "decimal")) {
          const dotTube = el("div", "nixie-dot-tube");
          dotTube.append(el("div", "nixie-dot"));
          display.append(dotTube);
        }
        const tube = el("div", "nixie-tube");
        tube.append(el("div", "nixie-tube-glass"), el("div", "nixie-mesh"), el("span", "nixie-digit", d.char));
        display.append(tube);
      });
    } else {
      for (let i = 0; i < 6; i++) {
        const tube = el("div", "nixie-tube");
        tube.append(el("div", "nixie-tube-glass"), el("div", "nixie-mesh"), el("span", "nixie-digit", "–"));
        display.append(tube);
      }
    }
    display.append(el("span", "nixie-unit", unit));
    card.append(display);
    return card;
  }

  _renderVfd(item, name, state, digits, unit) {
    const card = el("div", "style-vfd");
    card.append(el("div", "vfd-grid-overlay"));
    const header = el("div", "vfd-header");
    header.append(el("span", null, name), el("span", null, "VFD 80s"));
    card.append(header);

    const display = el("div", "vfd-display");
    if (digits) {
      digits.digits.forEach((d) => {
        if (d.role === "decimal" && d === digits.digits.find((x) => x.role === "decimal")) {
          display.append(el("div", "vfd-dot"));
        }
        const digitWrap = el("div", "vfd-digit");
        digitWrap.innerHTML = renderVfdDigitSvg(d.char);
        display.append(digitWrap);
      });
    } else {
      for (let i = 0; i < 6; i++) {
        const digitWrap = el("div", "vfd-digit");
        digitWrap.innerHTML = renderVfdDigitSvg("-");
        display.append(digitWrap);
      }
    }
    display.append(el("span", "vfd-unit", unit));
    card.append(display);
    return card;
  }
}


export class PowermeshMeterCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._form = document.createElement("ha-form");
    this._form.schema = [
      { name: "title", selector: { text: {} } },
      { name: "show_header", selector: { boolean: {} } },
      { name: "entity", selector: { entity: { domain: "sensor" } } },
      { name: "name", selector: { text: {} } },
      {
        name: "style",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "ferraris", label: "Retro Ferraris (Rollenzählwerk & Drehscheibe)" },
              { value: "ebz", label: "EBZ Digitalzähler (DD3 / mMe)" },
              { value: "emh", label: "EMH Smart Meter (mMe4.0 / eHZ)" },
              { value: "modern", label: "Modern Clean" },
              { value: "nixie", label: "Nixie Tubes" },
              { value: "vfd", label: "80s Retro VFD / 7-Segment" },
            ],
          },
        },
      },
      {
        name: "disk_power_entity",
        selector: {
          entity: {
            domain: "sensor",
            device_class: ["power"],
          },
        },
      },
      { name: "decimals", selector: { number: { min: 0, max: 3, mode: "box" } } },
      { name: "animate_digits", selector: { boolean: {} } },
      { name: "animate_disc", selector: { boolean: {} } },
    ];
    this._form.computeLabel = ({ name }) => widgetText(this._hass, ({
      title: "Kartentitel (optional)",
      show_header: "Kopfbereich mit Titel anzeigen",
      entity: "Zähler-Sensor (z. B. Netzbezug, Solarerzeugung)",
      name: "Bezeichnung / Name",
      style: "Visualisierungs-Stil",
      disk_power_entity: "Momentanleistung für Drehscheibe (optional, sonst aus Zähleränderung geschätzt)",
      decimals: "Nachkommastellen (Standard: 1)",
      animate_digits: "Zahlenwechsel animieren (Rollenzählwerk)",
      animate_disc: "Drehscheibe drehen lassen (Retro Ferraris)",
    })[name] || name);
    this._form.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      this._config = { ...this._config, ...event.detail.value };
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
    });
    this.shadowRoot.append(this._form);
  }

  setConfig(config) {
    this._config = { style: "ferraris", decimals: 1, animate_disc: true, animate_digits: true, show_header: true, ...config };
    this._form.data = this._config;
  }

  set hass(hass) {
    this._hass = hass;
    this._form.hass = hass;
    const language = widgetLanguage(hass);
    if (this._schemaLanguage === language) return;
    this._schemaLanguage = language;
    const style = this._form.schema.find((field) => field.name === "style");
    if (style) {
      const labels = {
        ferraris: "Retro Ferraris (Rollenzählwerk & Drehscheibe)",
        ebz: "EBZ Digitalzähler (DD3 / mMe)",
      };
      this._form.schema = this._form.schema.map((field) => field !== style ? field : {
        ...field,
        selector: { select: { ...field.selector.select, options: field.selector.select.options.map((option) => ({
          ...option, label: labels[option.value] ? widgetText(hass, labels[option.value]) : option.label,
        })) } },
      });
    }
  }
}

if (!customElements.get("powermesh-meter-card")) customElements.define("powermesh-meter-card", PowermeshMeterCard);
if (!customElements.get("powermesh-meter-card-editor")) customElements.define("powermesh-meter-card-editor", PowermeshMeterCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "powermesh-meter-card")) {
  window.customCards.push({
    type: "powermesh-meter-card",
    get name() { return cardPickerText("Powermesh Zähler"); },
    get description() { return cardPickerText("Multistyle-Zählerkarte (Retro Ferraris, EBZ, EMH, Modern Clean, Nixie, 80s VFD)"); },
    preview: true,
  });
}






