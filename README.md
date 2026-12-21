# gkgames-indie.github.io

The website of gkGames, served by GitHub Pages at https://gkgames-indie.github.io.
Plain HTML and CSS (and one small script), no build step (`.nojekyll` makes GitHub serve the files as they are).

```
index.html                 home page: one tile per game
app-ads.txt                AdMob's app-ads.txt, one for every app (must stay at the root)
favicon.svg                the browser tab icon (the "g" with the four buttons)
apple-touch-icon.png       the same on white, 180×180, for iPhone home screens
img/logo.svg               the gkGames logo as made (navy letters, for light backgrounds)
img/logo-on-dark.svg       the same with cream letters, used in the site's dark header
img/gkgames-icon-512.png   the icon on white, 512×512: Play Console developer icon, GitHub org picture
css/site.css               the one stylesheet
js/email.js                writes the contact links in the browser (keeps the address out of the HTML for spam bots)
fonts/                     M PLUS Rounded 1c (SIL Open Font License), Latin and Greek, as in the app
partyhub/index.html        Party Hub's page (only the icon and the name until launch)
partyhub/privacy.html      Party Hub's privacy policy, Greek and English (the URL in Play Console and in the app)
partyhub/credits.html      Party Hub's credits and licenses (third-party material in the app, e.g. Quick, Draw! prompts)
partyhub/cover.webp        the tile picture: the app icon on the dotted background, 1200×900
partyhub/icon.webp         the app icon, 288×288, on Party Hub's page
lexomania/cover.svg        placeholder picture until Lexomania is ready
```

To add a game: a folder with its `index.html`, `privacy.html` and a picture, and a tile in `index.html`.

Until the games are out, the pages show only names (Party Hub also its app icon) and "Coming soon", and every page has
`<meta name="robots" content="noindex">` so search engines leave the site out. At launch: remove the noindex,
and add pictures, a line about the game and the Google Play link.

To try it locally: `python3 -m http.server` in this folder, then http://localhost:8000.

Still to fill in (search for `TODO`): the children line of the privacy policy
(it must match the target audience in Play Console).

`app-ads.txt` holds the AdMob publisher id (pub-6437753424540812). AdMob reads it from the developer website
of each app's Play Store listing, so every game's listing must give https://gkgames-indie.github.io as its website.
