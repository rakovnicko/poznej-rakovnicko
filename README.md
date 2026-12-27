# Poznej Rakovnicko

Neoficiální prototyp průvodce po Rakovníku a okolí. Na mapě je 41 zajímavých míst s fotkou a popisem v češtině a angličtině, u pěti míst je i zvukový výklad. Plánovač připraví okruh od místa, kde návštěvník právě je, pěšky nebo na kole a ve třech délkách. Když polohu nezná, začne u informačního centra.

Aplikace: https://poznejrakovnicko.danieljakubsky.cz/

## Zdroje a licence

- Fotografie jsou z Wikimedia Commons pod volnými licencemi. Autor a licence jsou uvedeni u každého místa a na obrazovce O aplikaci.
- Popisky vycházejí z materiálů Městského informačního centra Rakovník a z Wikipedie.
- Mapa: © přispěvatelé OpenStreetMap, dlaždice OpenFreeMap. Trasy mezi místy spočítala služba OSRM (FOSSGIS). Cesta od polohy návštěvníka se počítá v prohlížeči nad sítí cest z Overture Maps (data OpenStreetMap, licence ODbL), poloha se nikam neposílá.
- Knihovna MapLibre GL JS je pod licencí BSD-3 (`lib/maplibre/LICENSE.txt`), písmo Literata pod SIL Open Font License 1.1 (`fonts/LICENCE.txt`).

## Spuštění na počítači

Aplikace nemá žádný build krok. Stačí složku obsloužit libovolným statickým serverem, například:

```
python3 -m http.server 8770
```

a otevřít http://localhost:8770.
