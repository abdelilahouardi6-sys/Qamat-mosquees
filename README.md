# Qamat – pages des mosquées

Pages publiques de l'app **Qamat** (iqama des mosquées) :

- `index.html?id=<id>` : page ouverte par le QR code de l'affiche. Montre les iqama du jour publiées par la mosquée et propose d'installer l'app.
- `affiche.html#<id>` : affiche A4 à imprimer avec le QR code de la mosquée.
- `imsakiya.html#…` : imsakiya du Ramadan en image A4 (partager, enregistrer, imprimer). Les horaires sont dans l'adresse, après le « # », remplis par l'app.

Les données viennent de Supabase en lecture seule (clé « anon » publique, voir `config.js`).
`qrcode.js` : QR Code Generator for JavaScript, © Kazuhiko Arase, licence MIT.
