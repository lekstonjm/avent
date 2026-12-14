/*
 * Configuration du calendrier de l'Avent.
 *
 * Pour chaque jour (1 à 24), indique le jeu caché derrière la case :
 *   - title : le nom affiché quand la case est ouverte
 *   - url   : l'adresse du jeu. Deux possibilités :
 *       • un dossier de ce dépôt, ex. "games/jour-12/"
 *       • n'importe quel jeu publié sur GitHub Pages,
 *         ex. "https://mon-pseudo.github.io/mon-jeu/"
 *   - emoji : (optionnel) l'illustration affichée dans la case ouverte
 *
 * Un jour sans url affichera « Surprise en préparation… ».
 */
window.ADVENT_YEAR = 2026;

window.ADVENT_GAMES = {
  1:  { title: "Knot", url: "https://lekstonjm.github.io/knot/", emoji: "🪢" },
  2:  { title: "Carpet Survivor", url: "https://lekstonjm.github.io/carpet-survivor-web/", emoji: "🧶" },
  3:  { title: "Tell Me", url: "https://lekstonjm.github.io/tellme-web/", emoji: "💬" },
  4:  { title: "Sudoku", url: "https://lekstonjm.github.io/sodoku/", emoji: "🔢" },
  5:  { title: "Skate", url: "https://lekstonjm.github.io/skate/", emoji: "🛹" },
  6:  { title: "Fifo", url: "https://lekstonjm.github.io/fifo/", emoji: "📦" },
  7:  { title: "Catlab", url: "https://lekstonjm.github.io/catlab/", emoji: "🐱" },
  8:  { title: "Tour de France", url: "https://lekstonjm.github.io/tour-de-france/", emoji: "🚴" },
  9:  { title: "Les abeilles", url: "https://lekstonjm.github.io/les-abeilles/", emoji: "🐝" },
  10: { title: "Unicorn", url: "https://lekstonjm.github.io/unicorn/", emoji: "🦄" },
  11: { title: "Finger Dance", url: "https://lekstonjm.github.io/finger-dance/", emoji: "💃" },
  12: { title: "Night & Day", url: "https://lekstonjm.github.io/night-day/", emoji: "🌓" },
  13: { title: "Les Éléments d'Euclide", url: "https://lekstonjm.github.io/elements/", emoji: "📐" },
  14: { title: "Galaxy", url: "https://lekstonjm.github.io/galaxy/", emoji: "🌌" },
  15: { title: "Boom Tchack", url: "https://lekstonjm.github.io/boom-tchack/", emoji: "🥁" },
  16: { title: "Chats sauvages", url: "https://lekstonjm.github.io/chats-sauvages/", emoji: "🐈" },
  17: { title: "Cow War", url: "https://lekstonjm.github.io/cow-war/", emoji: "🐄" },
  18: { title: "Visceral", url: "https://lekstonjm.github.io/visceral/", emoji: "🫀" },
  19: { title: "Van Gogh", url: "https://lekstonjm.github.io/vangogh/", emoji: "🎨" },
  20: { title: "Sophisme CCG", url: "https://lekstonjm.github.io/sophisme-ccg/", emoji: "🃏" },
  21: { title: "La Horde", url: "https://lekstonjm.github.io/la-horde/", emoji: "⚔️" },
  22: { title: "Drive", url: "https://lekstonjm.github.io/drive/", emoji: "🚗" },
  23: { title: "", url: "", emoji: "🎠" },
  24: { title: "", url: "", emoji: "✨" },
};
