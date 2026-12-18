# Powermesh Energie – Home Assistant Integration (Prototyp)

Lokale Erkennung von Auffälligkeiten für Home Assistant: Powermesh schlägt
anhand deiner Bereiche, Labels und Geräte passende Sensoren vor, lernt deren
Normalbereich und meldet ungewöhnliches Verhalten oder Datenprobleme – direkt
in Home Assistant, ohne Konto und ohne Datenübertragung. Eine Energieübersicht
und eine Zählerkarte ergänzen die lokalen Dashboard-Funktionen.

> **Status: Prototyp.** Die Integration befindet sich in Entwicklung und kann
> sich noch ändern. Sie ist nicht offiziell Teil von Home Assistant und wird
> nicht vom Home-Assistant-Projekt geprüft.

## Beispiele für lokale Funktionen

- **Auffälligkeiten erkennen:** Eine Waschmaschine bleibt ungewöhnlich lange
  eingeschaltet, eine Wärmepumpe überschreitet ihren Lernbereich oder ein Sensor
  liefert länger keine Werte.
- **Zählerstände prüfen:** Ein kurzzeitiger Rücksprung kann als Glitch erkannt
  werden; ein dauerhafter Rückgang bleibt als mögliche Zähleränderung sichtbar.
- **Energiequellen zeigen:** Die Karte „Powermesh Energie“ kann Solar, Netzbezug,
  Einspeisung und einen Batteriespeicher zusammen anzeigen.
- **Zählerstände visualisieren:** Die Karte „Powermesh Zähler“ stellt Netzbezug,
  Einspeisung, PV-Erzeugung oder Wallbox-Verbrauch als Retro-Ferraris, EBZ, EMH,
  Modern, Nixie oder 80s-VFD dar.
- **Auffälligkeiten bestätigen:** Meldungen lassen sich bestätigen und können
  optional über eine Benachrichtigungs-Entität an das Handy gesendet werden.

Details und aktuelle Beispiele stehen auf der
[Powermesh-Website](https://powermesh.de/?r=how), die Installation in den
[FAQ](https://powermesh.de/?r=help) und Datenschutzgrenzen unter
[Datenschutz &amp; Sicherheit](https://powermesh.de/?r=security).

Die Erkennung ist eine Plausibilitätsprüfung und keine Diagnose. Sie verspricht
keine Einsparungen und steuert keine Geräte.

## Installation

1. **Einstellungen → Marketplace** (ab Home Assistant 2026.11) oder **HACS**
   (2026.10 und älter) öffnen.
2. Nach **„Powermesh Energie“** suchen und die Integration installieren.
3. Home Assistant neu starten.
4. Unter **Einstellungen → Geräte & Dienste** die Integration hinzufügen.

Ein Konto, API-Schlüssel oder Datenübertragung sind nicht erforderlich.
Einrichtung, Optionen, Datenablage und manuelle Hinzufügung stehen im
[Powermesh-Wiki](https://powermesh.de/?r=help).

[![Im Marketplace öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=maxhro&repository=powermesh-energy-homeassistant&category=integration)

## Dashboard-Karten

**Powermesh Auffälligkeiten** zeigt Meldungen, Lernfortschritt und bestätigte Auffälligkeiten:

![Karte Powermesh Auffälligkeiten mit synthetischem Temperaturverlauf und Normalbereich](docs/screenshots/auffaelligkeiten-karte.png)

**Powermesh Energie** zeigt lokale Energiequellen, Verlaufsdiagramme und Datenalter:

![Karte Powermesh Energie mit synthetischer Solarsumme und Leistungsverlauf zweier Quellen](docs/screenshots/energie-karte.png)

Keine Verbrauchsbilanz, Sparprognose oder Gerätesteuerung.

**Powermesh Zähler** visualisiert Zählerstände in den Stilvarianten
Retro Ferraris, EBZ, EMH, Modern, Nixie und 80s VFD.

![Karte Powermesh Zähler im Retro-Ferraris-Design](docs/screenshots/zaehler-karte-ferraris.png)

|                              EBZ                              |                            EMH                            |
| :-----------------------------------------------------------: | :--------------------------------------------------------: |
| ![EBZ Digitalzähler](docs/screenshots/zaehler-karte-ebz.png) | ![EMH Smart Meter](docs/screenshots/zaehler-karte-emh.png) |

|                           Modern                           |                          Nixie                          |                           VFD                           |
| :--------------------------------------------------------: | :------------------------------------------------------: | :------------------------------------------------------: |
| ![Modern Clean](docs/screenshots/zaehler-karte-modern.png) | ![Nixie Tubes](docs/screenshots/zaehler-karte-nixie.png) | ![80s Retro VFD](docs/screenshots/zaehler-karte-vfd.png) |

Ausführliche Konfiguration und weitere Bilder stehen im
[Powermesh-Wiki](https://powermesh.de/?r=help).

## Updates

Updates erscheinen unter **Einstellungen → System → Updates** bzw. unter
**Einstellungen → Marketplace** (bis Home Assistant 2026.10: HACS). Die neue
Version installieren und Home Assistant danach neu starten.

## Versionen

Diese Integration ist ein Prototyp in Version **0.9.14**. Sie wird unabhängig von
der Website powermesh.de versioniert und benötigt keinen Dienst.

## Lokale Tests

### Installationspaket (macOS und Windows)

Mit **PowerShell 7** lässt sich ohne Verbindung zu Home Assistant ein Paket bauen:

```powershell
pwsh -NoProfile -File ./build-package.ps1 -DryRun
pwsh -NoProfile -File ./build-package.ps1 -BuildPackage
```

Das Archiv `dist/powermesh-energy-homeassistant-0.9.14.zip` enthält

`custom_components/powermesh_energy` und die Lizenz, keine Testumgebung, Caches
oder Zugangsdaten. Vorhandene Archive werden nicht überschrieben.
Den enthaltenen Komponentenordner in das Konfigurationsverzeichnis von
Home Assistant entpacken und Home Assistant neu starten. Die Skripte installieren
nichts automatisch und veröffentlichen kein Release im Marketplace.

Die PowerShell-Paketprüfung läuft mit `node --test tests/package.test.mjs`
(Node wird nur für diese lokale Paketprüfung benötigt).

Mit einer separaten Python-Testumgebung: `pip install -r requirements_test.txt`,
danach `pytest -q` und `python -m compileall -q custom_components`.
Tests verwenden synthetische Daten und ersetzen den Netzwerktransport; sie kontaktieren
keine Produktivsysteme.

## Lizenz

Der Quellcode dieser Integration steht unter der [MIT-Lizenz](LICENSE).
Die Schnittstelle und die Dienste von powermesh.de sind nicht Gegenstand dieser
Lizenz; es werden daran keine Rechte eingeräumt. Ihre Nutzung richtet sich nach
den [Nutzungsbedingungen von powermesh.de](https://powermesh.de/?r=terms) und setzt
einen persönlichen Zugang voraus.

---

**English:** Prototype Home Assistant integration for local anomaly detection,
an energy overview and meter cards. It monitors confirmed sensors and reports
unusual behaviour or missing data. No account, data transfer or AI is required.
Setup, integration messages, dashboard cards and their editors are available in
English and German. Search for "Powermesh Energie" in Settings →
Marketplace (Home Assistant 2026.11+) or HACS (2026.10 and older). Adding this
repository manually is a fallback. Code: MIT.
