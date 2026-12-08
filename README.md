# gkgames-indie.github.io

The website of gkGames.indie, served by GitHub Pages at https://gkgames-indie.github.io.
Plain HTML and CSS (and one small script), no build step (`.nojekyll` makes GitHub serve the files as they are).

```
index.html                 home page: one tile per game
app-ads.txt                AdMob's app-ads.txt, one for every app (must stay at the root)
css/site.css               the one stylesheet
js/email.js                writes the contact links in the browser (keeps the address out of the HTML for spam bots)
fonts/                     Press Start 2P (SIL Open Font License), Latin and Greek
partyhub/index.html        Party Hub's page
partyhub/privacy.html      Party Hub's privacy policy, Greek and English (the URL in Play Console and in the app)
partyhub/screen-*.jpg      screenshots of the app
lexomania/cover.svg        placeholder picture until Lexomania is ready
```

To add a game: a folder with its `index.html`, `privacy.html` and a picture, and a tile in `index.html`.

To try it locally: `python3 -m http.server` in this folder, then http://localhost:8000.

Still to fill in (search for `TODO`): the AdMob publisher id in `app-ads.txt`,
the Google Play link, and the children line of the privacy policy (it must match the target audience in Play Console).
