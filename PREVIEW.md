# Helliniko Paros

Serve dist as the static web root. The production Worker helliniko-paros serves https://hotelhelliniko.gr via a Cloudflare route. The routes /hotel/ and /studios/ share the same origin. Deployments are manual.

Content comes from the production dataset of Sanity project tsm5gfmj. Edit the two properties at https://helliniko-paros.sanity.studio/ and preserve keyName values hotel and studios. The image fields override local images. Keep dist/content.json in sync as an offline fallback for CMS failures.

The original hosting and DNS records remain in place. To revert, remove only the production Worker route for https://hotelhelliniko.gr/*. The separate preview uses helliniko-paros-preview and must retain noindex.

English is the default. Greek pages use the /el/ prefix. Run npm ci and npm run build with Node 22.13+ after updating templates, translations or dist/content.json to regenerate the six pages, structured data and sitemap. Greek copy is maintained in dist/language.js, keyed by English source text. Update the Greek entries when editing English fields in Sanity. The transport information, FAQ and island guide live in templates/home.html and dist/paros.js. The original bilingual guest directory is served at /hotel-guide.pdf.

Each property has its own facilities array in Sanity. Edit the English and Greek titles and lists separately, one amenity per line. The Studio controls the order of the groups. The parking information follows the bilingual guest directory.

The bilingual activity and beach guides are in dist/paros.js. The map uses the locally hosted Leaflet library with standard OpenStreetMap tiles, requested when the section approaches the viewport. The six map markers use beach coordinates. Google Maps handles directions and final access.

Deploy worker.mjs as the main module with dist as assets (default asset-first routing). The handler serves /api/weather. NOAA airport observations older than 90 minutes are excluded. MET Norway provides the hourly Parikia forecast and is credited in the detail view. Refresh requests run every five minutes on visible pages. The time shown uses Europe/Athens. No API credentials or visitor geolocation are required.
