# Qamat – pages des mosquées

Pages publiques de l'app **Qamat** (iqama des mosquées) :

- `index.html?id=<id>` : page ouverte par le QR code de l'affiche. Montre les iqama du jour publiées par la mosquée et propose d'installer l'app.
- `affiche.html#<id>` : affiche A4 à imprimer avec le QR code de la mosquée.
- `tv/` : écran télé pour la salle de prière (heure, adhan, iqama, compte à rebours, Jumu'a, annonces). Au premier lancement on choisit la mosquée, la télé s'en souvient ; `tv/?id=<id>` ouvre directement une mosquée. Options : `l=fr|en|ar`, `h=12`, `now=2026-12-25T11:58:00-05:00` (démonstration à un autre moment). Touche OK ou clic : réglages. Écrit en ES5 pour les télés anciennes ; `tv/engine.js` suit les mêmes règles de calcul que l'app, à modifier ensemble. `tv/sky.js` : le décor (soleil à sa vraie hauteur, phase de la lune, façade à cinq arches).
- `imsakiya.html#…` : imsakiya du Ramadan en image A4 (partager, enregistrer, imprimer). Les horaires sont dans l'adresse, après le « # », remplis par l'app.

Les données viennent de Supabase en lecture seule (clé « anon » publique, voir `config.js`).
`qrcode.js` : QR Code Generator for JavaScript, © Kazuhiko Arase, licence MIT.
`tv/lib/adhan.js` : adhan-js, licence MIT. `tv/lib/tz-lookup.js` : @photostructure/tz-lookup, CC0. Polices de `tv/fonts/` : Barlow et Reem Kufi, licence OFL.

Publier une nouvelle version de `tv/` : changer le numéro partout dans `tv/index.html` (`data-version` et `?v=`). Les écrans déjà ouverts la prennent seuls en quelques minutes, hors prière.
