(() => {
  "use strict";

  const YEAR = window.ADVENT_YEAR || new Date().getFullYear();
  const GAMES = window.ADVENT_GAMES || {};
  const STORAGE_KEY = `avent-${YEAR}-ouvertes`;
  const params = new URLSearchParams(location.search);

  // ---------- Date du jour (avec ?date=AAAA-MM-JJ pour tester) ----------
  function getToday() {
    const forced = params.get("date");
    if (forced && /^\d{4}-\d{2}-\d{2}$/.test(forced)) {
      const [y, m, d] = forced.split("-").map(Number);
      return new Date(y, m - 1, d);
    }
    return new Date();
  }
  const today = getToday();

  function isUnlocked(day) {
    const y = today.getFullYear();
    if (y > YEAR) return true;
    if (y < YEAR) return false;
    return today.getMonth() === 11 && today.getDate() >= day;
  }

  // ---------- Mémoire des cases ouvertes ----------
  if (params.has("reset")) localStorage.removeItem(STORAGE_KEY);

  function loadOpened() {
    try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []); }
    catch { return new Set(); }
  }
  const opened = loadOpened();
  function saveOpened() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened])); } catch {}
  }

  // ---------- Ordre mélangé mais identique à chaque visite ----------
  function seededShuffle(arr, seed) {
    const a = arr.slice();
    let s = seed;
    const rand = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const order = seededShuffle(Array.from({ length: 24 }, (_, i) => i + 1), YEAR);

  // ---------- Construction du calendrier ----------
  const calendar = document.getElementById("calendar");
  const isToday = (day) =>
    today.getFullYear() === YEAR && today.getMonth() === 11 && today.getDate() === day;

  function buildInside(day) {
    const game = GAMES[day] || {};
    const hasGame = Boolean(game.url);
    const inside = document.createElement(hasGame ? "a" : "div");
    inside.className = "inside" + (hasGame ? "" : " soon");
    if (hasGame) {
      inside.href = game.url;
      inside.setAttribute("aria-label", `Jouer : ${game.title || "jeu du jour " + day}`);
    }
    inside.innerHTML = `
      <span class="emoji">${game.emoji || "🎁"}</span>
      <span class="title"></span>
      <span class="play">${hasGame ? "▶ Jouer" : "Bientôt…"}</span>`;
    inside.querySelector(".title").textContent =
      hasGame ? (game.title || `Jeu n°${day}`) : "Surprise en préparation";
    return inside;
  }

  for (const day of order) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.dataset.day = day;

    const unlocked = isUnlocked(day);
    cell.classList.add(unlocked ? "unlocked" : "locked");
    if (isToday(day)) cell.classList.add("today");

    const door = document.createElement("button");
    door.className = "door";
    door.type = "button";
    door.innerHTML = `<span class="num">${day}</span>`;
    door.setAttribute("aria-label",
      unlocked ? `Ouvrir la case du ${day} décembre` : `Case du ${day} décembre, verrouillée`);

    const inside = buildInside(day);
    inside.tabIndex = -1;

    if (opened.has(day) && unlocked) {
      cell.classList.add("open", "instant");
      inside.tabIndex = 0;
      door.tabIndex = -1;
    }

    door.addEventListener("click", () => onDoorClick(cell, door, inside, day));
    cell.append(inside, door);
    calendar.appendChild(cell);
  }

  // Affichage de la date
  const todayEl = document.getElementById("today");
  if (today.getFullYear() === YEAR && today.getMonth() === 11 && today.getDate() <= 24) {
    todayEl.textContent = `Nous sommes le ${today.getDate()} décembre ${YEAR} : ` +
      `${today.getDate()} case${today.getDate() > 1 ? "s" : ""} à ouvrir !`;
  } else if (isUnlocked(24)) {
    todayEl.textContent = "Joyeuses fêtes ! Toutes les cases sont ouvertes 🎄";
  } else {
    const days = Math.ceil((new Date(YEAR, 11, 1) - today) / 86400000);
    todayEl.textContent = `Ouverture de la première case dans ${days} jour${days > 1 ? "s" : ""}…`;
  }

  // ---------- Ouverture ----------
  function onDoorClick(cell, door, inside, day) {
    if (cell.classList.contains("open")) return;
    if (!isUnlocked(day)) {
      cell.classList.remove("shake");
      void cell.offsetWidth; // relance l'animation
      cell.classList.add("shake");
      toast(`Patience ! Cette case s'ouvrira le ${day} décembre ⏳`);
      return;
    }
    cell.classList.add("open");
    opened.add(day);
    saveOpened();
    door.tabIndex = -1;
    inside.tabIndex = 0;
    setTimeout(() => inside.focus({ preventScroll: true }), 600);

    const r = cell.getBoundingClientRect();
    celebrate(r.left + r.width / 2, r.top + r.height / 2);
    const game = GAMES[day] || {};
    toast(game.url ? `🎉 Case ${day} ouverte : ${game.title || "un nouveau jeu"} !`
                    : `🎉 Case ${day} ouverte ! Le jeu arrive bientôt…`);
  }

  let toastTimer;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  // ---------- Animation festive (confettis, étoiles, flocons) ----------
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fx = document.getElementById("fx");
  const fctx = fx.getContext("2d");
  let particles = [];
  let fxRunning = false;

  function resize(c) {
    const dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr;
    c.height = innerHeight * dpr;
    c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const COLORS = ["#c8102e", "#f4c542", "#1f6f43", "#ffffff", "#3fa9f5", "#ff7ab6"];
  const SHAPES = ["rect", "rect", "circle", "star", "emoji"];
  const EMOJIS = ["🎉", "⭐", "❄️", "🎁", "🎄", "✨"];

  function celebrate(x, y) {
    const count = reduceMotion ? 30 : 160;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        size: shape === "emoji" ? 16 + Math.random() * 12 : 5 + Math.random() * 7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - .5) * .3,
        life: 0,
        maxLife: 90 + Math.random() * 70,
      });
    }
    // un anneau d'étincelles dorées
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI * 2;
      particles.push({
        x, y, vx: Math.cos(angle) * 6, vy: Math.sin(angle) * 6,
        size: 3, color: "#f4c542", shape: "spark", rot: 0, vr: 0,
        life: 0, maxLife: 45, noGravity: true,
      });
    }
    if (!fxRunning) { fxRunning = true; requestAnimationFrame(tickFx); }
  }

  function drawStar(ctx, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r / 2.2 : r;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
  }

  function tickFx() {
    fctx.clearRect(0, 0, innerWidth, innerHeight);
    particles = particles.filter((p) => p.life < p.maxLife);
    for (const p of particles) {
      p.life++;
      if (!p.noGravity) { p.vy += 0.22; p.vx *= 0.985; }
      else { p.vx *= 0.95; p.vy *= 0.95; }
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      fctx.save();
      fctx.globalAlpha = alpha;
      fctx.translate(p.x, p.y);
      fctx.rotate(p.rot);
      fctx.fillStyle = p.color;
      switch (p.shape) {
        case "rect": fctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); break;
        case "circle": fctx.beginPath(); fctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); fctx.fill(); break;
        case "star": drawStar(fctx, p.size); break;
        case "spark":
          fctx.shadowColor = p.color; fctx.shadowBlur = 10;
          fctx.beginPath(); fctx.arc(0, 0, p.size, 0, Math.PI * 2); fctx.fill(); break;
        case "emoji":
          fctx.font = `${p.size}px serif`; fctx.textAlign = "center"; fctx.textBaseline = "middle";
          fctx.fillText(p.emoji, 0, 0); break;
      }
      fctx.restore();
    }
    if (particles.length) requestAnimationFrame(tickFx);
    else { fxRunning = false; fctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  // ---------- Neige en arrière-plan ----------
  const snow = document.getElementById("snow");
  const sctx = snow.getContext("2d");
  let flakes = [];
  function initSnow() {
    const n = reduceMotion ? 0 : Math.round(innerWidth * innerHeight / 9000);
    flakes = Array.from({ length: n }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: .8 + Math.random() * 2.4,
      s: .3 + Math.random() * 1,
      d: Math.random() * Math.PI * 2,
    }));
  }
  function tickSnow() {
    sctx.clearRect(0, 0, innerWidth, innerHeight);
    sctx.fillStyle = "rgba(255,255,255,.8)";
    for (const f of flakes) {
      f.y += f.s;
      f.d += .01;
      f.x += Math.sin(f.d) * .4;
      if (f.y > innerHeight + 5) { f.y = -5; f.x = Math.random() * innerWidth; }
      sctx.beginPath();
      sctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      sctx.fill();
    }
    requestAnimationFrame(tickSnow);
  }

  function onResize() { resize(fx); resize(snow); initSnow(); }
  addEventListener("resize", onResize);
  onResize();
  tickSnow();
})();
