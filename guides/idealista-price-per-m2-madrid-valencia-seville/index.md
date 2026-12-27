---
title: "Price per m² in Madrid, Valencia and Seville, 2026 | Daemon Data"
description: "Median asking price per m² in 250 neighbourhoods, from 30,234 homes on Idealista in Madrid, Valencia and Seville on 22 December 2026. Free CSV."
url: https://datadmon.github.io/guides/idealista-price-per-m2-madrid-valencia-seville/
updated: 2026-12-27
publisher: Daemon Data
---

# Asking prices per m² in Madrid, Valencia and Seville, by neighbourhood (December 2026)

Written 23 December 2026. Every number carries the date it was measured.

A home for sale in Madrid asks **€6,053 per m²** at the median. Valencia asks **€3,461** and Seville **€3,099**. These are the asking prices of all 30,234 homes our runs found on Idealista in the three cities on the evening of 22 December 2026.

[Download the table for 250 neighbourhoods (CSV)](https://datadmon.github.io/data/idealista/asking-prices-by-neighbourhood-2026-12-22.csv)

## The three cities at a glance

|  | Madrid | Valencia | Seville |
|---|---|---|---|
| Homes for sale | 20,148 | 6,066 | 4,020 |
| Median asking price | €520,000 | €335,000 | €288,108 |
| Median per m² | €6,053 | €3,461 | €3,099 |
| Middle half of all homes, per m² | €4,235 to €8,654 | €2,803 to €4,541 | €2,215 to €4,065 |
| Median size | 90 m² | 100 m² | 96 m² |
| Price already cut | 13% | 13% | 11% |
| Offered by the owner | 11% | 6% | 13% |

Where a price was cut, the median cut was 4% in each city.

## Madrid: the 15 dearest neighbourhoods

| Neighbourhood | Per m² | Median price | Median size | Homes | Price cut |
|---|---|---|---|---|---|
| Recoletos | €14,747 | €2,450,000 | 178 m² | 402 | 3% |
| Castellana | €12,032 | €2,295,000 | 188 m² | 448 | 9% |
| Goya | €11,429 | €1,410,000 | 121 m² | 835 | 9% |
| Almagro | €11,200 | €1,898,810 | 170 m² | 357 | 7% |
| Jerónimos | €11,111 | €1,689,000 | 184 m² | 145 | 10% |
| Lista | €10,920 | €1,300,000 | 117 m² | 475 | 8% |
| Chueca-Justicia | €10,067 | €1,210,000 | 120 m² | 390 | 9% |
| Ibiza | €10,000 | €1,090,000 | 114 m² | 337 | 12% |
| El Viso | €9,831 | €1,900,000 | 206 m² | 213 | 11% |
| Trafalgar | €9,746 | €1,075,000 | 111 m² | 303 | 8% |
| Huertas-Cortes | €9,184 | €1,019,000 | 122 m² | 270 | 9% |
| Bernabéu-Hispanoamérica | €8,750 | €949,000 | 111 m² | 195 | 12% |
| Nuevos Ministerios-Ríos Rosas | €8,731 | €1,100,426 | 118 m² | 234 | 14% |
| Niño Jesús | €8,572 | €1,095,000 | 125 m² | 68 | 21% |
| Nueva España | €8,539 | €1,320,000 | 168 m² | 169 | 10% |

## Madrid: the 15 cheapest

| Neighbourhood | Per m² | Median price | Median size | Homes | Price cut |
|---|---|---|---|---|---|
| Portazgo | €3,571 | €265,000 | 70 m² | 93 | 18% |
| Los Cármenes | €3,565 | €299,000 | 83 m² | 59 | 19% |
| Palomeras Bajas | €3,562 | €240,000 | 70 m² | 149 | 22% |
| Puerta Bonita | €3,560 | €250,000 | 70 m² | 205 | 18% |
| Los Rosales | €3,557 | €244,250 | 68 m² | 186 | 18% |
| San Diego | €3,556 | €220,000 | 63 m² | 327 | 17% |
| Palomeras sureste | €3,545 | €252,500 | 70 m² | 148 | 16% |
| Abrantes | €3,534 | €269,900 | 77 m² | 131 | 11% |
| Hellín | €3,431 | €284,500 | 81 m² | 46 | 17% |
| San Fermín | €3,417 | €240,000 | 70 m² | 55 | 22% |
| Villaverde Alto | €3,270 | €238,500 | 71 m² | 272 | 12% |
| Los Ángeles | €3,235 | €250,000 | 84 m² | 101 | 14% |
| Entrevías | €3,090 | €243,000 | 74 m² | 137 | 14% |
| Orcasitas | €2,955 | €322,500 | 105 m² | 74 | 8% |
| San Cristóbal | €2,941 | €187,000 | 63 m² | 91 | 10% |

Recoletos asks five times as much per m² as San Cristóbal. In Vinateros 37% of the 46 homes had their price cut, the highest share among the city's neighbourhoods with at least 30 homes.

## How the numbers were made

- We read every home for sale that Idealista showed for each city: flats, houses, penthouses, duplexes and studios. New developments that are sold as a project are a separate section of the site and not included.
- Price per m² is the asking price divided by the size in the listing. Homes below 15 m² or above 1,000 m² were left out of that figure (38 of 30,234).
- A neighbourhood is in the table when at least 30 homes were for sale there. The names are Idealista's own.
- Several agencies can offer the same home. Such a home counts once for each listing.
- **Asking is not paid.** Buyers negotiate, so the price in the deed can differ. The notaries and the land registry publish statistics of signed prices.

One reading says nothing about a trend. A median also moves when the mix of homes does.

## The same table for another city

[Idealista Scraper](https://apify.com/data_daemon/idealista-scraper) returns the listings as JSON, CSV or Excel for any city or province in Spain, Italy and Portugal. The site shows at most 1,800 results per search; the Actor splits larger searches, and all of Madrid came back in 264 seconds. 1,000 listings cost $0.50.

This script reads every home for sale in Cádiz and prints the median per neighbourhood. On 22 December 2026 it saved 895 homes, with Playa Victoria - Paseo Marítimo on top at €4,563 per m².

```python
import os, statistics, collections, requests

api = requests.Session()
api.headers["Authorization"] = "Bearer " + os.environ["APIFY_TOKEN"]
run = api.post(
    "https://api.apify.com/v2/acts/data_daemon~idealista-scraper/runs",
    params={"waitForFinish": 300, "maxTotalChargeUsd": 2},
    json={"country": "es", "transaction": "sale", "locations": ["Cádiz"], "maxResults": 0},
).json()["data"]
print(run["status"], run["statusMessage"])
homes = api.get(f"https://api.apify.com/v2/datasets/{run['defaultDatasetId']}/items",
                params={"clean": 1}).json()

by_area = collections.defaultdict(list)
for home in homes:
    if home["price"] and home["areaSqm"]:
        by_area[home["neighborhood"]].append(home["price"] / home["areaSqm"])
for area, prices in sorted(by_area.items(), key=lambda x: -statistics.median(x[1])):
    if len(prices) >= 30:
        print(area, len(prices), round(statistics.median(prices)))
```

A city the size of Seville costs about $2.01, Madrid about $10.074. For a weekly series, save the run as a task and add a schedule. With the only-new mode a run returns, and charges, only the listings that earlier runs have not delivered.

## All neighbourhoods of Madrid

| Neighbourhood | Per m² | Median price | Median size | Homes | Price cut |
|---|---|---|---|---|---|
| Recoletos | €14,747 | €2,450,000 | 178 m² | 402 | 3% |
| Castellana | €12,032 | €2,295,000 | 188 m² | 448 | 9% |
| Goya | €11,429 | €1,410,000 | 121 m² | 835 | 9% |
| Almagro | €11,200 | €1,898,810 | 170 m² | 357 | 7% |
| Jerónimos | €11,111 | €1,689,000 | 184 m² | 145 | 10% |
| Lista | €10,920 | €1,300,000 | 117 m² | 475 | 8% |
| Chueca-Justicia | €10,067 | €1,210,000 | 120 m² | 390 | 9% |
| Ibiza | €10,000 | €1,090,000 | 114 m² | 337 | 12% |
| El Viso | €9,831 | €1,900,000 | 206 m² | 213 | 11% |
| Trafalgar | €9,746 | €1,075,000 | 111 m² | 303 | 8% |
| Huertas-Cortes | €9,184 | €1,019,000 | 122 m² | 270 | 9% |
| Bernabéu-Hispanoamérica | €8,750 | €949,000 | 111 m² | 195 | 12% |
| Nuevos Ministerios-Ríos Rosas | €8,731 | €1,100,426 | 118 m² | 234 | 14% |
| Niño Jesús | €8,572 | €1,095,000 | 125 m² | 68 | 21% |
| Nueva España | €8,539 | €1,320,000 | 168 m² | 169 | 10% |
| Sol | €8,222 | €820,000 | 109 m² | 207 | 9% |
| Argüelles | €8,150 | €1,150,000 | 145 m² | 271 | 11% |
| Arapiles | €8,099 | €839,000 | 99 m² | 202 | 13% |
| Malasaña-Universidad | €8,061 | €650,000 | 87 m² | 577 | 13% |
| Gaztambide | €8,045 | €870,000 | 112 m² | 207 | 13% |
| Vallehermoso | €7,746 | €995,000 | 137 m² | 101 | 6% |
| Fuente del Berro | €7,704 | €720,000 | 93 m² | 200 | 14% |
| Guindalera | €7,474 | €725,000 | 100 m² | 292 | 14% |
| Palacio | €7,374 | €667,500 | 94 m² | 338 | 12% |
| Cuzco-Castillejos | €7,323 | €775,000 | 105 m² | 182 | 13% |
| Prosperidad | €7,305 | €665,000 | 90 m² | 207 | 17% |
| Cuatro Caminos | €7,276 | €664,500 | 94 m² | 238 | 16% |
| Castilla | €7,198 | €877,500 | 133 m² | 98 | 12% |
| Ciudad Jardín | €7,133 | €679,000 | 92 m² | 115 | 20% |
| Pacífico | €6,828 | €630,000 | 91 m² | 172 | 14% |
| Colina | €6,810 | €890,000 | 119 m² | 59 | 5% |
| Legazpi | €6,781 | €695,000 | 98 m² | 85 | 13% |
| Imperial | €6,688 | €550,000 | 84 m² | 127 | 17% |
| Conde Orgaz-Piovera | €6,663 | €1,462,500 | 212 m² | 98 | 13% |
| Estrella | €6,639 | €787,500 | 126 m² | 92 | 12% |
| Montecarmelo | €6,542 | €750,000 | 127 m² | 47 | 6% |
| Valdebebas - Valdefuentes | €6,519 | €975,000 | 144 m² | 70 | 9% |
| Mirasierra | €6,479 | €1,050,000 | 164 m² | 52 | 8% |
| San Juan Bautista | €6,474 | €668,500 | 106 m² | 78 | 12% |
| Costillares | €6,423 | €949,000 | 153 m² | 93 | 11% |
| Palos de la Frontera | €6,363 | €520,000 | 80 m² | 170 | 19% |
| Delicias | €6,329 | €530,000 | 82 m² | 156 | 15% |
| Acacias | €6,318 | €517,500 | 82 m² | 122 | 22% |
| Lavapiés-Embajadores | €6,250 | €395,000 | 62 m² | 594 | 16% |
| Ciudad Universitaria | €6,212 | €1,240,000 | 200 m² | 84 | 12% |
| Casa de Campo | €6,113 | €529,000 | 89 m² | 53 | 8% |
| San Pascual | €6,068 | €570,000 | 100 m² | 102 | 11% |
| Valdemarín | €6,012 | €1,385,000 | 196 m² | 85 | 4% |
| Las Tablas | €6,000 | €690,000 | 124 m² | 101 | 12% |
| Adelfas | €5,924 | €530,000 | 85 m² | 79 | 30% |
| Virgen del Cortijo - Manoteras | €5,881 | €550,000 | 108 m² | 56 | 12% |
| Salvador | €5,725 | €752,500 | 119 m² | 52 | 14% |
| Aravaca | €5,686 | €1,350,000 | 240 m² | 147 | 18% |
| Concepción | €5,670 | €459,900 | 86 m² | 121 | 14% |
| Bellas Vistas | €5,625 | €354,900 | 67 m² | 165 | 15% |
| Sanchinarro | €5,625 | €695,000 | 126 m² | 111 | 14% |
| Chopera | €5,584 | €439,000 | 79 m² | 83 | 18% |
| La Paz | €5,561 | €709,500 | 129 m² | 77 | 16% |
| Pilar | €5,547 | €369,950 | 66 m² | 140 | 21% |
| Alameda de Osuna | €5,540 | €607,500 | 110 m² | 56 | 5% |
| Palomas | €5,500 | €1,160,000 | 222 m² | 51 | 6% |
| Valdeacederas | €5,455 | €420,000 | 74 m² | 223 | 9% |
| Peñagrande | €5,452 | €696,432 | 109 m² | 172 | 13% |
| Ventilla-Almenara | €5,389 | €445,000 | 80 m² | 103 | 25% |
| Canillas | €5,361 | €482,500 | 88 m² | 112 | 15% |
| Valdezarza | €5,326 | €405,000 | 77 m² | 106 | 21% |
| Fuentelarreina | €5,291 | €1,392,500 | 261 m² | 32 | 9% |
| Berruguete | €5,267 | €357,950 | 66 m² | 162 | 18% |
| Quintana | €5,167 | €361,500 | 69 m² | 136 | 22% |
| Rosas | €5,077 | €499,000 | 112 m² | 45 | 18% |
| Comillas | €5,035 | €359,445 | 73 m² | 88 | 27% |
| Ventas | €4,944 | €345,000 | 69 m² | 195 | 17% |
| Casco Histórico de Barajas | €4,903 | €349,500 | 77 m² | 60 | 15% |
| Pinar del Rey | €4,853 | €380,000 | 78 m² | 160 | 14% |
| Los Berrocales | €4,785 | €464,450 | 98 m² | 158 | 0% |
| Marroquina | €4,725 | €430,000 | 92 m² | 51 | 22% |
| El Cañaveral | €4,653 | €510,000 | 107 m² | 72 | 6% |
| Rejas | €4,622 | €359,750 | 88 m² | 130 | 12% |
| Media Legua | €4,622 | €394,000 | 88 m² | 48 | 21% |
| Apóstol Santiago | €4,615 | €370,000 | 74 m² | 63 | 11% |
| Pueblo Nuevo | €4,529 | €310,000 | 70 m² | 332 | 17% |
| Tres Olivos - Valverde | €4,448 | €350,000 | 83 m² | 114 | 19% |
| Valdebernardo - Valderrivas | €4,418 | €480,000 | 102 m² | 37 | 32% |
| Puerta del Ángel | €4,418 | €299,000 | 73 m² | 171 | 20% |
| El Plantío | €4,392 | €2,315,000 | 387 m² | 56 | 4% |
| Vinateros | €4,375 | €330,000 | 80 m² | 46 | 37% |
| Timón | €4,365 | €570,000 | 100 m² | 31 | 16% |
| Simancas | €4,344 | €315,000 | 79 m² | 189 | 12% |
| Ensanche de Vallecas - La Gavia | €4,292 | €381,750 | 86 m² | 172 | 10% |
| San Isidro | €4,241 | €280,000 | 69 m² | 198 | 19% |
| Los Ahijones | €4,237 | €435,000 | 109 m² | 71 | 0% |
| Pau de Carabanchel | €4,213 | €300,000 | 74 m² | 71 | 7% |
| Canillejas | €4,155 | €312,500 | 76 m² | 110 | 6% |
| Almendrales | €4,136 | €289,000 | 70 m² | 123 | 12% |
| Fontarrón | €4,077 | €314,950 | 77 m² | 62 | 18% |
| Lucero | €4,025 | €279,000 | 74 m² | 131 | 17% |
| Campamento | €3,996 | €427,500 | 97 m² | 60 | 17% |
| Santa Eugenia | €3,966 | €341,000 | 90 m² | 75 | 13% |
| Los Cerros | €3,947 | €358,500 | 95 m² | 134 | 0% |
| Casco Histórico de Vicálvaro | €3,944 | €285,000 | 71 m² | 49 | 18% |
| Opañel | €3,937 | €280,000 | 70 m² | 139 | 14% |
| Moscardó | €3,919 | €295,000 | 71 m² | 119 | 8% |
| Aluche | €3,911 | €290,000 | 75 m² | 189 | 14% |
| Valdecarros | €3,887 | €376,500 | 85 m² | 54 | 0% |
| Arcos | €3,824 | €260,000 | 75 m² | 71 | 18% |
| Vista Alegre | €3,820 | €275,000 | 71 m² | 199 | 15% |
| Numancia | €3,780 | €226,000 | 61 m² | 225 | 17% |
| Zofío | €3,742 | €249,500 | 66 m² | 84 | 16% |
| Butarque | €3,717 | €294,000 | 78 m² | 128 | 10% |
| Casco Histórico de Vallecas | €3,711 | €258,000 | 68 m² | 137 | 10% |
| Ambroz | €3,710 | €250,000 | 64 m² | 63 | 14% |
| Águilas | €3,679 | €270,000 | 74 m² | 131 | 21% |
| Buena Vista | €3,640 | €258,500 | 70 m² | 152 | 17% |
| Pradolongo | €3,631 | €250,000 | 67 m² | 87 | 18% |
| Amposta | €3,605 | €209,000 | 58 m² | 81 | 20% |
| Portazgo | €3,571 | €265,000 | 70 m² | 93 | 18% |
| Los Cármenes | €3,565 | €299,000 | 83 m² | 59 | 19% |
| Palomeras Bajas | €3,562 | €240,000 | 70 m² | 149 | 22% |
| Puerta Bonita | €3,560 | €250,000 | 70 m² | 205 | 18% |
| Los Rosales | €3,557 | €244,250 | 68 m² | 186 | 18% |
| San Diego | €3,556 | €220,000 | 63 m² | 327 | 17% |
| Palomeras sureste | €3,545 | €252,500 | 70 m² | 148 | 16% |
| Abrantes | €3,534 | €269,900 | 77 m² | 131 | 11% |
| Hellín | €3,431 | €284,500 | 81 m² | 46 | 17% |
| San Fermín | €3,417 | €240,000 | 70 m² | 55 | 22% |
| Villaverde Alto | €3,270 | €238,500 | 71 m² | 272 | 12% |
| Los Ángeles | €3,235 | €250,000 | 84 m² | 101 | 14% |
| Entrevías | €3,090 | €243,000 | 74 m² | 137 | 14% |
| Orcasitas | €2,955 | €322,500 | 105 m² | 74 | 8% |
| San Cristóbal | €2,941 | €187,000 | 63 m² | 91 | 10% |

## All neighbourhoods of Valencia

| Neighbourhood | Per m² | Median price | Median size | Homes | Price cut |
|---|---|---|---|---|---|
| El Pla del Remei | €5,843 | €1,100,000 | 184 m² | 106 | 9% |
| Sant Francesc | €5,667 | €822,500 | 152 m² | 176 | 8% |
| Gran Vía | €5,339 | €790,000 | 161 m² | 115 | 5% |
| Penya-Roja | €5,221 | €670,000 | 130 m² | 113 | 8% |
| Russafa | €5,000 | €550,000 | 107 m² | 236 | 15% |
| Sant Pau | €4,850 | €559,000 | 118 m² | 97 | 4% |
| Ciutat de les Arts i de les Ciencies | €4,843 | €590,000 | 117 m² | 62 | 8% |
| El Mercat | €4,832 | €435,000 | 98 m² | 82 | 8% |
| La Xerea | €4,615 | €688,000 | 172 m² | 68 | 4% |
| Exposició | €4,612 | €750,000 | 164 m² | 44 | 2% |
| La Seu | €4,535 | €445,000 | 105 m² | 67 | 12% |
| Mestalla | €4,509 | €488,000 | 108 m² | 66 | 18% |
| El Pilar | €4,353 | €395,000 | 93 m² | 102 | 12% |
| Nou Campanar | €4,280 | €485,000 | 104 m² | 32 | 6% |
| La Roqueta | €4,237 | €500,000 | 116 m² | 79 | 11% |
| El Carme | €4,091 | €399,000 | 100 m² | 95 | 12% |
| La Punta | €3,906 | €430,000 | 98 m² | 38 | 16% |
| Nou Benicalap | €3,894 | €389,900 | 113 m² | 63 | 8% |
| El Botànic | €3,846 | €480,000 | 121 m² | 65 | 23% |
| La Petxina | €3,827 | €490,000 | 105 m² | 85 | 8% |
| Trinitat | €3,776 | €320,000 | 97 m² | 45 | 11% |
| Playa de la Malvarrosa | €3,774 | €280,000 | 77 m² | 144 | 9% |
| El Cabanyal-El Canyamelar | €3,723 | €350,000 | 91 m² | 307 | 15% |
| Arrancapins | €3,675 | €449,950 | 116 m² | 180 | 15% |
| Malilla | €3,670 | €355,000 | 106 m² | 144 | 9% |
| Safranar | €3,627 | €312,500 | 87 m² | 48 | 6% |
| Campanar | €3,564 | €440,000 | 111 m² | 55 | 26% |
| El Grau | €3,440 | €330,000 | 93 m² | 99 | 26% |
| Ciutat Jardí | €3,398 | €365,000 | 109 m² | 79 | 25% |
| Albors | €3,374 | €289,000 | 84 m² | 52 | 10% |
| La Creu del Grau | €3,349 | €277,450 | 81 m² | 102 | 12% |
| Aiora | €3,316 | €271,000 | 86 m² | 154 | 15% |
| L'Illa Perduda | €3,304 | €307,000 | 97 m² | 30 | 20% |
| Sant Antoni | €3,258 | €285,000 | 100 m² | 40 | 2% |
| Mont-Olivet | €3,246 | €303,000 | 90 m² | 123 | 8% |
| Benimaclet | €3,238 | €340,000 | 98 m² | 94 | 27% |
| En Corts | €3,193 | €289,000 | 90 m² | 83 | 12% |
| Fonteta de Sant Lluìs | €3,192 | €290,000 | 97 m² | 40 | 8% |
| Marxalenes | €3,145 | €230,000 | 80 m² | 65 | 15% |
| Morvedre | €3,141 | €331,500 | 96 m² | 58 | 14% |
| L'Amistat | €3,125 | €249,000 | 70 m² | 41 | 37% |
| La Raiosa | €3,063 | €289,000 | 92 m² | 130 | 9% |
| Beteró | €3,041 | €299,000 | 89 m² | 67 | 12% |
| Camí Fondo | €3,030 | €260,000 | 86 m² | 36 | 8% |
| Barrio de Favara | €2,989 | €320,000 | 108 m² | 43 | 9% |
| Patraix | €2,948 | €310,000 | 104 m² | 134 | 20% |
| La Creu Coberta | €2,936 | €292,500 | 96 m² | 34 | 12% |
| Tres Forques | €2,927 | €235,000 | 85 m² | 61 | 10% |
| Nou Moles | €2,906 | €291,000 | 100 m² | 205 | 22% |
| Benicalap | €2,895 | €245,000 | 84 m² | 207 | 21% |
| L'Hort de Senabre | €2,871 | €285,000 | 100 m² | 89 | 12% |
| El Calvari | €2,836 | €236,500 | 75 m² | 52 | 15% |
| Les Tendetes | €2,832 | €280,000 | 83 m² | 35 | 14% |
| Soternes | €2,828 | €260,000 | 99 m² | 52 | 19% |
| Sant Isidre | €2,826 | €299,000 | 101 m² | 39 | 8% |
| La Llum | €2,810 | €301,500 | 96 m² | 32 | 16% |
| Sant Marcellí | €2,762 | €245,000 | 97 m² | 59 | 19% |
| Tormos | €2,736 | €219,370 | 81 m² | 60 | 12% |
| Vara de Quart | €2,681 | €287,500 | 102 m² | 92 | 9% |
| Torrefiel | €2,625 | €220,000 | 91 m² | 171 | 15% |
| Na Rovella | €2,625 | €255,000 | 97 m² | 75 | 8% |
| Ciutat Fallera | €2,557 | €215,000 | 88 m² | 45 | 18% |
| Benimàmet | €2,466 | €204,450 | 83 m² | 108 | 20% |
| Els Orriols | €2,430 | €169,000 | 70 m² | 141 | 11% |
| El Castellar-L'Oliveral | €2,375 | €195,000 | 85 m² | 43 | 5% |
| Natzaret | €2,210 | €199,000 | 85 m² | 54 | 15% |
| La Torre | €1,943 | €212,000 | 94 m² | 50 | 6% |

## All neighbourhoods of Seville

| Neighbourhood | Per m² | Median price | Median size | Homes | Price cut |
|---|---|---|---|---|---|
| Buhaira - Huerta del Rey | €5,179 | €565,000 | 114 m² | 43 | 7% |
| Calle Betis - Pagés del Corro | €4,700 | €349,999 | 74 m² | 61 | 28% |
| Santa Cruz - Alfalfa | €4,605 | €560,000 | 120 m² | 107 | 13% |
| San Bernardo - Avenida de Cádiz | €4,583 | €550,000 | 122 m² | 35 | 0% |
| Puerta Carmona-Puerta Osario-Amador de los Ríos | €4,466 | €360,625 | 81 m² | 78 | 6% |
| Plaza de Cuba - República Argentina | €4,400 | €700,000 | 182 m² | 34 | 3% |
| Arenal - Museo - Tetuán | €4,259 | €525,000 | 129 m² | 143 | 14% |
| Encarnación-Las Setas | €4,206 | €475,000 | 127 m² | 62 | 3% |
| López de Gomara | €4,167 | €367,900 | 83 m² | 57 | 12% |
| Plaza de la Gavidia-San Lorenzo | €4,159 | €425,000 | 100 m² | 51 | 8% |
| Felipe II - Bueno Monreal | €4,131 | €615,000 | 145 m² | 38 | 10% |
| San Vicente | €4,114 | €454,500 | 110 m² | 56 | 9% |
| Feria | €4,091 | €299,000 | 75 m² | 87 | 13% |
| Asunción - Adolfo Suárez | €4,045 | €585,000 | 144 m² | 57 | 4% |
| Parque de los Principes - Calle Niebla | €4,028 | €417,500 | 101 m² | 30 | 3% |
| Nervión | €4,004 | €475,000 | 121 m² | 134 | 11% |
| Alameda | €3,919 | €350,640 | 79 m² | 45 | 16% |
| Ramón de Carranza - Madre Rafols | €3,884 | €550,000 | 135 m² | 57 | 10% |
| Luis Montoto - Santa Justa | €3,808 | €475,000 | 115 m² | 56 | 14% |
| San Julián | €3,778 | €349,500 | 93 m² | 82 | 20% |
| Ronda de Triana-Patrocinio-Turruñuelo | €3,696 | €295,000 | 78 m² | 43 | 0% |
| Cruz del Campo | €3,667 | €469,750 | 120 m² | 48 | 0% |
| Reina Mercedes - Heliópolis | €3,631 | €662,500 | 211 m² | 38 | 8% |
| Arroyo - Santa Justa | €3,531 | €335,000 | 89 m² | 93 | 10% |
| Parlamento - Torneo | €3,475 | €304,825 | 88 m² | 58 | 10% |
| Cruz Roja - Capuchinos | €3,448 | €399,000 | 112 m² | 31 | 6% |
| Bami - Pineda | €3,412 | €412,000 | 120 m² | 71 | 8% |
| Gran Plaza - Marqués de Pickman - Ciudad Jardín | €3,269 | €324,500 | 106 m² | 126 | 11% |
| El Juncal - El Plantinar | €3,182 | €320,000 | 90 m² | 41 | 15% |
| Tiro de Línea | €3,062 | €215,000 | 70 m² | 33 | 6% |
| Los Bermejales | €2,965 | €370,000 | 111 m² | 39 | 26% |
| Jardines de Hércules | €2,963 | €335,000 | 114 m² | 37 | 0% |
| Alcalde L. Uruñuela - Palacio de Congresos | €2,923 | €339,990 | 109 m² | 59 | 17% |
| El Tardón | €2,910 | €202,000 | 72 m² | 45 | 13% |
| Santa Clara | €2,754 | €475,000 | 178 m² | 45 | 11% |
| Avenida de las Ciencias | €2,737 | €297,450 | 112 m² | 78 | 17% |
| Palmas Altas | €2,645 | €378,250 | 136 m² | 64 | 0% |
| Emilio Lemos | €2,559 | €265,000 | 105 m² | 40 | 20% |
| Pio Xii | €2,525 | €210,000 | 70 m² | 33 | 12% |
| Doctor Fedriani | €2,389 | €170,000 | 69 m² | 90 | 13% |
| Cerro del Águila | €2,364 | €179,900 | 78 m² | 121 | 11% |
| Santa Aurelia | €2,250 | €187,000 | 79 m² | 41 | 12% |
| San Jerónimo | €2,246 | €177,450 | 76 m² | 94 | 15% |
| Bellavista | €2,191 | €189,900 | 92 m² | 97 | 14% |
| Pino Montano | €2,190 | €193,000 | 82 m² | 81 | 11% |
| San Pablo | €2,179 | €147,000 | 68 m² | 102 | 15% |
| Villegas - Los Príncipes | €2,158 | €145,000 | 72 m² | 98 | 16% |
| Parque Alcosa | €1,933 | €169,900 | 90 m² | 55 | 6% |
| Los Pajaritos | €1,597 | €83,000 | 53 m² | 71 | 6% |
| Palmete-Padre Pío-Hacienda San Antonio | €1,478 | €195,000 | 124 m² | 137 | 11% |
| Su Eminencia - La Oliva | €1,467 | €121,500 | 80 m² | 98 | 6% |
| La Plata | €1,437 | €128,500 | 88 m² | 64 | 8% |
| Torreblanca | €1,009 | €125,000 | 112 m² | 149 | 5% |

## Questions and answers

### Are these the prices people pay?

No. They are asking prices in public listings. Statistics of the prices in the deeds come from the notaries and the land registry.

### May I use the table?

Yes. Please name Daemon Data as the source and give the date, 22 December 2026.

### Is there an official Idealista API?

Idealista has its own API and decides who gets a key. The Actor needs no key from Idealista, only an Apify account.

### Do you have Barcelona?

Not in this table. The script works for Barcelona too: about 13,000 homes, $6.524.

## Get these rows

- [Idealista listings 1,000 listings cost $0.50](https://datadmon.github.io/actors/idealista-scraper/)
- [Fotocasa listings 1,000 listings cost $1](https://datadmon.github.io/actors/fotocasa-property-scraper/)
