# 🎄 Calendrier de l'Avent des jeux

Un calendrier de l'Avent en page web statique : derrière chacune des 24 cases se cache un jeu.

- Une case se débloque le jour de décembre correspondant (selon la date de l'appareil).
- L'ouvrir lance une animation festive (porte qui pivote, confettis, étoiles, cadeaux).
- Une fois ouverte, la case reste ouverte (mémorisée dans le navigateur) et le jeu reste accessible.
- Une case verrouillée tremble et affiche « Patience ! ».

## Ajouter un jeu

Tout se règle dans [`games.js`](games.js) :

```js
5: { title: "Mon super jeu", url: "games/jour-05/", emoji: "🍪" },
```

`url` peut être :
- un dossier de ce dépôt (ex. `games/jour-05/` contenant un `index.html`) ;
- un jeu publié ailleurs sur GitHub Pages (ex. `https://pseudo.github.io/mon-jeu/`).

Changer `ADVENT_YEAR` dans `games.js` pour une autre année.
Un exemple de jeu est fourni : [`games/jour-01/`](games/jour-01/).

## Publier sur GitHub Pages

Settings → Pages → *Deploy from a branch* → choisir la branche et le dossier `/ (root)`.

## Tester

```sh
python3 -m http.server
```

Paramètres d'URL utiles :
- `?date=2026-12-24` : simule une date (pour tester le déblocage) ;
- `?reset` : referme toutes les cases.
