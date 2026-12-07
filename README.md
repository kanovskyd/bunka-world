# bunka.world

Static site – no build step. Open `index.html` in a browser or upload the folder to any web host.

- `index.html` – home (linked as `./`): object carousel, interactive map (Leaflet + OpenStreetMap), filter
- `objects.html?page=<n>` – all objects in a 4×4 grid, 16 per page
- `object.html?id=<id>` – object detail page (one template for all objects)
- `about.html` – about the project (placeholder text for now – edit the <p> paragraphs)
- `contact.html` – social media links
- `js/data.js` – all objects and filter categories; add new places here
- `css/style.css` – all styles

## Placeholder objects
`js/data.js` ends with a block that adds 36 dummy objects ("Objekt 05"–"Objekt 40") so the
carousel, pagination, map and filter can be tested. Delete that block when real objects are in.

## Adding a place
Append an entry to `OBJECTS` in `js/data.js` with `id`, `name`, `address`, `lat`, `lng`, `web`,
`cats` (e.g. `"cold:bunker"`, `"ww2:museum"`, or `"other"`) and `desc.cs` / `desc.en` paragraphs.

## Replacing placeholder images
Put the photo in the `img/` folder and add `img: "img/drnov.jpg",` to the object in `js/data.js`.
Objects without `img` show a coloured placeholder. On the home page images are grey until hovered.

## Viewing it locally / the map
The map background comes from OpenStreetMap, which blocks pages opened straight from disk
(`file://`). To preview on your computer, double-click **start-windows.bat** (Windows) or
**start-mac.command** (Mac; first time: right-click → Open). This starts a small local web server
and opens http://localhost:8000. Both need Python installed (python.org). Close the window to stop it.

On a real web server (e.g. bunka.world) it works with no extra steps.

Optional: paste a free CARTO key (https://carto.com/basemaps/apikey/) into `js/config.js` to use
CARTO's tiles instead. They then also work when the page is opened as a file, and they're
better suited to heavy traffic than OpenStreetMap's volunteer servers.

## After editing files
Pages load CSS/JS with `?v=20261205b` on the end. If you change CSS or JS files and the browser
on a live site still shows the old version, bump that number in the four .html files.
The local preview (start scripts / serve.py) never caches, so a normal refresh is enough there.

## Contact page / social media
The links are in `contact.html` (look for "Social media accounts"). The handles there are
placeholders – change each link and handle to your real accounts, or delete a whole <li> line.

## Favicon
`favicon.ico` (root), `img/icons/favicon.svg`, `apple-touch-icon.png` and the 192/512 icons
used by `site.webmanifest`.
