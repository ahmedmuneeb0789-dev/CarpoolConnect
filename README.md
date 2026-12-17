# CarpoolConnect

Campus ride-sharing board for CS181L (BSSE-F26). All ride data is fictional.

## Team and modules

| Module | Folder | Member |
| ------ | ------ | ------ |
| 1 - Data and Records (Excel register, pivot tables, CSV) | `data/` | Syed Muneeb Hassan Bukhari (2610382) |
| 2 - Home and Search Rides | `index.html`, `module2-search/` | Syed Munib Ahmad Shah (2610074) |
| 3 - Offer a Ride and Contact | `module3-offer/` | Syed Muneeb Hassan Bukhari (2610382) |
| 4 - Statistics and Fare Tools | `module4-stats/` | Syed Munib Ahmad Shah (2610074) |

Shared by all modules: `css/style.css`, `js/script.js` and the navigation bar.

## Live site

GitHub Pages: _add your link here after enabling Pages_

## Run it locally

The site loads `data/rides.csv`, so it must be served over HTTP (opening the file directly will not work).

- Python: open a terminal in this folder and run `python -m http.server 5500`, then visit http://localhost:5500
- Or use the VS Code "Live Server" extension.

## Features

- Search rides by area, day and time, with a "no ride found" message and CSV download
- Offer a Ride and Contact forms with HTML5 and JavaScript validation
- Statistics: summary cards and top 6 popular routes
- Fare-split calculator based on distance, cost per km and passengers
