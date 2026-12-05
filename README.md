# G9 Routenplaner

Persönlicher Routenplaner für den XPENG G9 Performance: Routenvergleich, Ladestopps (EnBW bevorzugt, dann Electra), Wetter entlang der Strecke, Höhenprofil und ein persönlicher Verbrauchsfaktor aus eigenen Fahrten bzw. Car-Scanner-Aufzeichnungen.

Läuft komplett im Browser (`index.html`). Fahrten und Einstellungen bleiben lokal im Browser gespeichert.

## Eigene Kopie einrichten

Privates Projekt, ohne Gewähr. Wer den Planer selbst nutzen möchte, bekommt in fünf Minuten eine eigene, völlig unabhängige App – mit eigenen Zugängen, Fahrten und Einstellungen. Es läuft nichts über dieses Repo oder seine Zugänge.

1. **Fork anlegen:** Bei GitHub anmelden, oben rechts auf **Fork** → **Create fork** klicken.
2. **GitHub Pages einschalten:** Im eigenen Fork **Settings → Pages**, bei „Source“ **Deploy from a branch**, Branch **main**, Ordner **/(root)**, **Save**.
3. **Öffnen:** Nach 1–2 Minuten läuft die App unter `https://<dein-name>.github.io/g9-planer/`. Auf dem Handy über „Teilen → Zum Home-Bildschirm“ (iPhone) bzw. „App installieren“ (Android) als App ablegen.
4. **Eigene Zugänge eintragen** (in der App unter **Einstellungen**; sie bleiben nur im Speicher des jeweiligen Geräts, nie im Code oder im Repo):
   - **TomTom** (Live-Verkehr, Navikarte, Abbiegehinweise): kostenloses Konto auf developer.tomtom.com, dort einen API-Schlüssel erzeugen und unter „TomTom: Live-Verkehr“ eintragen. Ohne Schlüssel plant die App mit OSRM, nur ohne Verkehr.
   - **ABRP** (Ladestand, Standort und Kilometerstand vom Auto): in der ABRP-App das eigene Auto verknüpfen, dort unter Live-Daten einen Token erzeugen und unter „ABRP: Ladestand vom Auto“ eintragen. Optional – ohne ABRP gibt man den Ladestand von Hand ein.
5. **Anpassen** (ebenfalls unter Einstellungen bzw. Planen):
   - **Fahrzeug:** Unter Einstellungen → Fahrzeug „🚗 Auto aus Liste wählen“, Hersteller und Modell aussuchen, „Übernehmen“. Akku, Ladeleistung, Ladekurve und Durchschnittsverbrauch kommen aus Open EV Data (über 1.000 E-Autos); Gewicht und Luftwiderstand schätzt die App daraus. Alle Werte lassen sich danach anpassen, der persönliche Faktor aus eigenen Fahrten gleicht den Verbrauch mit der Zeit an. Voreingestellt ist der XPENG G9 Performance (2025, bis 525 kW) – der G9 in der Liste ist das ältere Modell.
   - **Ladetarife** auf die eigenen Preise setzen.
   - **Ladeanbieter** und Mindestleistung in der Planung wählen.

**Updates:** Erscheint im Fork „This branch is … commits behind“, holt **Sync fork → Update branch** die neueste Version. Die App zeigt danach „Neu laden“.

**Übertragen zwischen Geräten:** Einstellungen → App & Datensicherung. Zugänge nur mitsichern, wenn die Datei bei dir bleibt.

Lizenz: MIT (siehe `LICENSE`). Die Säulendaten von MobiData BW stehen unter CC BY 4.0 – der Quellenhinweis unten und in der App bleibt bitte erhalten.

Seit v1.0: Live-Belegung je Ladepunkt („lädt seit … min“, gestört, frei) und geschätzte Wartezeit über MobiData BW, Ladekosten je Stopp und Route nach eigenen Tarifen, gestörte Ladeparks werden nicht eingeplant, Stopps meiden oder Ausweichlader übernehmen, Ladeparks aus der Karte als Ladestopp übernehmen, Hinweis zum Akku-Vorwärmen, letzte Ziele.

Seit v1.4/1.5: Lader nur bis zu einem einstellbaren Abstand neben der Strecke (Standard 10 km); Raststätten der Gegenrichtung an der Autobahn werden ausgeblendet (Lader in Orten, Gewerbegebieten und Autohöfen bleiben), der Umweg zu Ladern abseits der Strecke wird eingerechnet. Kilometerstand über ABRP (falls das Auto ihn liefert) und Fahrterfassung per „Fahrtbeginn merken“ / „Fahrtende übernehmen“.

Seit v1.8: Fahrmodus für den Auto-Bildschirm – läuft per GPS mit, zeigt nächsten Ladestopp mit Entfernung, Ankunftszeit und -ladestand, Live-Belegung, Ladestand vom Auto (ABRP), Ziel und Stau, mit Sprachansagen (Stopp-Entfernung, Vorwärmen, Belegung, Stau, Verbrauch über Plan) und „Ab hier neu planen“. Probefahrt im Zeitraffer zum Ausprobieren.

Seit v2.0: Echte Navigation – mitlaufende Karte (TomTom-Nachtkarte, sonst OpenStreetMap), Abbiegehinweise auf Deutsch mit Ausfahrtnummer und Beschilderung, Sprachansagen, Tempolimit, Neuberechnung bei Abweichung; Route führt über alle Ladestopps. „Simulation“ fährt die Route im Zeitraffer ab.

Seit v2.2: Verkehr während der Fahrt – alle 3 Minuten (bei Stau voraus alle 90 Sekunden) wird die Verkehrslage geprüft. Eine schnellere Route wird nie automatisch übernommen: Ansage plus Fenster „Route wechseln“ / „Bei aktueller Route bleiben“, die Alternative erscheint gestrichelt orange; ohne Auswahl bleibt es nach 90 s bei der bisherigen Route. Staus werden mit Ursache angesagt und angezeigt (Unfall, Baustelle, Sperrung … aus den TomTom-Verkehrsmeldungen, inkl. „zwischen … und …“). Verlängert ein Umweg die Strecke so, dass der Akku bis zum nächsten Ladestopp knapp wird, fragt die Navigation, ob die Ladeplanung neu berechnet werden soll. Neuberechnung bei Abweichung von der Route bleibt automatisch.

Seit v2.3: Karte in der Navigation wahlweise in Fahrtrichtung, nach Norden oder als Gesamtansicht der restlichen Route (Auswahl wird gemerkt). Fahrten werden automatisch über ABRP erfasst, solange der Planer offen ist (Messpunkt alle 90 s in der Navigation, sonst alle 2 min); eine Fahrt endet beim Laden oder nach über 20 min ohne neue Daten und wird ab 10 km und 2 % Ladestand gespeichert (seit v2.8.1, vorher 20 km und 4 %). Das Ø-Tempo zählt nur Zeit in Bewegung.

Seit v2.4: Start und Ziel per ✕ leeren, Favoriten (☆) und die letzten 10 Ziele als Auswahllisten, Abfahrt zeigt immer die aktuelle Zeit (änderbar, „Jetzt“ setzt zurück), Fahrten werden auch ohne Navigation alle 90 s mitgeschrieben, Einstellungen zweispaltig.

Seit v2.5: „Kartenansicht ohne Ziel“ – mitlaufende Karte ohne Route mit Straße, Ort, Tempolimit, Ladestand und Reichweite; Fahrten werden dabei automatisch erfasst. „＋ Ziel“ startet von dort direkt die Navigation.

Seit v2.6: Fahrterkennung per GPS, solange Karte oder Navigation offen ist – Start ab 5 km/h, Ende nach 5 min Stillstand, beim Laden oder beim Beenden; Strecke und Fahrzeit aus GPS, Ladestand vorher/nachher von ABRP. Ohne Karte weiter über den Kilometerstand.

Seit v2.8: Die GPS-Fahrterkennung läuft unabhängig von Karte und Navigation weiter, solange die Seite offen ist – Wechsel zwischen Planen und Karte beginnen keine neue Fahrt.

Seit v2.9: Zoom-Knöpfe ＋/－ auf der Navi- und Kartenansicht; beim Mitfahren wird die gewählte Stufe gemerkt.

Seit v2.10: Zwischenziele lassen sich während der Navigation in „Alle Stopps bis zum Ziel“ entfernen (mit Rückfrage, danach Neuplanung ab Position).
Seit v2.11: Bei mehreren Zielen sind Zwischenziele und Endziel auf Planungs- und Navi-Karte, in der Eingabe sowie in „Alle Stopps bis zum Ziel“ nummeriert (1, 2, … Endziel).
Seit v2.12: Als App aufs Handy installierbar (eigenes Symbol, Vollbild, Start auch ohne Netz) und „Datensicherung“ unter Einstellungen, um Fahrten, Favoriten und Einstellungen zwischen Auto und Handy zu übertragen. Navigation auf dem Handy mit kompakter Kopfzeile.
Seit v2.12.2: Wetter- und Höhendaten werden bei einem Fehler automatisch ein zweites Mal abgefragt, Höhen bleiben gespeichert, und Fehlermeldungen nennen den Grund des Dienstes.
Seit v2.12.4: Ist das Open-Meteo-Tageskontingent erschöpft, fragt die App bis Mitternacht direkt die Ausweichquellen: Höhen von OpenTopoData (max. 1 Abfrage pro Sekunde), Wetter und Temperatur für die Fahrtenaufzeichnung von Bright Sky (DWD).
Seit v2.13: In der Navigation prüft ein Tipp auf die Verkehrs-Kachel sofort die Verkehrslage (mit Antwort, z. B. „spart nur 1 Min.“). Das nächste Zwischenziel steht mit Ankunftszeit (Ladezeiten eingerechnet) in der Seitenleiste. Wird die App beendet oder neu geladen, bietet sie innerhalb von 20 Minuten an, die Navigation fortzusetzen (ohne Antwort geht es nach 10 s weiter). Ein Tipp auf die Karte macht den Punkt zum Ziel oder Zwischenziel – in der Planung und in der Navigation. Die Akkutemperatur vom Auto (ABRP) erscheint in Ampelfarben, wenn das Auto sie meldet.
Seit v2.14: Unter dem Plan stehen EnBW- und Electra-Schnelllader im Umkreis von 20 km um das Ziel mit aktueller Belegung; „＋ Stopp“ macht einen davon zum letzten Halt (laden auf 80 %). In der Navigation zeigt „⚡ Laden“ Schnelllader im Umkreis von 25 km um den Standort (EnBW, Electra, andere) oder 20 km um das Ziel – mit Belegung in Ampelfarben und „＋ Stopp“ bzw. in der freien Fahrt „Hinfahren“. Die Kartenansicht ohne Ziel zeigt die Schnelllader der eingestellten Anbieter mit Belegung auf der Karte und meldet sich bei niedrigem Akku mit dem nächsten freien Lader. Neu in der Planung: Routenart (Schnellste, Kürzeste, Sparsamste) und „Mautstraßen meiden“. Die Umkreissuche nutzt MobiData BW (Live-Daten, deutschlandweit für viele Betreiber).
Seit v2.15: „Mein Verbrauch“ zeigt eine Statistik für heute, gestern, Woche, Monat und Jahr (km, kWh, Ø Verbrauch, Ladekosten). Ladevorgänge werden über ABRP automatisch erfasst – mit Anbieter (am Standort erkannt), kWh, Ø Leistung und Kosten nach deinen Tarifen (neu: Preis für Zuhause/AC); während des Ladens zeigt ein Lademonitor Leistung und Restzeit bis 80 % bzw. 100 %. In den Einstellungen prüft „Dienste prüfen“ alle Datenquellen mit Grund bei Fehlern und zählt die Abfragen je Dienst und Tag. Liegt eine neue Version bereit, erscheint „Neu laden“; nach einem Update listet die App, was neu ist.
Seit v2.16: Fahrzeug wählbar – unter Einstellungen das eigene Auto aus Open EV Data übernehmen (Akku, Ladeleistung, Ladekurve, Verbrauch).
Seit v2.17: Fahrten in „Mein Verbrauch“ antippen öffnet die Details – Karte der Strecke (nach Tempo eingefärbt), Start- und Zielort, Uhrzeit, Dauer, Ø und max. Tempo, Verbrauch, Ladestand, Temperatur, Faktor und Kosten. Die Strecke wird bei GPS-Fahrten aufgezeichnet (für die letzten 60 Fahrten).
Seit v2.18/2.19: OBD-Adapter per Bluetooth (getestet mit Vgate iCar Pro 2S, Chrome im Auto): Einstellungen → „OBD-Adapter (Bluetooth)“ verbindet und testet; danach kommen Ladestand, Leistung und Akkutemperatur live alle 2 s direkt aus dem Batteriesteuergerät (Abfragen aus dem offenen WiCAN-Profil für XPENG) – für Navigation, freie Fahrt, Fahrterfassung und Lademonitor. ABRP bleibt Ersatz. In der Navigation verbindet „🔌 OBD“. Auf dem iPhone gibt es kein Web Bluetooth.

Datenquellen: Open EV Data von Tijs Teulings (Fahrzeugliste, MIT), OSRM bzw. TomTom (Routen, Verkehr), Photon (Adresssuche), Open-Meteo (Wetter, Höhe), MobiData BW / OCPDB (Ladeparks und Belegung; u. a. EnBW AG, Eco-Movement, CC BY 4.0), OpenStreetMap/Overpass bzw. TomTom (weitere Ladestationen), Kartenbilder © OpenStreetMap.
