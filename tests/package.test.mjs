import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const component = 'custom_components/powermesh_energy';
const version = JSON.parse(readFileSync(join(root, component, 'manifest.json'), 'utf8')).version;

test('German and English translations cover the source strings and placeholders', () => {
  const flatten = (value, prefix = '') => Object.entries(value).flatMap(([key, item]) =>
    item !== null && typeof item === 'object'
      ? flatten(item, `${prefix}${key}.`)
      : [[`${prefix}${key}`, item]]);
  const readStrings = (file) => new Map(flatten(JSON.parse(readFileSync(join(root, component, file), 'utf8'))));
  const source = readStrings('strings.json');
  const german = readStrings('translations/de.json');
  const english = readStrings('translations/en.json');
  for (const translation of [german, english]) {
    assert.deepEqual([...translation.keys()].sort(), [...source.keys()].sort());
    for (const [key, value] of source) {
      const placeholders = (text) => [...text.matchAll(/\{[a-zA-Z_][a-zA-Z0-9_]*\}/g)].map((match) => match[0]).sort();
      assert.deepEqual(placeholders(translation.get(key)), placeholders(value), key);
    }
  }
});

function fixture(t) {
  const work = join(root, 'tests', `.package-${randomUUID()}`);
  mkdirSync(work);
  t.after(() => rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 }));
  copyFileSync(join(root, 'build-package.ps1'), join(work, 'build-package.ps1'));
  for (const [name, content] of Object.entries({
    [`${component}/manifest.json`]: JSON.stringify({ domain: 'powermesh_energy', version }),
    [`${component}/const.py`]: `VERSION: Final = "${version}"\n`,
    [`${component}/__init__.py`]: '',
    [`${component}/brand/icon.png`]: 'synthetic icon',
    [`${component}/brand/icon@2x.png`]: 'synthetic high-resolution icon',
    [`${component}/private.png`]: 'never package',
    [`${component}/translations/de.json`]: '{}',
    [`${component}/frontend/powermesh-energy-card.js`]: 'export const synthetic = true;',
    [`${component}/__pycache__/cached.py`]: 'never package',
    [`${component}/.env`]: 'never package',
    '.env': 'SYNTHETIC_NEVER_READ=1',
    LICENSE: 'Synthetic license fixture',
  })) {
    mkdirSync(dirname(join(work, name)), { recursive: true });
    writeFileSync(join(work, name), content);
  }
  return work;
}

function run(work, flag) {
  return spawnSync('pwsh', ['-NoProfile', '-File', join(work, 'build-package.ps1'), flag], {
    encoding: 'utf8', timeout: 120_000,
  });
}

function zipNames(path) {
  const bytes = readFileSync(path);
  const end = bytes.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  assert.ok(end >= 0);
  const names = [];
  let offset = bytes.readUInt32LE(end + 16);
  for (let i = 0; i < bytes.readUInt16LE(end + 10); i++) {
    assert.equal(bytes.readUInt32LE(offset), 0x02014b50);
    const length = bytes.readUInt16LE(offset + 28);
    names.push(bytes.subarray(offset + 46, offset + 46 + length).toString());
    offset += 46 + length + bytes.readUInt16LE(offset + 30) + bytes.readUInt16LE(offset + 32);
  }
  return names;
}

test('manual-install ZIP includes exactly component sources and license without caches or secrets', (t) => {
  const work = fixture(t);
  const dry = run(work, '-DryRun');
  assert.equal(dry.status, 0, dry.stderr);
  assert.doesNotMatch(dry.stdout, /__pycache__|SYNTHETIC_NEVER|\.env/);
  assert.equal(existsSync(join(work, 'dist')), false);
  const built = run(work, '-BuildPackage');
  assert.equal(built.status, 0, built.stderr);
  const path = join(work, `dist/powermesh-energy-homeassistant-${version}.zip`);
  assert.deepEqual(zipNames(path), [
    `${component}/__init__.py`, `${component}/brand/icon.png`, `${component}/brand/icon@2x.png`, `${component}/const.py`, `${component}/frontend/powermesh-energy-card.js`, `${component}/manifest.json`,
    `${component}/translations/de.json`, 'LICENSE',
  ]);
  const original = readFileSync(path);
  assert.notEqual(run(work, '-BuildPackage').status, 0);
  assert.deepEqual(readFileSync(path), original);
});

test('version drift, JSON secret files and links are rejected before output', (t) => {
  const work = fixture(t);
  writeFileSync(join(work, component, 'const.py'), 'VERSION: Final = "1.0.0"\n');
  assert.notEqual(run(work, '-BuildPackage').status, 0);
  writeFileSync(join(work, component, 'const.py'), `VERSION: Final = "${version}"\n`);
  const yaml = join(work, component, 'secrets.yaml');
  writeFileSync(yaml, 'token: SYNTHETIC_NEVER\n');
  assert.notEqual(run(work, '-BuildPackage').status, 0);
  rmSync(yaml);
  const secret = join(work, component, 'secrets.json');
  writeFileSync(secret, '{}');
  assert.notEqual(run(work, '-BuildPackage').status, 0);
  rmSync(secret);
  if (process.platform === 'win32') {
    t.diagnostic('Symlink fixture requires additional Windows privileges; symlink rejection is exercised on Unix.');
    return;
  }
  symlinkSync(join(work, 'LICENSE'), join(work, component, 'unsafe.py'));
  assert.notEqual(run(work, '-BuildPackage').status, 0);
  assert.equal(existsSync(join(work, 'dist')), false);
});

globalThis.HTMLElement = class {
  attachShadow() { this.shadowRoot = {}; }
};
globalThis.customElements = { get: () => undefined, define: () => {} };
globalThis.window = { customCards: [] };
const cardSource = readFileSync(join(root, component, 'frontend/powermesh-energy-card.js'), 'utf8');
const {
  sourceValue, signedPowerValue, roleEntities, summedSourceValue, averagedSourceValue,
  configuredEnergyRoles, bandGeometry, historyGeometry, timelineSegments, numericState,
  smoothHistory, powerHistoryGeometry, alignedHistoryData, formatMeterDigits, ferrarisSpeed, meterStyleConfig,
  VFD_SEGMENTS, renderVfdDigitSvg, PowermeshMeterCard, PowermeshMeterCardEditor,
  PowermeshEnergyCard, PowermeshAnomalyCard, PowermeshHistoryPlot, energyHistorySources, historySeriesSummary,
  nativeHistoryBand, historyMarkerIndices, historyAreaGradient,
  resolveGridImportPower, simulateDiscPhysics, extractWatts, isPowerSensor,
  estimatePowerFromEnergyChanges, computeFerrarisDrumPositions, ferrarisSerialNumber,
  ANOMALY_PROFILE_COLORS, ANOMALY_PROFILE_WIDTHS,
  drawFerrarisDiscCanvas, widgetLanguage, widgetText, widgetStatus,
} = await import(`data:text/javascript;base64,${Buffer.from(cardSource).toString('base64')}`);
const now = Date.parse('2026-11-05T12:00:00Z');
const source = (value, unit = 'W', stamp = '2026-11-05T12:00:00Z') => ({
  state: value, attributes: { unit_of_measurement: unit }, last_updated: stamp,
});

test('widget language follows Home Assistant and defaults to German', () => {
  assert.equal(widgetLanguage({ language: 'en-GB', locale: { language: 'de' } }), 'en');
  assert.equal(widgetLanguage({ locale: { language: 'en-US' } }), 'en');
  assert.equal(widgetLanguage({ language: 'de-AT' }), 'de');
  assert.equal(widgetLanguage(undefined), 'de');
});

test('widget labels, dynamic statuses and history series support English without changing sensor names', () => {
  const hass = { language: 'en', locale: { language: 'de-DE' } };
  assert.equal(widgetText(hass, 'Powermesh Energie'), 'Powermesh Energy');
  assert.equal(widgetText({ language: 'de' }, 'Powermesh Energie'), 'Powermesh Energie');
  assert.equal(widgetStatus(hass, 'Veraltet · 15 min'), 'Stale · 15 min');
  assert.equal(widgetStatus(hass, 'Vor 3 min'), '3 min ago');
  assert.equal(widgetStatus(hass, 'Quellen prüfen · 1/2 verfügbar'), 'Check sources · 1/2 available');
  assert.equal(widgetStatus(hass, 'Mittelwert aus 2 Sensoren · mindestens einer veraltet'), 'Average of 2 sensors · at least one stale');
  assert.equal(widgetStatus(hass, 'Einspeisung · Gerade aktualisiert'), 'Grid export · Just updated');
  const sources = energyHistorySources({ solar_power: 'sensor.solar' }, {
    'sensor.solar': { attributes: { friendly_name: 'Dach' } },
  }, hass);
  assert.equal(sources[0].label, 'Solar power: Dach');
  assert.equal(formatMeterDigits(123.4, 1, 6, 'en-US').formatted, '000123.4');
  assert.equal(formatMeterDigits(123.4, 1, 6, 'de-DE').formatted, '000123,4');
});

test('local energy widget converts units and identifies missing, invalid, signed and stale sources', () => {
  assert.deepEqual(sourceValue(source('1.5', 'kW'), 'solar_power', now), {
    value: 1.5, unit: 'kW', status: 'Gerade aktualisiert', stale: false,
  });
  assert.equal(sourceValue(source('0'), 'grid_import_power', now).value, 0);
  assert.equal(sourceValue(source('85', '%'), 'battery_soc', now).value, 85);
  for (const value of ['unknown', 'unavailable', 'NaN', 'Infinity', '', '0x10']) {
    assert.equal(sourceValue(source(value), 'solar_power', now).value, null);
  }
  assert.equal(sourceValue(undefined, 'solar_power', now).value, null);
  assert.equal(sourceValue(source('-50'), 'grid_import_power', now).status, 'Richtung prüfen');
  assert.equal(sourceValue(source('101', '%'), 'battery_soc', now).value, null);
  assert.equal(sourceValue(source('10', 'kWh'), 'solar_power', now).status, 'Einheit prüfen');
  assert.equal(sourceValue(source('1e308', 'kW'), 'solar_power', now).value, null);
  assert.equal(sourceValue(source('10', 'W', '2026-11-05T12:05:00Z'), 'solar_power', now).value, null);
  assert.equal(sourceValue(source('10', 'W', 'invalid'), 'solar_power', now).value, null);
  const stale = sourceValue(source('10', 'W', '2026-11-05T11:45:00Z'), 'solar_power', now);
  assert.equal(stale.value, 10);
  assert.equal(stale.stale, true);
  assert.match(stale.status, /Veraltet/);
});

test('combined grid and battery sensors split signed power by configured direction', () => {
  assert.deepEqual(signedPowerValue(source('-1.25', 'kW'), 'Einspeisung', 'Netzbezug', true, now), {
    value: 1.25, unit: 'kW', direction: 'Einspeisung', stale: false, status: 'Einspeisung · Gerade aktualisiert',
  });
  assert.deepEqual(signedPowerValue(source('850'), 'Einspeisung', 'Netzbezug', true, now), {
    value: 850, unit: 'W', direction: 'Netzbezug', stale: false, status: 'Netzbezug · Gerade aktualisiert',
  });
  assert.deepEqual(signedPowerValue(source('-0.6', 'kW'), 'Entladen', 'Laden', false, now), {
    value: 600, unit: 'W', direction: 'Laden', stale: false, status: 'Laden · Gerade aktualisiert',
  });
  assert.equal(signedPowerValue(source('0'), 'Einspeisung', 'Netzbezug', true, now).direction, 'Ausgeglichen');
  assert.equal(signedPowerValue(source('4', '%'), 'Laden', 'Entladen', true, now).status, 'Einheit prüfen');
  assert.equal(signedPowerValue(source('NaN'), 'Laden', 'Entladen', true, now).status, 'Wert ungültig');
});

test('energy card shows only configured roles, including unavailable sources', () => {
  assert.deepEqual(configuredEnergyRoles({}, {}).map(([role]) => role), []);
  assert.deepEqual(configuredEnergyRoles({}, { solar_power: 'sensor.solar' }).map(([role]) => role), ['solar_power']);
  assert.deepEqual(configuredEnergyRoles({}, { solar_power: ['sensor.solar', 'sensor.solar_roof'] }).map(([role]) => role), ['solar_power']);
  assert.deepEqual(roleEntities({ solar_power: 'sensor.solar' }, {}, 'solar_power'), ['sensor.solar']);
  assert.deepEqual(roleEntities({ solar_power: ['sensor.solar', 'sensor.solar_roof'] }, {}, 'solar_power'), ['sensor.solar', 'sensor.solar_roof']);
  assert.deepEqual(roleEntities({ solar_power: [] }, { solar_power: ['sensor.solar'] }, 'solar_power'), ['sensor.solar']);
  assert.deepEqual(configuredEnergyRoles({ grid_import_power: 'sensor.missing' }, { battery_soc: 'sensor.battery' }).map(([role]) => role), ['grid_import_power', 'battery_soc']);
  assert.equal(sourceValue(undefined, 'grid_import_power', now).status, 'Nicht verfügbar');
});

test('power areas can be summed across W and kW without hiding incomplete sources', () => {
  const total = summedSourceValue([source('1500', 'W'), source('0.5', 'kW')], 'solar_power', now);
  assert.deepEqual(total, { value: 2, unit: 'kW', status: '2 Quellen', stale: false });
  assert.deepEqual(summedSourceValue([source('1500'), undefined], 'grid_import_power', now), {
    value: null, status: 'Quellen prüfen · 1/2 verfügbar',
  });
  assert.match(cardSource, /name: "sum_by_area", selector: \{ boolean: \{\} \}/);
  assert.match(cardSource, /integration: "powermesh_energy"/);
  assert.match(cardSource, /device_class: role === "battery_soc" \? \["battery"\] : \["power"\]/);
  assert.match(cardSource, /unit_of_measurement: role === "battery_soc" \? \["%"\] : \["W", "kW"\]/);
  assert.match(cardSource, /multiple: true/);
  assert.match(cardSource, /\["grid_power_entity", "battery_power_entity"\]/);
  assert.match(cardSource, /name: "grid_negative_is_export"/);
  assert.match(cardSource, /name: "battery_negative_is_discharge"/);
  assert.match(cardSource, /negativeIsNegative: this\._config\.grid_negative_is_export \?\? true/);
  assert.match(cardSource, /negativeIsNegative: this\._config\.battery_negative_is_discharge \?\? true/);
});

test('battery percentages can be averaged without summing or hiding incomplete sources', () => {
  assert.deepEqual(averagedSourceValue([source('60', '%'), source('80', '%')], 'battery_soc', now), {
    value: 70, unit: '%', status: 'Mittelwert aus 2 Sensoren', stale: false,
  });
  assert.deepEqual(averagedSourceValue([source('60', '%'), undefined], 'battery_soc', now), {
    value: null, status: 'Quellen prüfen · 1/2 verfügbar',
  });
  assert.match(cardSource, /name: "average_battery_soc", selector: \{ boolean: \{\} \}/);
});

test('energy card aligns metrics and offers a time-weighted optional power history', () => {
  assert.match(cardSource, /\.metric \{ display: flex; flex-direction: column/);
  assert.match(cardSource, /name: "show_history"/);
  assert.match(cardSource, /name: "history_hours"/);
  assert.match(cardSource, /name: "smoothing_minutes"/);
  assert.deepEqual(smoothHistory([[0, 0], [5, 10], [10, 20]], 10), [[0, 0], [5, 0], [10, 5]]);
  assert.deepEqual(smoothHistory([[0, 0], [5, 10]], 0), [[0, 0], [5, 10]]);
  assert.deepEqual(smoothHistory([[0, 100], [5, NaN], [8, 20], [10, 40]], 10), [[0, 100], [5, NaN], [8, 20], [10, 20]]);
  assert.deepEqual(smoothHistory([[0, 0], [5, 10], [20, 20]], 10), [[0, 0], [5, 0], [20, 10]]);
  const chart = powerHistoryGeometry([
    { role: 'solar_power', label: 'Solar', color: '#b57912', unit: 'kW', points: [[0, 1], [3600, 2]] },
    { role: 'grid_import_power', label: 'Netzbezug', color: '#22766d', unit: 'W', points: [[0, 500], [3600, 1000]] },
  ], 0, 3600, 360, 156);
  assert.equal(chart.maxValue, 2000);
  assert.equal(chart.lines.length, 2);
  assert.equal(chart.grid.length, 5);
  assert.equal(chart.ticks.length, 3);
  assert.ok(chart.lines[0].path.startsWith(`M${chart.left} `));
  const held = powerHistoryGeometry([
    { role: 'solar_power', unit: 'W', points: [[-100, 500]] },
  ], 0, 3600, 360, 156);
  assert.match(held.lines[0].path, /^M42 .*H352$/);
  assert.equal(powerHistoryGeometry([{ unit: '%', points: [[0, 50]] }], 0, 3600, 360, 156), null);
  assert.equal(powerHistoryGeometry([], 0, 3600, 360, 156), null);
});

test('canvas history shares normalized units, smoothing, boundaries and explicit gaps', () => {
  const geometry = powerHistoryGeometry([
    { unit: 'kW', points: [[-10, 1], [20, 2], [40, NaN], [60, 3]] },
    { unit: 'W', points: [[0, 500], [30, 700]] },
  ], 0, 100, 360, 156);
  assert.deepEqual(alignedHistoryData(geometry), [
    [0, 20, 30, 40, 60, 100],
    [1000, 2000, undefined, null, 3000, 3000],
    [500, undefined, 700, undefined, undefined, 700],
  ]);
  const smoothed = historyGeometry([{ unit: '°C', points: [[0, 0], [5, 10], [10, 20]] }], 0, 20, 360, 156, 10);
  assert.deepEqual(alignedHistoryData(smoothed), [[0, 5, 10, 20], [0, 0, 5, 5]]);
  const unavailable = historyGeometry([{ unit: 'W', points: [[0, 50], [10, NaN]] }], 0, 20, 360, 156);
  assert.deepEqual(alignedHistoryData(unavailable), [[0, 10], [50, null]]);
});

test('history area fill retains a visible opacity floor across device-pixel plot dimensions', () => {
  const stops = [];
  const gradient = { addColorStop(offset, color) { stops.push([offset, color]); } };
  let coordinates;
  const plot = {
    bbox: { top: 24, height: 480 },
    ctx: { createLinearGradient(...args) { coordinates = args; return gradient; } },
  };
  assert.equal(historyAreaGradient(plot, 'rgb(181, 121, 18)', true), gradient);
  assert.deepEqual(coordinates, [0, 24, 0, 504]);
  assert.deepEqual(stops, [
    [0, 'color-mix(in srgb, rgb(181, 121, 18) 36%, transparent)'],
    [1, 'color-mix(in srgb, rgb(181, 121, 18) 12%, transparent)'],
  ]);
  assert.equal(historyAreaGradient(plot, '#b57912', false), null);
  assert.equal(stops.length, 2);
});

test('native history band uses normalized limits without changing measured series or hiding gaps', () => {
  const geometry = powerHistoryGeometry([{ unit: 'kW', points: [[10, 1], [20, NaN]] }], 0, 100, 360, 156, 0, 'de', { band: [0.2, 1.4] });
  const native = nativeHistoryBand(geometry);
  assert.deepEqual(native.data, [[0, 10, 20, 100], [undefined, 1000, null, undefined], [1400, 1400, 1400, 1400], [200, 200, 200, 200]]);
  assert.deepEqual(native.bands, [{ series: [2, 3], fill: ANOMALY_PROFILE_COLORS.band }]);
  assert.equal(native.series.length, 2);
  assert.ok(native.series.every((series) => series.auto === false && series.points.show === false));
  const noBand = historyGeometry([{ unit: '°C', points: [[0, 20], [100, 21]] }], 0, 100, 360, 156);
  assert.deepEqual(nativeHistoryBand(noBand), { data: alignedHistoryData(noBand), series: [], bands: [] });
  const multiple = historyGeometry([
    { unit: '°C', points: [[0, 20], [100, 21]] },
    { unit: '°C', points: [[0, 19], [100, 22]] },
  ], 0, 100, 360, 156, 0, 'de', { band: [18, 24] });
  const multipleBand = nativeHistoryBand(multiple);
  assert.deepEqual(multipleBand.bands[0].series, [3, 4]);
  assert.deepEqual(multipleBand.data.slice(0, 3), alignedHistoryData(multiple));
});

test('anomaly profile uses one centralized color and width mapping', () => {
  assert.deepEqual(ANOMALY_PROFILE_COLORS, {
    upper: '#dc8448',
    reference: '#18a9c2',
    lower: '#2db4a0',
    band: 'rgba(66, 122, 59, .55)',
  });
  assert.deepEqual(ANOMALY_PROFILE_WIDTHS, { upper: 2.5, reference: 2, lower: 2.5 });
});

test('history mouse overlay marks outliers red', () => {
  assert.match(cardSource, /classList\.toggle\("outside", outlier\)/);
  assert.match(cardSource, /classList\.toggle\("outside", geometry\.profileWeek/);
  assert.match(cardSource, /cursorValue < rangeMinimum \|\| cursorValue > rangeMaximum/);
});

test('history mouse overlay includes minimum and maximum values', () => {
  assert.match(cardSource, /history-tooltip-range/);
  assert.match(cardSource, /text\("Minimum"\)/);
  assert.match(cardSource, /text\("Maximum"\)/);
  assert.match(cardSource, /const cursorTime = data\[0\]\[index\]/);
  assert.match(cardSource, /const point = profilePoint\(geometry\.profileWeek, cursorTime/);
  assert.match(cardSource, /rangeMinimum = point\.band_low/);
  assert.match(cardSource, /rangeMaximum = point\.band_high/);
});

test('anomaly monitor renders one interactive uPlot history without duplicate SVG profile', () => {
  assert.doesNotMatch(cardSource, /valToPosX|valToPosY/);
  const monitorMethod = cardSource.slice(cardSource.indexOf('_renderMonitorHistory(monitor, language)'), cardSource.indexOf('_timeline(findings, language)'));
  assert.doesNotMatch(monitorMethod, /_renderProfileCurve\(/);
  const historyPlotClass = cardSource.slice(cardSource.indexOf('export class PowermeshHistoryPlot'), cardSource.indexOf('export function historyAreaGradient'));
  assert.match(historyPlotClass, /addEventListener\("wheel", wheelZoom/);
  assert.match(historyPlotClass, /addEventListener\("pointerdown", panDown/);
  assert.match(historyPlotClass, /addEventListener\("pointermove", panMove/);
});

test('history plot geometry key changes for dynamic profile bands', () => {
  const geometryKey = (geometry) => JSON.stringify({ start: geometry.start, end: geometry.end, profileWeek: geometry.profileWeek, band: geometry.band });
  const first = { start: 0, end: 86400, band: [900, 1400], profileWeek: { 0: [{ ready: true, band_low: 900, band_high: 1400 }] } };
  const changed = { start: 0, end: 86400, band: [900, 1400], profileWeek: { 0: [{ ready: true, band_low: 800, band_high: 1500 }] } };
  assert.notEqual(geometryKey(first), geometryKey(changed));
});

test('native history band follows day and week profile boundaries', () => {
  const profileWeek = Object.fromEntries(Array.from({ length: 7 }, (_, weekday) => [String(weekday), Array.from({ length: 24 }, (_, hour) => ({
    hour,
    ready: true,
    band_low: 900 + hour * 10,
    band_high: 1400 + hour * 10,
  }))]));
  const geometry = powerHistoryGeometry(
    [{ unit: 'W', points: [[0, 1000], [3600, 1100]] }],
    0,
    3600,
    360,
    156,
    0,
    'en',
    { profileWeek, timezone: 'UTC' }
  );
  const native = nativeHistoryBand(geometry);
  assert.equal(native.series.length, 2);
  assert.equal(native.bands.length, 1);
  assert.ok(native.data[0].length >= 2);
  assert.ok(native.data.at(-2).every((value) => Number.isFinite(value)));
  assert.ok(native.data.at(-1).every((value) => Number.isFinite(value)));
  assert.ok(native.data.at(-2).some((value, index) => index > 0 && value !== native.data.at(-2)[index - 1]));
});

test('dynamic profile week produces curved upper and lower boundaries', () => {
  const profileWeek = Object.fromEntries(Array.from({ length: 7 }, (_, weekday) => [String(weekday), Array.from({ length: 24 }, (_, hour) => ({
    hour,
    ready: true,
    band_low: 900 + hour * 25,
    band_high: 1400 + hour * 25,
  }))]));
  const geometry = powerHistoryGeometry(
    [{ unit: 'W', points: [[0, 1000], [21600, 1200], [43200, 1800], [86400, 2500]] }],
    0,
    86400,
    360,
    156,
    0,
    'de',
    { profileWeek, timezone: 'UTC' }
  );
  const native = nativeHistoryBand(geometry);
  const upper = native.data.at(-2);
  const lower = native.data.at(-1);
  assert.ok(new Set(upper).size > 1);
  assert.ok(new Set(lower).size > 1);
  assert.ok(upper.every((value, index) => value >= lower[index]));
  assert.ok(native.data[0].some((time) => time % 3600 === 0));
  assert.ok(native.data.at(-2).length === native.data[0].length);
  assert.ok(native.data.at(-1).length === native.data[0].length);
});

test('native history markers select the last observed point in the viewport, not a held edge or an unavailable value', () => {
  const points = [[0, 0], [20, 10], [50, NaN], [70, -5]];
  const times = [0, 10, 20, 50, 70, 100];
  assert.deepEqual(historyMarkerIndices(points, times, 0, 100), [4]);
  assert.deepEqual(historyMarkerIndices(points, times, 0, 40), [2]);
  assert.deepEqual(historyMarkerIndices(points, times, 0, 60), []);
  assert.deepEqual(historyMarkerIndices(points, times, 80, 100), []);
  assert.deepEqual(historyMarkerIndices(points, times, 0, 0), [0]);
  assert.deepEqual(historyMarkerIndices([], times, 0, 100), []);
});

test('history legend summarizes only finite displayed samples, including zero and signed values', () => {
  assert.deepEqual(historySeriesSummary([[0, -50], [1, 0], [2, NaN], [3, 1200], [4, null]]), { min: -50, max: 1200 });
  assert.deepEqual(historySeriesSummary([[0, NaN], [1, undefined]]), { min: null, max: null });
  assert.deepEqual(historySeriesSummary([]), { min: null, max: null });
  assert.deepEqual(historySeriesSummary([[0, -50], [10, 0], [20, 200], [30, 1200]], 10, 20), { min: 0, max: 200 });
});

test('energy history rebuild can read the previous chart settings before replacing its DOM', () => {
  const card = new PowermeshEnergyCard();
  const previous = { settings: { area: false, range: [10, 20], hidden: ['Solar'] } };
  const next = {};
  const history = { children: [previous], replaceChildren(...children) { this.children = children; } };
  card._config = { show_history: true };
  card._hass = { states: {} };
  card.shadowRoot = {
    querySelector(selector) {
      if (selector === '.history') return history;
      if (selector === '.values') return { replaceChildren() {} };
      if (selector === 'h2') return {};
      return null;
    },
  };
  card._renderPowerHistory = () => {
    assert.equal(history.children[0], previous);
    return next;
  };
  card.render();
  assert.deepEqual(history.children, [next]);
  card._config.show_history = false;
  card.render();
  assert.deepEqual(history.children, []);
});

test('shared canvas chart disconnects its observer and destroys each detached plot once', () => {
  const chart = new PowermeshHistoryPlot();
  let destroyed = 0;
  let disconnected = 0;
  chart._plot = { destroy() { destroyed++; } };
  chart._resize = { disconnect() { disconnected++; } };
  chart.disconnectedCallback();
  chart.disconnectedCallback();
  assert.equal(destroyed, 1);
  assert.equal(disconnected, 2);
  assert.equal(chart._plot, null);
});

test('anomaly widget positions the learned band and flags values outside it', () => {
  const inside = bandGeometry(100, 80, 120);
  assert.deepEqual(inside, { bandStart: 25, bandEnd: 75, marker: 50, outside: false });
  const above = bandGeometry(200, 80, 120);
  assert.equal(above.outside, true);
  assert.equal(above.marker, 100);
  assert.ok(above.bandEnd < above.marker);
  assert.equal(bandGeometry(Number.NaN, 80, 120).marker, null);
  assert.equal(bandGeometry(100, 120, 80), null);
  assert.equal(bandGeometry(100, undefined, 80), null);
});

test('energy history colors distinguish repeated roles and combined power directions', () => {
  const config = {
    entity: 'sensor.overview', grid_power_entity: 'sensor.grid', battery_power_entity: 'sensor.battery',
  };
  const states = { 'sensor.overview': { attributes: { roles: {
    solar_power: ['sensor.roof', 'sensor.garage'], consumer_power: ['sensor.car', 'sensor.pump'],
    battery_soc: 'sensor.charge', grid_import_power: 'sensor.old_grid',
  } } } };
  const initial = energyHistorySources(config, states);
  assert.equal(initial.length, 8);
  assert.equal(new Set(initial.map(({ color }) => color)).size, initial.length);
  assert.equal(initial.filter(({ entity }) => entity === 'sensor.grid').length, 2);
  assert.ok(initial.every(({ entity }) => !['sensor.charge', 'sensor.old_grid'].includes(entity)));
  const card = new PowermeshEnergyCard();
  const key = 'solar_power:sensor.garage';
  card.setConfig({ ...config, history_colors: { [key]: '#123456' } });
  const custom = energyHistorySources(card._config, states);
  assert.equal(custom.find((series) => series.key === key).color, '#123456');
  assert.deepEqual(custom.filter((series) => series.key !== key), initial.filter((series) => series.key !== key));
  assert.throws(() => card.setConfig({ ...config, history_colors: { [key]: 'red' } }), /Kurvenfarben/);
});

test('optional history chart draws a smooth curve with gaps and the learned band', () => {
  const series = [{ unit: '°C', points: [[-10, -5], [50, 10], [60, NaN], [80, 0], [120, 100]] }];
  const chart = historyGeometry(series, 0, 100, 360, 156, 0, 'de', { band: [-4, 8] });
  assert.equal(chart.grid.length, 5);
  assert.ok(chart.grid.every(({ unit }) => unit === '°C'));
  assert.ok(chart.grid.at(-1).label.startsWith('-'));
  assert.equal(chart.ticks.length, 3);
  assert.ok(chart.bandTop > chart.top && chart.bandBottom > chart.bandTop && chart.bandBottom < chart.bottom);
  assert.equal(chart.lines[0].path.match(/M/g).length, 2);
  assert.ok(chart.lines[0].path.startsWith(`M${chart.left} `));
  assert.ok(chart.lines[0].path.endsWith(`H${chart.right}`));
  assert.equal(historyGeometry([{ points: [[10, NaN]] }], 0, 100, 360, 156), null);
  assert.equal(historyGeometry(series, 100, 100, 360, 156), null);
  assert.equal(historyGeometry(series, 0, 100, 360, 156).bandTop, null);
  assert.equal(numericState('12.5'), 12.5);
  for (const value of ['unavailable', 'unknown', '', '0x10', 'Infinity', null]) assert.ok(Number.isNaN(numericState(value)));
  const smoothed = historyGeometry(series, 0, 100, 360, 156, 60, 'de', { band: [-4, 8] });
  assert.notEqual(smoothed.lines[0].path, chart.lines[0].path);
  assert.equal(smoothed.lines[0].path.match(/M/g).length, 2);
  assert.match(cardSource, /name: "smoothing_minutes", selector: \{ number: \{ min: 0, max: 60/);
});

test('energy and anomaly history render the same W/kW chart for the same readings', (t) => {
  const createElement = (tag) => ({
    tag, children: [], style: {}, attributes: {},
    append(...children) { this.children.push(...children); },
    setAttribute(name, value) { this.attributes[name] = value; },
  });
  globalThis.document = { createElement, createElementNS: (_namespace, tag) => createElement(tag) };
  t.after(() => { delete globalThis.document; });

  const entity = 'sensor.power';
  const points = [[0, 0.6], [180, 1.2], [400, 1.5], [600, NaN], [700, 0.8]];
  const band = { kind: 'baseline', band_low: 0.2, band_high: 1.4 };
  const energy = new PowermeshEnergyCard();
  const anomaly = new PowermeshAnomalyCard();
  energy.setConfig({ entity: 'sensor.overview', show_history: true });
  anomaly.setConfig({ show_history: true });
  assert.equal(energy._config.smoothing_minutes, 0);
  assert.equal(anomaly._config.smoothing_minutes, energy._config.smoothing_minutes);
  energy._hass = { states: { [entity]: source('0.8', 'kW') } };
  energy._powerHistory = { start: 0, end: 1000, result: {
    [entity]: points.map(([time, value]) => ({ lu: time, s: Number.isFinite(value) ? String(value) : 'unavailable' })),
  } };
  anomaly._historyKey = `6|${entity}`;
  anomaly._history = { start: 0, end: 1000, series: { [entity]: points } };

  const charts = (smoothing) => {
    energy._config.smoothing_minutes = anomaly._config.smoothing_minutes = smoothing;
    return [
      energy._renderPowerHistory([{ entity, label: 'Leistung', color: '#123456' }], 'de'),
      anomaly._renderMonitorHistory({ entity_id: entity, unit: 'kW', ...band }, 'de'),
    ].map((container) => {
      // Recursively find the SVG node and return its children (paths, texts, rects)
      const svgChildren = (node) => node.tag === 'svg' ? node.children : (node.children || []).flatMap(svgChildren);
      return svgChildren(container);
    });
  };
  const labels = (chart) => chart.filter(({ tag }) => tag === 'text').map(({ textContent }) => textContent);
  const path = (chart) => chart.find(({ tag }) => tag === 'path').attributes.d;
  for (const smoothing of [0, 5]) {
    const [energyChart, anomalyChart] = charts(smoothing);
    assert.deepEqual(labels(anomalyChart), labels(energyChart));
    assert.equal(path(anomalyChart), path(energyChart));
    assert.equal(path(anomalyChart).match(/M/g).length, 2);
    assert.ok(anomalyChart.some(({ tag }) => tag === 'rect'));
  }

  anomaly._history.series[entity] = [[0, -1.2], [180, 0.8]];
  const [, signedChart] = charts(0);
  assert.match(path(signedChart), /^M\d+(?:\.\d+)? \d+(?:\.\d+)? C/);
  assert.match(path(signedChart), /H\d+(?:\.\d+)?$/, 'smooth curve holds the last value to the right edge');
  assert.ok(labels(signedChart).some((label) => label.startsWith('-') && label.endsWith('kW')));
});

test('anomaly card header template contains no loose CSS', () => {
  assert.match(new PowermeshAnomalyCard().shadowRoot.innerHTML, /^\s*<style>[^<]*ha-card\.no-header header[^<]*<\/style>\s*<ha-card>/);
});

test('optional timeline positions findings in the window and keeps open findings until now', () => {
  const start = Date.parse('2026-11-01T00:00:00Z') / 1000;
  const end = start + 100 * 3600;
  const iso = (hours) => new Date((start + hours * 3600) * 1000).toISOString();
  assert.deepEqual(timelineSegments([
    { since: iso(25), resolved: iso(50), type: 'deviation', category: 'behavior' },
    { since: iso(90), type: 'no_data', category: 'data_quality' },
    { since: iso(-20), resolved: iso(-10), type: 'deviation', category: 'behavior' },
    { since: 'invalid', type: 'deviation', category: 'behavior' },
  ], start, end), [
    { left: 25, width: 25, type: 'deviation', category: 'behavior', open: false },
    { left: 90, width: 10, type: 'no_data', category: 'data_quality', open: true },
  ]);
  assert.deepEqual(timelineSegments([], end, start), []);
});

test('meter card digit formatter splits integer and decimal drums and flags red decimal drum', () => {
  const formatted = formatMeterDigits(12345.67, 1, 6);
  assert.equal(formatted.intStr, '012345');
  assert.equal(formatted.decStr, '7');
  assert.equal(formatted.formatted, '012345,7');
  assert.equal(formatted.digits.length, 7);
  for (let i = 0; i < 6; i++) {
    assert.equal(formatted.digits[i].isRed, false);
    assert.equal(formatted.digits[i].role, 'integer');
  }
  assert.equal(formatted.digits[6].isRed, true);
  assert.equal(formatted.digits[6].role, 'decimal');
  assert.equal(formatted.digits[6].char, '7');
  assert.equal(formatted.digits[6].progress, 0.7);

  const integerOnly = formatMeterDigits(42, 0, 5);
  assert.equal(integerOnly.formatted, '00042');
  assert.equal(integerOnly.digits.length, 5);
  assert.ok(integerOnly.digits.every((d) => !d.isRed));
  assert.equal(integerOnly.digits[4].progress, 0);

  assert.equal(formatMeterDigits(null), null);
  assert.equal(formatMeterDigits('invalid'), null);
  assert.equal(formatMeterDigits(NaN), null);
});

test('ferraris wheel speed scales dynamically with power and reverses on export', () => {
  const high = ferrarisSpeed(3000);
  assert.equal(high.active, true);
  assert.equal(high.reverse, false);
  assert.equal(high.duration, 0.8);

  const standby = ferrarisSpeed(80);
  assert.equal(standby.active, true);
  assert.equal(standby.reverse, false);
  assert.equal(standby.duration, 30);

  const moderate = ferrarisSpeed(1000);
  assert.equal(moderate.duration, 2.4);

  const exportPower = ferrarisSpeed(-1200);
  assert.equal(exportPower.active, true);
  assert.equal(exportPower.reverse, true);
  assert.equal(exportPower.duration, 2.0);

  const zero = ferrarisSpeed(0);
  assert.equal(zero.active, false);
  assert.equal(zero.duration, 0);

  const trivial = ferrarisSpeed(1.2);
  assert.equal(trivial.active, false);

  assert.equal(ferrarisSpeed(null).active, false);
  assert.equal(ferrarisSpeed(NaN).active, false);
});

test('meter card configuration normalizes single and multi entity setups', () => {
  const single = meterStyleConfig({
    entity: 'sensor.stromzaehler_bezug',
    name: 'Netzbezug',
    style: 'ferraris',
    disk_power_entity: 'sensor.leistung',
    decimals: 1,
  });
  assert.equal(single.length, 1);
  assert.equal(single[0].entity, 'sensor.stromzaehler_bezug');
  assert.equal(single[0].style, 'ferraris');

  const multi = meterStyleConfig({
    entities: [
      { entity: 'sensor.meter1', style: 'ferraris' },
      { entity: 'sensor.meter2', style: 'ebz' },
      { entity: 'sensor.meter3', style: 'emh' },
      'sensor.meter4',
    ],
  });
  assert.equal(multi.length, 4);
  assert.equal(multi[0].style, 'ferraris');
  assert.equal(multi[1].style, 'ebz');
  assert.equal(multi[2].style, 'emh');
  assert.equal(multi[3].entity, 'sensor.meter4');

  assert.deepEqual(meterStyleConfig(null), []);
  assert.deepEqual(meterStyleConfig({}), []);
});

test('vfd 7-segment digit map and svg renderer produce all segments', () => {
  assert.deepEqual(VFD_SEGMENTS['0'], ['a', 'b', 'c', 'd', 'e', 'f']);
  assert.deepEqual(VFD_SEGMENTS['8'], ['a', 'b', 'c', 'd', 'e', 'f', 'g']);
  assert.deepEqual(VFD_SEGMENTS['-'], ['g']);
  const svg0 = renderVfdDigitSvg('0');
  assert.match(svg0, /class="seg on".*points="4,2 18,2 16,5 6,5"/);
  assert.match(svg0, /class="seg off".*points="4,19 6,17 16,17 18,19 16,21 6,21"/);
});

test('powermesh-meter-card provides editor element, stub config and registers in customCards', () => {
  assert.equal(typeof PowermeshMeterCard.getConfigElement, 'function');
  assert.equal(typeof PowermeshMeterCard.getStubConfig, 'function');
  const stub = PowermeshMeterCard.getStubConfig({
    states: {
      'sensor.grid_total': { attributes: { device_class: 'energy', unit_of_measurement: 'kWh' }, entity_id: 'sensor.grid_total' },
      'sensor.grid_power': { attributes: { device_class: 'power', unit_of_measurement: 'W' }, entity_id: 'sensor.grid_power' },
    },
  });
  assert.equal(stub.entity, 'sensor.grid_total');
  assert.equal(stub.disk_power_entity, 'sensor.grid_power');
  assert.equal(stub.style, 'ferraris');
  assert.equal(stub.animate_digits, true);
  assert.equal(stub.animate_disc, true);
  assert.equal(stub.show_header, true);
  assert.match(cardSource, /value:\s*"ebz"/);
  assert.match(cardSource, /value:\s*"emh"/);
  assert.match(cardSource, /animate_digits/);
  assert.match(cardSource, /animate_disc/);
  assert.match(cardSource, /name: \"animate_disc\"/);
  assert.match(cardSource, /show_header/);
  assert.match(cardSource, /no-header/);
  assert.match(cardSource, /ferraris-drum-ribbon/);
  assert.match(cardSource, /type:\s*"powermesh-meter-card"/);
  const entry = window.customCards.find((card) => card.type === 'powermesh-meter-card');
  assert.equal(entry.name, 'Powermesh Zähler');
  globalThis.document = { querySelector: () => ({ hass: { language: 'en' } }) };
  try {
    assert.equal(entry.name, 'Powermesh Meter');
    assert.equal(PowermeshMeterCard.getStubConfig({ language: 'en', states: {} }).name, 'Grid import');
  } finally {
    delete globalThis.document;
  }
  assert.match(cardSource, /customElements\.define\("powermesh-meter-card", PowermeshMeterCard\)/);
  assert.match(cardSource, /customElements\.define\("powermesh-meter-card-editor", PowermeshMeterCardEditor\)/);
});

test('powermesh-meter-card ferraris power info has no text variable collision', () => {
  assert.doesNotThrow(() => {
    const card = new PowermeshMeterCard();
    card._hass = { locale: { language: 'de' }, states: {} };
    const result = card._formatFerrarisPowerInfo(
      { disk_power_entity: 'sensor.grid_power' },
      { active: true, power: 900, duration: 1, reverse: false, estimated: false, hasPowerValue: true }
    );
    assert.equal(result.text, '900 W');

    const estImportDe = card._formatFerrarisPowerInfo(
      {},
      { active: true, power: 900, duration: 2.7, reverse: false, estimated: true, hasPowerValue: true }
    );
    assert.deepEqual(estImportDe, { text: '~ 900 W · geschätzt', isExport: false, estimated: true });

    const estExportDe = card._formatFerrarisPowerInfo(
      {},
      { active: true, power: -450, duration: 5.3, reverse: true, estimated: true, hasPowerValue: true }
    );
    assert.deepEqual(estExportDe, { text: '~ –450 W · geschätzt', isExport: true, estimated: true });

    const estIdleKnownDe = card._formatFerrarisPowerInfo(
      {},
      { active: false, power: 0, duration: 0, reverse: false, estimated: true, hasPowerValue: true }
    );
    assert.deepEqual(estIdleKnownDe, { text: '~ 0 W · Stillstand', isExport: false, estimated: true });

    const estIdleUnknownDe = card._formatFerrarisPowerInfo(
      {},
      { active: false, power: 0, duration: 0, reverse: false, estimated: true, hasPowerValue: false }
    );
    assert.deepEqual(estIdleUnknownDe, { text: '0 W · Stillstand', isExport: false, estimated: true });

    card._hass = { language: 'en', locale: { language: 'en' }, states: {} };
    assert.equal(
      card._formatFerrarisPowerInfo({}, { active: true, power: 900, duration: 2.7, reverse: false, estimated: true, hasPowerValue: true }).text,
      '~ 900 W · estimated'
    );
    assert.equal(
      card._formatFerrarisPowerInfo({}, { active: true, power: -450, duration: 5.3, reverse: true, estimated: true, hasPowerValue: true }).text,
      '~ –450 W · estimated'
    );
    assert.equal(
      card._formatFerrarisPowerInfo({}, { active: false, power: 0, duration: 0, reverse: false, estimated: true, hasPowerValue: true }).text,
      '~ 0 W · Stopped'
    );
    assert.equal(
      card._formatFerrarisPowerInfo({}, { active: false, power: 0, duration: 0, reverse: false, estimated: true, hasPowerValue: false }).text,
      '0 W · Stopped'
    );
  });
});

test('anomaly monitor preserves real recorder history when profile_week is present', (t) => {
  const createElement = (tag) => ({
    tag, children: [], style: { setProperty() {} }, attributes: {},
    append(...children) { this.children.push(...children); },
    setAttribute(name, value) { this.attributes[name] = value; },
  });
  globalThis.document = { createElement, createElementNS: (_namespace, tag) => createElement(tag) };
  t.after(() => { delete globalThis.document; });

  const entity = 'sensor.pump_power';
  const nowSec = Math.floor(Date.now() / 1000);
  const startSec = nowSec - 6 * 3600;
  const realPoints = [[startSec + 60, 111], [startSec + 3600, 222], [nowSec - 60, 333]];
  const anomaly = new PowermeshAnomalyCard();
  anomaly.setConfig({ show_history: true, history_hours: 6 });
  anomaly._hass = { config: { time_zone: 'UTC' }, locale: { language: 'de' }, states: {} };
  anomaly._historyKey = `6|${entity}`;
  anomaly._history = { start: startSec, end: nowSec, series: { [entity]: realPoints } };

  const findLegendText = (node) => {
    const texts = [];
    if (typeof node.textContent === 'string') texts.push(node.textContent);
    for (const child of node.children || []) texts.push(...findLegendText(child));
    return texts;
  };

  const notReadyWeek = Object.fromEntries(Array.from({ length: 7 }, (_, weekday) => [String(weekday), Array.from({ length: 24 }, (_, hour) => ({
    hour, ready: false,
  }))]));
  const renderedNotReady = anomaly._renderMonitorHistory({
    entity_id: entity, name: 'Pumpe', kind: 'baseline', unit: 'W', band_low: 50, band_high: 250, profile_week: notReadyWeek,
  }, 'de');
  const notReadyTexts = findLegendText(renderedNotReady);
  assert.ok(notReadyTexts.includes('Pumpe'));
  assert.ok(!notReadyTexts.some((txt) => txt.includes('Gelernter Verlauf')));
  assert.ok(!notReadyTexts.some((txt) => txt.includes('Keine Werte im Zeitraum')));

  const readyWeek = Object.fromEntries(Array.from({ length: 7 }, (_, weekday) => [String(weekday), Array.from({ length: 24 }, (_, hour) => ({
    hour, ready: true, reference: 100, band_low: 80, band_high: 120,
  }))]));
  const renderedReady = anomaly._renderMonitorHistory({
    entity_id: entity, name: 'Pumpe', kind: 'baseline', unit: 'W', band_low: 80, band_high: 120, profile_week: readyWeek,
  }, 'de');
  const readyTexts = findLegendText(renderedReady);
  assert.ok(readyTexts.includes('Pumpe'));
  assert.ok(!readyTexts.some((txt) => txt.includes('Gelernter Verlauf')));

  // When Recorder history has no finite samples, fall back to the learned profile reference curve.
  anomaly._history = { start: startSec, end: nowSec, series: { [entity]: [[startSec + 60, NaN]] } };
  const renderedFallback = anomaly._renderMonitorHistory({
    entity_id: entity, name: 'Pumpe', kind: 'baseline', unit: 'W', band_low: 80, band_high: 120, profile_week: readyWeek,
  }, 'de');
  const fallbackTexts = findLegendText(renderedFallback);
  assert.ok(fallbackTexts.some((txt) => txt.includes('Gelernter Verlauf: Pumpe')));
});

test('history readout declares rangeMinimum and rangeMaximum outside the hovered branch and new profile labels translate', () => {
  const readoutStart = cardSource.indexOf('const updateReadout = (plot) => {');
  const hoveredStart = cardSource.indexOf('if (hovered) {', readoutStart);
  const beforeHovered = cardSource.slice(readoutStart, hoveredStart);
  const insideHovered = cardSource.slice(hoveredStart, cardSource.indexOf('values.forEach((node, seriesIndex) => {', hoveredStart));
  assert.match(beforeHovered, /let rangeMinimum = undefined;/);
  assert.match(beforeHovered, /let rangeMaximum = undefined;/);
  assert.doesNotMatch(insideHovered, /\blet rangeMinimum\b|\blet rangeMaximum\b/);
  assert.match(insideHovered, /\} else if \(geometry\.band\) \{/);

  const en = { language: 'en' };
  assert.equal(widgetText(en, 'Dynamisches Normalband: Ober- und Untergrenze'), 'Dynamic normal band: upper and lower bounds');
  assert.equal(widgetText(en, 'Gelernter Verlauf'), 'Learned profile');
  assert.equal(widgetText(en, 'Dynamischer Normalbereich'), 'Dynamic normal range');
  assert.equal(widgetText(en, 'Obergrenze'), 'Upper bound');
  assert.equal(widgetText(en, 'Untergrenze'), 'Lower bound');
  assert.equal(widgetText(en, 'dynamisch'), 'dynamic');
});

test('powermesh-meter-card can disable the optional ferraris disc animation', () => {
  const card = Object.create(PowermeshMeterCard.prototype);
  card._discAnimations = new Map();
  const track = { style: { setProperty() {} }, isConnected: true };
  card._attachDiscAnimation(track, ferrarisSpeed(1200), null, false);
  const disabledAnim = card._discAnimations.get(track);
  assert.ok(disabledAnim);
  assert.equal(disabledAnim.animate, false);
  assert.equal(disabledAnim.targetVelocity, 0);
  assert.equal(disabledAnim.currentVelocity, 0);
  assert.equal(disabledAnim.position, 0);
  assert.equal(disabledAnim.rafId, null);
  assert.equal(track.style.transform, 'translate3d(0, 0, 0)');

  card._updateDiscAnimation(track, ferrarisSpeed(1200));
  assert.equal(card._discAnimations.get(track).rafId, null);

  const activeCard = Object.create(PowermeshMeterCard.prototype);
  activeCard._discAnimations = new Map();
  activeCard._attachDiscAnimation(track, ferrarisSpeed(1200), null, true);
  assert.equal(activeCard._discAnimations.get(track).animate, true);
  assert.equal(activeCard._discAnimations.get(track).targetVelocity, -25);

  activeCard.disconnectedCallback();
  card.disconnectedCallback();
});

test('all three dashboard cards support optional show_header defaulting to true', () => {
  const energyStub = PowermeshEnergyCard.getStubConfig({ states: {} });
  assert.equal(energyStub.show_header, true);

  const anomalyStub = PowermeshAnomalyCard.getStubConfig({ states: {} });
  assert.equal(anomalyStub.show_header, true);

  const meterStub = PowermeshMeterCard.getStubConfig({ states: {} });
  assert.equal(meterStub.show_header, true);

  assert.match(cardSource, /ha-card\.no-header header \{ display: none; \}/);
  assert.match(cardSource, /show_header: "Kopfbereich mit Titel anzeigen"/);
});

test('resolveGridImportPower falls back to grid import power sources when disk_power_entity is omitted', () => {
  // 1. Explicit disk_power_entity takes precedence
  const explicit = resolveGridImportPower({
    states: {
      'sensor.custom_p': { state: '750', attributes: { unit_of_measurement: 'W' } },
      'sensor.grid_import': { state: '1500', attributes: { unit_of_measurement: 'W' } },
    },
  }, { entity: 'sensor.energy', disk_power_entity: 'sensor.custom_p' });
  assert.equal(explicit, 750);

  // 2. Conversion from kW to W
  const kw = resolveGridImportPower({
    states: {
      'sensor.custom_p': { state: '2.5', attributes: { unit_of_measurement: 'kW' } },
    },
  }, { disk_power_entity: 'sensor.custom_p' });
  assert.equal(kw, 2500);

  // 3. Fallback to powermesh overview sensor roles.grid_import_power
  const overviewFallback = resolveGridImportPower({
    states: {
      'sensor.powermesh_overview': {
        attributes: { roles: { grid_import_power: ['sensor.main_grid_in'] } },
      },
      'sensor.main_grid_in': { state: '1234', attributes: { unit_of_measurement: 'W', device_class: 'power' } },
    },
  }, { entity: 'sensor.some_meter' });
  assert.equal(overviewFallback, 1234);

  // 4. Fallback to sibling power sensor
  const siblingFallback = resolveGridImportPower({
    states: {
      'sensor.stromzaehler_bezug': { state: '12000.5', attributes: { unit_of_measurement: 'kWh' } },
      'sensor.stromzaehler_leistung': { state: '450', attributes: { unit_of_measurement: 'W', device_class: 'power' } },
    },
  }, { entity: 'sensor.stromzaehler_bezug' });
  assert.equal(siblingFallback, 450);

  // 5. Fallback to dedicated Netzbezug sensor
  const netzbezugFallback = resolveGridImportPower({
    states: {
      'sensor.netzbezug': { state: '890', attributes: { unit_of_measurement: 'W', device_class: 'power' } },
    },
  }, { entity: 'sensor.random_total' });
  assert.equal(netzbezugFallback, 890);

  // 6. Fallback to entity itself if already a power sensor
  const directPower = resolveGridImportPower({
    states: {
      'sensor.power_meter': { state: '320', attributes: { unit_of_measurement: 'W', device_class: 'power' } },
    },
  }, { entity: 'sensor.power_meter' });
  assert.equal(directPower, 320);

  // 7. Returns null if no power candidate exists
  const none = resolveGridImportPower({
    states: {
      'sensor.temperature': { state: '21', attributes: { unit_of_measurement: '°C' } },
    },
  }, { entity: 'sensor.water_meter' });
  assert.equal(none, null);
});

test('simulateDiscPhysics exhibits mechanical component inertia with smooth acceleration and braking', () => {
  // 1. Smooth spin-up from standstill (target: -25 %/s)
  let v = 0;
  const target = -25;
  v = simulateDiscPhysics(v, target, 0.5, 1.8);
  assert.ok(v < -5 && v > -8, `After 0.5s, expected ~ -6, got ${v}`);

  // After 2.0s, approaches target
  for (let i = 0; i < 3; i++) {
    v = simulateDiscPhysics(v, target, 0.5, 1.8);
  }
  assert.ok(v < -15 && v > -23, `After 2.0s, expected ~ -17, got ${v}`);

  // 2. Smooth spin-down when load turns off (target: 0)
  v = simulateDiscPhysics(v, 0, 0.5, 1.8);
  assert.ok(v > -18, `Should decelerate towards 0, got ${v}`);

  // Snap to 0 when near standstill
  const nearZero = simulateDiscPhysics(-0.03, 0, 0.1, 1.8);
  assert.equal(nearZero, 0);

  // 3. Smooth reversal when switching from import to export
  v = -20;
  const exportTarget = 20;
  v = simulateDiscPhysics(v, exportTarget, 0.5, 1.8);
  assert.ok(v > -20, 'Should brake towards 0 before reversing');
  v = simulateDiscPhysics(v, exportTarget, 1.5, 1.8);
  assert.ok(v > 0, `Should cross zero and accelerate in reverse, got ${v}`);
});

test('powermesh-meter-card manages realistic disc inertia lifecycle and target velocities', () => {
  const card = Object.create(PowermeshMeterCard.prototype);
  card._discAnimations = new Map();
  assert.equal(typeof card._calcTargetVelocity, 'function');

  // Forward Bezug (power > 0): target velocity is negative (moving right to left)
  const forward = card._calcTargetVelocity({ active: true, duration: 2.0, reverse: false });
  assert.equal(forward, -25);

  // Reverse Einspeisung (power < 0): target velocity is positive (moving left to right)
  const reverse = card._calcTargetVelocity({ active: true, duration: 2.5, reverse: true });
  assert.equal(reverse, 20);

  // Standstill (active: false): target velocity is 0
  const still = card._calcTargetVelocity({ active: false, duration: 0, reverse: false });
  assert.equal(still, 0);

  // Cleanup on disconnect
  card._discAnimations.set('fakeTrack', { rafId: 123 });
  card.disconnectedCallback();
  assert.equal(card._discAnimations.size, 0);
});

test('meter rendering keeps new disc animations and cleans only removed tracks', () => {
  const card = Object.create(PowermeshMeterCard.prototype);
  const oldTrack = {};
  const newTrack = {};
  const oldSection = { dataset: { style: 'modern' }, track: oldTrack };
  const newSection = { dataset: {}, track: newTrack, addEventListener() {} };
  const body = {
    children: [oldSection],
    replaceChildren(...sections) { this.children = sections; },
  };
  let removedObserverDisconnected = false;
  const retainedObserver = { disconnect() { assert.fail('New disc observer must remain attached'); } };
  card._discAnimations = new Map([
    [oldTrack, { resizeObserver: { disconnect() { removedObserverDisconnected = true; } } }],
  ]);
  card._config = { entity: 'sensor.meter', style: 'ferraris' };
  card._hass = { states: { 'sensor.meter': source('100', 'kWh') } };
  card.shadowRoot = {
    querySelector(selector) { return selector === '.meters-body' ? body : null; },
    contains(track) { return body.children.some((section) => section.track === track); },
  };
  card._estimatePowerForItem = () => null;
  card._renderFerraris = () => {
    card._discAnimations.set(newTrack, { resizeObserver: retainedObserver });
    return newSection;
  };

  card._render();

  assert.deepEqual(body.children, [newSection]);
  assert.equal(card._discAnimations.has(newTrack), true);
  assert.equal(card._discAnimations.has(oldTrack), false);
  assert.equal(removedObserverDisconnected, true);
});

test('Ferraris updates restore disc animation state after reconnecting', () => {
  const card = Object.create(PowermeshMeterCard.prototype);
  const track = { style: { setProperty() {} } };
  const section = {
    querySelector(selector) { return selector === '.ferraris-disc-track' ? track : null; },
  };
  card._config = {};
  card._discAnimations = new Map([[track, { rafId: null }]]);
  card.disconnectedCallback();
  assert.equal(card._discAnimations.size, 0);

  card._updateFerraris(section, {}, 'Zähler', null, null, ferrarisSpeed(0), 'kWh', 0, 1);

  assert.equal(card._discAnimations.has(track), true);
  assert.equal(card._discAnimations.get(track).targetVelocity, 0);
  card.disconnectedCallback();
});

test('estimatePowerFromEnergyChanges estimates power from reading deltas, ignores unchanged renders and decays smoothly', () => {
  const store = new Map();
  const base = Date.parse('2026-11-23T12:00:00Z');

  // First reading records anchor without fabricating power
  assert.equal(estimatePowerFromEnergyChanges(store, 'sensor.house_kwh', 100.00, 'kWh', {
    sampleTimeMs: base,
    nowMs: base,
    stateClass: 'total_increasing',
  }), null);

  // Unrelated HA updates with identical reading do not clobber anchor timestamp
  assert.equal(estimatePowerFromEnergyChanges(store, 'sensor.house_kwh', 100.00, 'kWh', {
    sampleTimeMs: base,
    nowMs: base + 1000,
    stateClass: 'total_increasing',
  }), null);

  // +0.01 kWh (+10 Wh) after 30s => 1200 W
  const watts = estimatePowerFromEnergyChanges(store, 'sensor.house_kwh', 100.01, 'kWh', {
    sampleTimeMs: base + 30_000,
    nowMs: base + 30_000,
    stateClass: 'total_increasing',
  });
  assert.ok(Math.abs(watts - 1200) < 0.01, `Expected 1200 W, got ${watts}`);

  // Subsequent HA renders 5s later with unchanged reading preserve 1200 W instead of dropping to 0
  const held = estimatePowerFromEnergyChanges(store, 'sensor.house_kwh', 100.01, 'kWh', {
    sampleTimeMs: base + 30_000,
    nowMs: base + 35_000,
    stateClass: 'total_increasing',
  });
  assert.ok(Math.abs(held - 1200) < 0.01, `Expected held 1200 W, got ${held}`);

  // After 90s without further change (2x the 45s hold window), decays smoothly to ~600 W
  const decayed = estimatePowerFromEnergyChanges(store, 'sensor.house_kwh', 100.01, 'kWh', {
    sampleTimeMs: base + 30_000,
    nowMs: base + 30_000 + 90_000,
    stateClass: 'total_increasing',
  });
  assert.ok(Math.abs(decayed - 600) < 1, `Expected ~600 W after decay, got ${decayed}`);

  // Over 1 hour with no change settles at 0 W
  const settled = estimatePowerFromEnergyChanges(store, 'sensor.house_kwh', 100.01, 'kWh', {
    sampleTimeMs: base + 30_000,
    nowMs: base + 30_000 + 3700_000,
    stateClass: 'total_increasing',
  });
  assert.equal(settled, 0);

  // Counter reset on total_increasing re-anchors to 0 without negative spike
  const reset = estimatePowerFromEnergyChanges(store, 'sensor.house_kwh', 0.02, 'kWh', {
    sampleTimeMs: base + 3750_000,
    nowMs: base + 3750_000,
    stateClass: 'total_increasing',
  });
  assert.equal(reset, 0);
});

test('powermesh-meter-card estimates power from meter changes and seeds from history when disk_power_entity is omitted', async () => {
  const card = Object.create(PowermeshMeterCard.prototype);
  card._energyEstimator = new Map();
  card._seededHistoryEntities = new Set();
  card._historyLoadingEntities = new Set();
  card._config = { entity: 'sensor.heating_kwh', style: 'ferraris' };

  const nowMs = Date.now();
  const t0 = nowMs - 120_000;
  const t1 = nowMs - 60_000;
  let wsCalled = false;
  card._hass = {
    states: {
      'sensor.heating_kwh': {
        entity_id: 'sensor.heating_kwh',
        state: '12.02',
        attributes: { unit_of_measurement: 'kWh', state_class: 'total_increasing' },
        last_changed: new Date(t1).toISOString(),
      },
      // Unrelated grid sensor must NOT override meter estimation when disk_power_entity is omitted
      'sensor.netzbezug': {
        entity_id: 'sensor.netzbezug',
        state: '4500',
        attributes: { unit_of_measurement: 'W', device_class: 'power' },
      },
    },
    callWS: async (msg) => {
      wsCalled = msg.type === 'history/history_during_period';
      return {
        'sensor.heating_kwh': [
          { s: '12.00', lu: t0 / 1000 },
          { s: '12.02', lu: t1 / 1000 },
        ],
      };
    },
  };
  card._render = () => {};

  // Trigger estimation; history seeding resolves asynchronously
  card._estimatePowerForItem({ entity: 'sensor.heating_kwh' }, card._hass.states['sensor.heating_kwh'], 12.02, 'kWh');
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(wsCalled, true);

  // +0.02 kWh (+20 Wh) over 60s => 1200 W (held within 90s window, NOT 4500 W from unrelated netzbezug)
  const estimated = card._estimatePowerForItem({ entity: 'sensor.heating_kwh' }, card._hass.states['sensor.heating_kwh'], 12.02, 'kWh');
  assert.ok(estimated > 1150 && estimated < 1250, `Expected ~1200 W from history, got ${estimated}`);
});

test('computeFerrarisDrumPositions computes monotonic fractional offset and cascading Geneva carry-over', () => {
  // Continuous decimal position without premature rounding jump
  const pos67 = computeFerrarisDrumPositions(12345.67, 1, 6);
  assert.deepEqual(pos67, [0, 1, 2, 3, 4, 5, 6.7]);

  // Carry-over from tenths (9.7) pulls units roller (5 -> 5.7) smoothly
  const carrySingle = computeFerrarisDrumPositions(12345.97, 1, 6);
  assert.deepEqual(carrySingle, [0, 1, 2, 3, 4, 5.7, 9.7]);

  // Multi-digit 99.95 carry cascades across all trailing nines simultaneously
  const carryMulti = computeFerrarisDrumPositions(199.95, 1, 6);
  assert.deepEqual(carryMulti, [0, 0, 0, 1.5, 9.5, 9.5, 9.5]);

  // Deterministic formatted serial plate
  assert.match(ferrarisSerialNumber('sensor.stromzaehler_bezug'), /^21 \d{3} \d{3}$/);
});

test('drawFerrarisDiscCanvas renders 3D milled disc and calibration mark onto 2D context', () => {
  const ops = [];
  const gradientStub = { addColorStop: () => {} };
  const fakeCanvas = {
    clientWidth: 220,
    clientHeight: 13,
    width: 220,
    height: 13,
    getContext: () => ({
      setTransform: () => ops.push('setTransform'),
      clearRect: () => ops.push('clearRect'),
      createLinearGradient: () => gradientStub,
      fillRect: () => ops.push('fillRect'),
      save: () => ops.push('save'),
      restore: () => ops.push('restore'),
      beginPath: () => ops.push('beginPath'),
      roundRect: () => ops.push('roundRect'),
      clip: () => ops.push('clip'),
    }),
  };
  drawFerrarisDiscCanvas(fakeCanvas, 0, -25, false);
  assert.ok(ops.includes('clip'));
  assert.ok(ops.filter((o) => o === 'fillRect').length > 50, 'Should render milled graduations and calibration mark');
});

test('uPlot loader guards invalid browser locales and meter styles define 320px responsive bounds', () => {
  const loaderStart = cardSource.indexOf('function loadPowermeshUPlot() {');
  const loaderBody = cardSource.slice(loaderStart, cardSource.indexOf('function renderHistoryChart(', loaderStart));
  assert.match(loaderBody, /new Intl\.NumberFormat\(uPlotNavigator\.language\)/);
  assert.match(loaderBody, /uPlotNavigator = \{ language: "en-US" \}/);
  assert.match(cardSource, /\.meters-body \{[^}]*container-type: inline-size;/);
  assert.match(cardSource, /@container \(max-width: 330px\)/);
  assert.match(cardSource, /\.style-ebz \{[^}]*overflow: hidden;/);
  assert.match(cardSource, /\.style-emh \{[^}]*overflow: hidden;/);
  assert.match(cardSource, /\.style-nixie \{ max-width: 100%; box-sizing: border-box;/);
  assert.match(cardSource, /\.nixie-display \{ max-width: 100%; box-sizing: border-box;/);
  assert.match(cardSource, /\.style-vfd \{ max-width: 100%; box-sizing: border-box;/);
  assert.match(cardSource, /\.vfd-display \{ max-width: 100%; box-sizing: border-box;/);
});
