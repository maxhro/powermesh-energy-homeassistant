# Powermesh Energie – Home Assistant Integration (Prototyp)

Lokale Erkennung von Auffälligkeiten für Home Assistant: Powermesh schlägt
anhand deiner Bereiche, Labels und Geräte passende Sensoren vor, lernt deren
Normalbereich und meldet ungewöhnliches Verhalten oder Datenprobleme – direkt
in Home Assistant, ohne Konto und ohne Datenübertragung. Eine Energieübersicht
und eine Zählerkarte ergänzen die lokalen Dashboard-Funktionen.

> **Status: Prototyp.** Die Integration befindet sich in Entwicklung und kann
> sich noch ändern. Sie ist nicht offiziell Teil von Home Assistant und wird
> nicht vom Home-Assistant-Projekt geprüft.

## Funktionen

- **Sensorvorschläge aus deiner Struktur:** Passende Sensoren werden anhand von
  Bereichen, Labels und Geräten vorgeschlagen. Überwacht wird nur, was du
  bestätigst (höchstens 50 Sensoren).
- **Gelernter Normalbereich:** Leistung (W/kW/MW), Temperatur und Luftfeuchte
  erhalten nach mindestens 24 Stunden Lernzeit einen Normalbereich. Hält eine
  Abweichung 10 Minuten an, entsteht eine Meldung; kurze Spitzen werden ignoriert.
- **Zählerprüfung:** Energiezähler (`total_increasing`) werden auf kurzzeitige
  Rücksprünge (typische Ursache für Spitzen in der Energiestatistik) und auf
  dauerhaft gesunkene Zählerstände geprüft. Ein Rücksetzen auf (nahezu) null gilt
  als normaler Zählerneustart.
- **Datenausfall:** Liefert ein Sensor 30 Minuten keine gültigen Werte, wird
  das gemeldet.
- **Benachrichtigung und Bestätigung:** Meldungen erscheinen als
  Home-Assistant-Benachrichtigung und optional über eine
  Benachrichtigungs-Entität (z. B. Mobile App), höchstens alle 6 Stunden je
  Sensor und Art. Bestätigte Abweichungen lassen den Normalbereich weiterlernen.
- **Entitäten für Automationen:** Sensor **Offene Auffälligkeiten** und
  Binärsensor **Auffälligkeit** (Problem).
- **Dashboard-Karten:** „Powermesh Auffälligkeiten“ mit Meldungen und
  Normalbereichen, „Powermesh Energie“ mit lokalen Energiequellen und
  „Powermesh Zähler“ mit Zählerständen in sechs Darstellungen.

Die Erkennung ist eine Plausibilitätsprüfung und keine Diagnose. Sie verspricht
keine Einsparungen und steuert keine Geräte.

## Sprache

Einrichtung, Integrationsmeldungen, Dashboard-Karten und ihre Editoren sind auf
Deutsch und Englisch verfügbar. Die Karten verwenden die Oberflächensprache;
Zahlen und Datumsangaben folgen dem Home-Assistant-Gebietsschema. Eigene Titel
und Sensornamen bleiben unverändert.
Benachrichtigungen der Auffälligkeitserkennung verwenden die konfigurierte
Home-Assistant-Sprache: Deutsch für Deutsch, sonst Englisch.

## Deine Daten

Die Integration überträgt keine Daten an powermesh.de oder andere Dienste und
verwendet keine KI-Funktionen.

- **Auffälligkeiten:** Gespeichert werden je bestätigtem Sensor nur ein kompakter
  Lernstand (gleitender Mittelwert, typische Abweichung, letzte Werte) und bis zu
  20 beendete Meldungen in der geschützten `.storage`-Ablage von Home Assistant.
  Beim Entfernen des Eintrags wird dieser Lernstand gelöscht. Diagnosedaten
  enthalten nur Anzahlen, keine Werte oder Sensornamen.
- **Benachrichtigungen** enthalten Sensorname, Bereich und Werte. Wählst du eine
  Benachrichtigungs-Entität, gelten deren Zustellweg und Bedingungen.
- **Energieübersicht:** Gespeichert werden nur die ausgewählten
  Sensorreferenzen; die Karte liest aktuelle HA-Zustände.

Die vorhandene HA-Recorder-Aufbewahrung und Zugriffsrechte bleiben unverändert.
Hast du mit einer älteren Version eine Verbindung zu powermesh.de eingerichtet,
bleibt dieser Eintrag mit API-Schlüssel und lokal gepufferten Werten erhalten,
sendet aber nichts; eine Reparaturmeldung weist darauf hin. Entferne den Eintrag,
wenn du ihn nicht mehr brauchst.

## Installation über den Marketplace

Seit Home Assistant 2026.11 ist der Community-Store als **Marketplace** in
Home Assistant enthalten (bisher HACS). Er verwendet denselben Katalog.

[![Im Marketplace öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=maxhro&repository=powermesh-energy-homeassistant&category=integration)

Der Button öffnet das Repository im Marketplace (bzw. in HACS). Alternativ von Hand:

1. **Einstellungen → Marketplace** öffnen (Administratorrechte erforderlich).
2. **Aus Link hinzufügen** wählen und
   `https://github.com/maxhro/powermesh-energy-homeassistant` als Typ
   **Integration** eintragen (dafür muss der Marketplace mit GitHub verbunden sein).
3. „Powermesh Energie“ herunterladen und Home Assistant neu starten.
4. **Einstellungen → Geräte & Dienste → Integration hinzufügen → Powermesh Energie**

Nach Abschluss der Einrichtung und nach einem Update die Home-Assistant-Seite
im Browser einmal neu laden, damit die Dashboard-Karten verfügbar sind. Ein
HA-Neustart aktualisiert eine offene Browser-Sitzung nicht immer automatisch.

Home Assistant bis 2026.10: HACS öffnen → Menü (⋮) → **Benutzerdefinierte
Repositories** → Repository wie oben als **Integration** hinzufügen, dann
Schritte 3 und 4.

Voraussetzung: Home Assistant 2026.10.4 (getesteter Stand) oder neuer und Sensoren
mit passender Geräteklasse und Einheit. Ein Konto oder API-Schlüssel ist nicht
nötig. Das Integrations-Icon zeigt Home Assistant ab Version 2026.3 an.

## Einrichtung

Beim Hinzufügen der Integration wählst du **Auffälligkeiten lokal erkennen**
oder **Lokal ohne Konto nutzen** (Energieübersicht). Andere
Home-Assistant-Integrationen werden davon nicht geändert.

### Auffälligkeiten lokal erkennen

1. Optional Bereiche und Labels wählen, um die Vorschläge einzugrenzen.
2. Die vorgeschlagenen Sensoren prüfen und bestätigen (höchstens 50).
   Vorgeschlagen werden Leistung, Temperatur, Luftfeuchte (Messwerte) und
   Energiezähler; deaktivierte Entitäten werden übergangen. Die Liste ist nach
   Entitätstyp gruppiert und lässt sich nach Typ und per Suchbegriff filtern.
   „Alle auswählen“ und „Keine auswählen“ wirken nur auf die angezeigten Sensoren.
3. Empfindlichkeit (niedrig, mittel, hoch) und Benachrichtigungen wählen.

Die folgenden Abbildungen zeigen die Konfiguration mit synthetischen Testdaten;
der Einrichtungsdialog verwendet dieselben Schritte.

![Bereiche und Labels eingrenzen](docs/screenshots/einrichtung-struktur.png)

![Sensoren nach Suchbegriff und Typ filtern](docs/screenshots/einrichtung-sensoren.png)

![Überwachte Sensoren auswählen](docs/screenshots/einrichtung-sensorauswahl.png)

![Empfindlichkeit und Benachrichtigungen wählen](docs/screenshots/einrichtung-benachrichtigungen.png)

Auswahl und Einstellungen lassen sich unter **Konfigurieren** ändern. Bei
geänderter Einheit beginnt das Lernen für diesen Sensor neu; entfernte Sensoren
verlieren ihren Lernstand.

Die Aktion `powermesh_energy.acknowledge` bestätigt eine Meldung (Befund-ID aus
den Attributen des Sensors **Offene Auffälligkeiten**) oder ohne ID alle offenen
Meldungen. Der Binärsensor **Auffälligkeit** ist eingeschaltet, solange eine
Meldung unbestätigt ist, und eignet sich als Auslöser eigener Automationen.

### Lokale Energieübersicht

1. **Lokal ohne Konto nutzen** wählen.
2. Mindestens eine Quelle auswählen: Solarleistung, Netzbezug oder Einspeisung
   in W/kW, optional Akkustand in Prozent. Die Auswahl ist nach Einheiten
   gefiltert. Netzbezug und Einspeisung brauchen getrennte einseitige Quellen;
   ein vorzeichenbehafteter gemeinsamer Netzsensor wird nicht automatisch geteilt.
3. Pro Bereich einen oder mehrere Sensoren wählen und speichern. Solarleistung,
   Netzbezug, Einspeisung, Akkustand und Leistungsverbraucher lassen sich unter
   **Konfigurieren** ändern oder entfernen.

![Quellen der lokalen Energieübersicht konfigurieren](docs/screenshots/einrichtung-energie.png)

### Dashboard-Karten

Beide Karten liegen in derselben Datei, die die Integration lokal in HA
bereitstellt und automatisch im Frontend lädt. Nach der Einrichtung das
Dashboard neu laden und **Bearbeiten → Karte hinzufügen** wählen; ein manueller
Eintrag unter **Einstellungen → Dashboards → Ressourcen** ist nicht nötig.
Wurde die Ressource `/powermesh-energy/powermesh-energy-card.js` früher von
Hand hinzugefügt, kann sie dort entfernt werden.

Energie- und Auffälligkeitsdiagramme verwenden dieselbe lokal eingebettete
[uPlot-Bibliothek](https://github.com/leeoniya/uPlot) (1.6.32, MIT): responsive
Canvas-Kurven mit zuschaltbaren Flächen, Fadenkreuz und schwebender Wertanzeige.
Die Flächenfüllung behält bis zum unteren Achsenrand eine Mindestdeckkraft,
damit niedrige Werte neben hohen Spitzen nicht praktisch unsichtbar werden.
Die gemeinsame Werkzeugleiste bietet Zoom und Rückkehr zum gesamten Zeitraum;
ein Zeitabschnitt lässt sich auch direkt im Diagramm markieren. Die Wertetabelle
zeigt den letzten Messwert sowie Minimum und Maximum der Messpunkte im sichtbaren
Zeitraum. Auf schmalen Karten entfallen die beiden zusätzlichen Tabellenspalten.
Einzelne Kurven lassen sich über die Legende ein- und ausblenden. Zoom, Flächenmodus
und Reihenwahl bleiben bei normalen HA-Zustandsupdates erhalten. Die Darstellung
folgt dem hellen oder dunklen HA-Theme. Unterschiedliche Aktualisierungszeitpunkte
der Sensoren erzeugen keine künstlichen Lücken; ausdrücklich nicht verfügbare
Werte unterbrechen die Kurve weiterhin. Es werden keine externen Ressourcen geladen.
Der letzte vorhandene Messpunkt im sichtbaren Zeitraum wird als Punkt markiert;
endet die Reihe dort mit einem nicht verfügbaren Wert, entfällt die Markierung.
Der aktuelle gelernte Normalbereich erscheint als transparentes Band mit
gestrichelten Grenzen. Das Band zeigt die heutigen Grenzen als Referenz, keinen
historischen Verlauf früherer Normalbereiche. Band, Grenzlinien und Messpunkte
werden mit den eingebauten uPlot-Funktionen gerendert.

**Powermesh Auffälligkeiten** zeigt offene Meldungen mit
**Bestätigen**-Schaltfläche, je Sensor Status, aktuellen Wert, Normalbereich als
Balken und Lernfortschritt sowie zuletzt beendete Meldungen:

![Karte Powermesh Auffälligkeiten mit synthetischem Temperaturverlauf und Normalbereich](docs/screenshots/auffaelligkeiten-karte.png)

```yaml
type: custom:powermesh-anomaly-card
entity: sensor.powermesh_auffalligkeiten_offene_auffalligkeiten
```

Optional im Karteneditor zuschaltbar (standardmäßig aus):

| Option | Wirkung |
|---|---|
| `show_header` (Standard: `true`) | Kopfbereich mit Titel und Badge anzeigen; bei `false` wird der Header ausgeblendet und der Inhalt rückt bündig nach oben. |
| `show_learning_bar` | Lernfortschritt als Balken |
| `show_history`, `history_hours` (1–48, Standard 6) | Verlaufsdiagramm je Sensor mit demselben Raster, Kurvenstil und derselben W/kW-Skalierung wie in der Energieübersicht. Andere Messgrößen behalten ihre Sensoreinheit. Der Normalbereich wird eingezeichnet, sofern vorhanden. Liest nur die vorhandene HA-Historie. |
| `smoothing_minutes` (0–60, Standard 0) | Zeitgewichtete Glättung nur für die Diagrammanzeige; `0` zeigt die Rohkurve. Sensorwerte, Recorder und Anomalieerkennung bleiben unverändert. |
| `show_timeline`, `timeline_days` (1–30, Standard 7) | Zeitleiste offener und beendeter Auffälligkeiten, getrennt nach Verhalten und Datenqualität |

**Powermesh Energie** zeigt die Quellen der lokalen Energieübersicht. Die
Leistungs-Kacheln sind einheitlich ausgerichtet. Fehlende Quellen, ungeeignete
Einheiten, negative einseitige Leistung und ungültiger Akkustand werden bei
konfigurierten Quellen ausdrücklich angezeigt; nicht zugeordnete Quellen werden
ausgeblendet. Mehrere Sensoren je Bereich erscheinen einzeln mit ihrem Namen.
Nach standardmäßig 15 Minuten ohne Aktualisierung wird
der letzte Wert als **Veraltet** markiert (im Karteneditor änderbar).

![Karte Powermesh Energie mit synthetischer Solarsumme und Leistungsverlauf zweier Quellen](docs/screenshots/energie-karte.png)

Optional im Karteneditor zuschaltbar (standardmäßig aus):

| Option | Wirkung |
|---|---|
| `show_header` (Standard: `true`) | Kopfbereich mit Titel und Badge anzeigen; bei `false` wird der Header ausgeblendet und die Kacheln rücken bündig nach oben. |
| `sum_by_area` | Leistungsquellen eines Bereichs als Summe anzeigen; bei unvollständigen Quellen wird keine Teilsumme ausgegeben. |
| `average_battery_soc` | Mehrere Akkustände als Mittelwert anzeigen; bei unvollständigen Quellen wird kein Teilmittelwert ausgegeben. |
| `grid_power_entity` | Optionaler kombinierter Netzsensor mit Vorzeichenwechsel. Er ersetzt getrennte Netzbezugs-/Einspeisesensoren. `grid_negative_is_export` legt fest, ob negative Werte Einspeisung bedeuten (Standard: ja). |
| `battery_power_entity` | Optionaler kombinierter Batterieleistungssensor. `battery_negative_is_discharge` legt fest, ob negative Werte Entladen bedeuten (Standard: ja). |
| `show_history` | Leistungsverlauf für ausgewählte Leistungsquellen mit Raster, Zeit- und Wertachse und Legende. Liest die vorhandene HA-Historie; der Akkustand wird nicht mit Leistung vermischt. |
| `history_hours` (1–48, Standard 6) | Zeitraum des Diagramms |
| `smoothing_minutes` (0–60, Standard 0) | Zeitgewichtete Glättung nur für die Diagrammanzeige; `0` zeigt die Rohkurve. Sensorwerte, Recorder und Anomalieerkennung bleiben unverändert. |
| `history_colors` | Kurven und Legende verwenden je Messreihe dieselbe Farbe. Unter **Kurvenfarben** lässt sich jede Standardfarbe ändern und wiederherstellen. In YAML z. B. `history_colors: { 'solar_power:sensor.solar_dach': '#D28522' }`. |

Keine Verbrauchsbilanz, Tagesaggregation, Sparprognose oder Steuerung.

```yaml
type: custom:powermesh-energy-card
entity: sensor.powermesh_energie_energieubersicht
show_history: true
history_hours: 6
smoothing_minutes: 5
```


**Powermesh Zähler** (`custom:powermesh-meter-card`) visualisiert Zählerstände
(z. B. Netzbezug, Netzeinspeisung, Solarerzeugung, Wärmepumpe oder Wallbox) in
sechs frei wählbaren Stilen und ist im Dashboard-Designer interaktiv konfigurierbar:

- **Retro Ferraris (Mechanisches Rollenzählwerk & Drehscheibe):** Klassisches
  schwarzes Bakelit-Gehäuse mit silberfarbenem Aluminium-Typenschild hinter
  Glas, schwarzen Ziffernwalzen mit roter Nachkomma-Umrandung und flüssigem
  mechanischem Zahlenübergang (Mechanical Carry-Over) sowie dreidimensional
  gerändelter Aluminium-Läuferscheibe mit roter Eichmarke und Drehrichtungspfeil.
  Die Drehgeschwindigkeit koppelt an die Momentanleistung (`disk_power_entity`);
  wird keine eigene Leistungsentität angegeben, schätzt die Karte die aktuelle
  Leistung automatisch anhand der Zählerstandsänderungen (inkl. Initialisierung
  aus der lokalen HA-Historie). Physikalische Trägheit lässt den Rotor wie ein
  echtes mechanisches Bauteil sanft beschleunigen und auslaufen; bei
  Überschuss/Einspeisung läuft die Scheibe rückwärts. Der Zahlenwechsel der
  Walzen lässt sich optional per `animate_digits: true / false` steuern; die
  Scheibe selbst lässt sich optional per `animate_disc: true / false` steuern
  (Standard: true). Bei `false` steht die Drehscheibe still – z. B. für
  ressourcenschonende Tablets.
- **EBZ Digitalzähler (mMe / DD3):** Authentischer digitaler Haushaltszähler
  (moderne Messeinrichtung) im typischen Industrie-Kunststoffgehäuse mit
  grün-grauem LCD-Display, OBIS-Kennziffern (`1.8.0` Bezug / `2.8.0` Einspeisung),
  Phasenanzeigen (`L1 L2 L3`), Momentanleistung (`+A` / `-A`) und metallischer D0-Magnetring-Schnittstelle.
- **EMH Smart Meter (mMe4.0 / eHZ):** Moderner deutscher Steckzähler / Smart Meter
  mit blauem EMH-Akzentstreifen, rot pulsierender 10.000 Imp./kWh Prüf-LED,
  optischer Taschenlampen-PIN-Schnittstelle 🔦, Tarif-Kennzeichnung (`T1`),
  OBIS-Zählerstandsanzeige, Phasen und Freischaltsymbol 🔓.
- **Modern Clean:** Minimalistische, kontrastreiche Typografie mit
  Zählerstand, Einheit und Momentanleistungs-Badge.
- **Nixie Tubes:** Warm glimmende orange Neon-Nixie-Röhren im Glaszylinder mit
  Kathodenglimmen und Dezimalpunkt-Röhre.
- **80s Retro VFD:** Vakuum-Fluoreszenz-Display im HiFi-Stil der 80er-Jahre mit
  türkis leuchtenden 7-Segment-Ziffern und feinem Gitternetz.

![Karte Powermesh Zähler im Retro-Ferraris-Design](docs/screenshots/zaehler-karte-ferraris.png)

```yaml
type: custom:powermesh-meter-card
entity: sensor.stromzaehler_bezug
name: Netzbezug
style: ferraris
disk_power_entity: sensor.aktuelle_leistung # optional: Momentanleistung (sonst aus Zähleränderung geschätzt)
decimals: 1
animate_digits: true # optional: Mechanischen Zahlenwechsel animieren (Standard: true)
animate_disc: true # optional: Drehscheibe drehen lassen (Standard: true; false = stillstehende Scheibe, schont Tablets)
show_header: true # optional: false blendet den Kopfbereich aus (Zähler rückt platzsparend nach oben)
```

Digitale Standardzähler (EBZ & EMH) wie im Zählerschrank:

| EBZ Digitalzähler (mMe / DD3) | EMH Smart Meter (mMe4.0 / eHZ) |
|:---:|:---:|
| ![EBZ Digitalzähler](docs/screenshots/zaehler-karte-ebz.png) | ![EMH Smart Meter](docs/screenshots/zaehler-karte-emh.png) |

Die Stile `modern`, `nixie` und `vfd` stehen ebenfalls zur Auswahl:

| Modern Clean | Nixie Tubes | 80s Retro VFD |
|:---:|:---:|:---:|
| ![Modern Clean](docs/screenshots/zaehler-karte-modern.png) | ![Nixie Tubes](docs/screenshots/zaehler-karte-nixie.png) | ![80s Retro VFD](docs/screenshots/zaehler-karte-vfd.png) |

Für mehrere Zähler auf einer gemeinsamen Karte (z. B. Netzbezug und Solaranlage):

![Karte Powermesh Zähler mit zwei Zählern](docs/screenshots/zaehler-karte-dual.png)

```yaml
type: custom:powermesh-meter-card
entities:
  - entity: sensor.stromzaehler_bezug
    name: Netzbezug
    style: ferraris
    disk_power_entity: sensor.aktuelle_leistung
  - entity: sensor.pv_erzeugung_total
    name: Solaranlage (PV-Ertrag)
    style: ferraris
    disk_power_entity: sensor.pv_leistung
```

Jeweils den tatsächlichen Entitätsnamen aus HA verwenden. Anklicken eines
Sensors öffnet die HA-Sensoransicht. Native Handy-Widgets sind nicht enthalten.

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
English and German. Install via Settings →
Marketplace (Home Assistant 2026.11+) or HACS (2026.10 and older) by adding
this repository as an integration. Code: MIT.
