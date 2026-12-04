# G9 Routenplaner

Persönlicher Routenplaner für den XPENG G9 Performance: Routenvergleich, Ladestopps (EnBW bevorzugt, dann Electra), Wetter entlang der Strecke, Höhenprofil und ein persönlicher Verbrauchsfaktor aus eigenen Fahrten bzw. Car-Scanner-Aufzeichnungen.

Läuft komplett im Browser (`index.html`). Fahrten und Einstellungen bleiben lokal im Browser gespeichert.

Seit v1.0: Live-Belegung je Ladepunkt („lädt seit … min“, gestört, frei) und geschätzte Wartezeit über MobiData BW, Ladekosten je Stopp und Route nach eigenen Tarifen, gestörte Ladeparks werden nicht eingeplant, Stopps meiden oder Ausweichlader übernehmen, Ladeparks aus der Karte als Ladestopp übernehmen, Hinweis zum Akku-Vorwärmen, letzte Ziele.

Seit v1.4/1.5: Lader nur bis zu einem einstellbaren Abstand neben der Strecke (Standard 10 km); Raststätten der Gegenrichtung an der Autobahn werden ausgeblendet (Lader in Orten, Gewerbegebieten und Autohöfen bleiben), der Umweg zu Ladern abseits der Strecke wird eingerechnet. Kilometerstand über ABRP (falls das Auto ihn liefert) und Fahrterfassung per „Fahrtbeginn merken“ / „Fahrtende übernehmen“.

Datenquellen: OSRM bzw. TomTom (Routen, Verkehr), Photon (Adresssuche), Open-Meteo (Wetter, Höhe), MobiData BW / OCPDB (Ladeparks und Belegung; u. a. EnBW AG, Eco-Movement, CC BY 4.0), OpenStreetMap/Overpass bzw. TomTom (weitere Ladestationen), Kartenbilder © OpenStreetMap.
