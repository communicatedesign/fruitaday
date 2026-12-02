/* =========================================================
   FRUIT A DAY - DESIGN 3 script ("My drawings")
   (The words here are a copy of the ones in script.js, so if
   you change a description or quiz question, change it in
   every design's script while you're comparing them.)
   This file makes the flavour switcher and the quiz work.
   The words you might want to change are near the top.
   ========================================================= */

// ---------- My drawings ----------
// "tub" is the big drawing, "mini" is the tiny fruit that stands in
// for the letter "a". Orange has no drawing yet. When it does, save it
// in the images folder and add it here like the others.
const drawings = {
  berry: { tub: "images/berry-tub.webp", mini: "images/berry-mini.webp" },
  mango: { tub: "images/mango-tub.webp", mini: "images/mango-mini.webp" },
  apple: { tub: "images/apple-tub.webp", mini: "images/apple-mini.webp" },
};

// ---------- The flavours ----------
// Change the descriptions here to match your project!
const flavours = {
  fruit: {
    name: "Fruit",
    emoji: "🥣",
    boxEmoji: "🍓🍊🥭🍏",
    floaters: ["🍓", "🍏", "🍊", "🥭", "🥣"],
    description:
      "Crunchy cereal packed with real fruit. There are four tasty flavours " +
      "to choose from, so you can have a different fruit every day!",
    tagline: "Which one will you try first?",
  },
  berry: {
    name: "Berry",
    emoji: "🍓",
    boxEmoji: "🍓",
    floaters: ["🍓", "🫐", "🍒"],
    description:
      "Sweet strawberries and juicy berries mixed into crunchy golden flakes. " +
      "It's the bold, bright one!",
    tagline: "Berry nice to meet you!",
  },
  apple: {
    name: "Apple",
    emoji: "🍏",
    boxEmoji: "🍏",
    floaters: ["🍏", "🍎"],
    description:
      "Crisp apple pieces with a hint of cinnamon. It tastes like a cosy " +
      "apple crumble, but for breakfast.",
    tagline: "An apple a day keeps the yawns away!",
  },
  orange: {
    name: "Orange",
    emoji: "🍊",
    boxEmoji: "🍊",
    floaters: ["🍊"],
    description:
      "Zingy orange bits that wake up your taste buds. It's sunshine in a bowl!",
    tagline: "Orange you glad you picked this one?",
  },
  mango: {
    name: "Mango",
    emoji: "🥭",
    boxEmoji: "🥭",
    floaters: ["🥭"],
    description:
      "Tropical mango chunks that taste like a holiday. It's smooth, sweet " +
      "and super sunny.",
    tagline: "Mango-nificent!",
  },
};

// ---------- The quiz questions ----------
// Each answer points to a flavour. Change the words to anything you like!
const quizQuestions = [
  {
    question: "Pick a weekend activity!",
    answers: [
      { text: "🎢 A theme park", flavour: "berry" },
      { text: "🌳 A walk in the woods", flavour: "apple" },
      { text: "⚽ Playing sport", flavour: "orange" },
      { text: "🏖️ A day at the beach", flavour: "mango" },
    ],
  },
  {
    question: "What's your favourite colour?",
    answers: [
      { text: "💚 Green", flavour: "apple" },
      { text: "💛 Yellow", flavour: "mango" },
      { text: "❤️ Red or pink", flavour: "berry" },
      { text: "🧡 Orange", flavour: "orange" },
    ],
  },
  {
    question: "Your friends would say you are…",
    answers: [
      { text: "⚡ Full of energy", flavour: "orange" },
      { text: "😎 Super chilled", flavour: "mango" },
      { text: "🤗 Kind and cosy", flavour: "apple" },
      { text: "🎉 The life of the party", flavour: "berry" },
    ],
  },
  {
    question: "Pick a pet!",
    answers: [
      { text: "🦜 A colourful parrot", flavour: "mango" },
      { text: "🐶 A bouncy puppy", flavour: "orange" },
      { text: "🐰 A fluffy bunny", flavour: "berry" },
      { text: "🐢 A wise old tortoise", flavour: "apple" },
    ],
  },
  {
    question: "What's the best time of day?",
    answers: [
      { text: "🌅 Early morning", flavour: "orange" },
      { text: "☀️ The middle of the day", flavour: "mango" },
      { text: "🌇 Sunset", flavour: "berry" },
      { text: "🍂 A cosy evening", flavour: "apple" },
    ],
  },
];

// What the quiz says about each result
const quizResults = {
  berry: "You're bold, bright and fun to be around, just like a bowl of berries!",
  apple: "You're kind, calm and dependable. Everyone loves having you around!",
  orange: "You're bursting with energy and always ready to go. Zing!",
  mango: "You're laid-back and sunny, and you bring holiday vibes everywhere!",
};

// =========================================================
// You don't need to change anything below here
// (but you can have a look!)
// =========================================================

const body = document.body;
const flavourOrder = ["berry", "orange", "mango", "apple"]; // rainbow order
const miniOrder = ["berry", "mango", "apple"]; // the tiny fruits I've drawn
const calmMode = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const heroMini = document.getElementById("hero-mini");
let miniTimer = null;
let miniNumber = 0;

// ---------- Build the four flavour cards ----------
const cardsBox = document.getElementById("cards");
flavourOrder.forEach((key) => {
  const flavour = flavours[key];
  const drawing = drawings[key];
  const card = document.createElement("button");
  card.className = "card";
  card.dataset.choose = key;

  // My drawing if there is one, or a "coming soon" note if not
  const picture = drawing
    ? '<img src="' + drawing.tub + '" alt="My drawing of the ' + flavour.name + ' a Day tub">'
    : '<span class="coming"><b>' + flavour.emoji + "</b>drawing<br>coming soon</span>";
  // The tiny fruit stands in for the letter "a"
  const middle = drawing ? '<img src="' + drawing.mini + '" alt="a">' : "a";

  card.innerHTML =
    '<span class="card-picture">' + picture + "</span>" +
    '<span class="card-name">' + flavour.name + " " + middle + " Day</span>" +
    '<span class="card-description">' + flavour.description + "</span>" +
    '<span class="card-tagline">' + flavour.tagline + "</span>";
  card.addEventListener("click", () => chooseFlavour(key));
  cardsBox.appendChild(card);
});

document.getElementById("show-all").addEventListener("click", () => chooseFlavour("fruit"));

// ---------- The tiny fruit in the big name ----------
function showMini(key) {
  clearInterval(miniTimer);
  if (key === "fruit") {
    // "Fruit a Day" takes turns showing each tiny fruit
    heroMini.src = drawings[miniOrder[miniNumber]].mini;
    heroMini.hidden = false;
    if (!calmMode) {
      miniTimer = setInterval(() => {
        miniNumber = (miniNumber + 1) % miniOrder.length;
        heroMini.src = drawings[miniOrder[miniNumber]].mini;
      }, 1800);
    }
  } else if (drawings[key]) {
    heroMini.src = drawings[key].mini;
    heroMini.hidden = false;
  } else {
    // no tiny fruit drawn yet, so it's just the letter "a"
    heroMini.hidden = true;
  }
}

// ---------- Flavour switcher ----------
function chooseFlavour(key) {
  const flavour = flavours[key];
  body.dataset.flavour = key;

  document.getElementById("hero-fruit").textContent = flavour.name;
  document.getElementById("logo-words").setAttribute("aria-label", flavour.name + " a Day");
  showMini(key);

  document.querySelectorAll(".card").forEach((card) => {
    const active = card.dataset.choose === key;
    card.classList.toggle("is-active", active);
    card.setAttribute("aria-pressed", active);
  });
}

// ---------- Quiz ----------
let questionNumber = 0;
let scores = {};
let quizWinner = null;

const quizCard = document.getElementById("quiz-card");
const resultCard = document.getElementById("quiz-result");

function startQuiz() {
  questionNumber = 0;
  scores = { berry: 0, apple: 0, orange: 0, mango: 0 };
  quizCard.hidden = false;
  resultCard.hidden = true;
  showQuestion();
}

function showQuestion() {
  const q = quizQuestions[questionNumber];
  document.getElementById("quiz-progress").textContent =
    "Question " + (questionNumber + 1) + " of " + quizQuestions.length;
  document.getElementById("quiz-question").textContent = q.question;

  const answersBox = document.getElementById("quiz-answers");
  answersBox.innerHTML = "";
  q.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "quiz-answer";
    button.dataset.flavour = answer.flavour; // design-3.css uses this to colour the button
    button.textContent = answer.text;
    button.addEventListener("click", () => pickAnswer(answer.flavour));
    answersBox.appendChild(button);
  });
}

function pickAnswer(flavourKey) {
  scores[flavourKey]++;
  questionNumber++;
  if (questionNumber < quizQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  // Find the highest score (if there's a tie, pick one of the winners at random)
  const best = Math.max(...Object.values(scores));
  const winners = Object.keys(scores).filter((key) => scores[key] === best);
  quizWinner = winners[Math.floor(Math.random() * winners.length)];

  const flavour = flavours[quizWinner];
  const drawing = drawings[quizWinner];
  document.getElementById("result-picture").innerHTML = drawing
    ? '<img src="' + drawing.tub + '" alt="My drawing of the ' + flavour.name + ' a Day tub">'
    : flavour.emoji;
  document.getElementById("result-name").textContent = flavour.name + " a Day!";
  document.getElementById("result-text").textContent = quizResults[quizWinner];

  quizCard.hidden = true;
  resultCard.hidden = false;

  // Switch the whole website to the winning flavour straight away,
  // just like clicking that flavour's card
  chooseFlavour(quizWinner);
}

document.getElementById("quiz-restart").addEventListener("click", startQuiz);
document.getElementById("result-try").addEventListener("click", () => {
  chooseFlavour(quizWinner);
  document.getElementById("top").scrollIntoView({ behavior: calmMode ? "auto" : "smooth" });
});

// ---------- Doodles ----------
// Fun shapes down the edges of the page. They are drawn fresh every time
// the page loads, with wobbly lines so they look hand-drawn, and they
// are different every time. They don't move.
const pencils = ["#F77FBE", "#E8323C", "#F58220", "#F3E245", "#A8D94E", "#1F7A3A", "#C97A12"];
const SVG = "http://www.w3.org/2000/svg";
let doodleNumber = 0;

function random(low, high) {
  return low + Math.random() * (high - low);
}

// Points around a circle, used by a few of the shapes
function ring(count, radius, squash) {
  const points = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const r = typeof radius === "function" ? radius(i) : radius;
    points.push([50 + Math.cos(angle) * r, 50 + Math.sin(angle) * r * (squash || 1)]);
  }
  return points;
}

// Every shape is a list of pen strokes, drawn inside a 100 x 100 square.
// "closed" strokes join back up, "curvy" strokes have no sharp corners.
const doodleShapes = {
  star: () => [{ closed: true, points: ring(10, (i) => (i % 2 ? 19 : 44)) }],
  circle: () => [{ closed: true, curvy: true, points: ring(12, 38, random(0.8, 1)) }],
  triangle: () => [{ closed: true, points: [[50, 10], [90, 84], [10, 84]] }],
  square: () => [{ closed: true, points: [[16, 16], [84, 16], [84, 84], [16, 84]] }],
  lightning: () => [{ closed: true, points: [[58, 6], [24, 54], [46, 54], [38, 94], [78, 40], [54, 40]] }],
  heart: () => {
    const points = [];
    for (let i = 0; i < 18; i++) {
      const t = (i / 18) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      points.push([50 + x * 2.6, 46 - y * 2.6]);
    }
    return [{ closed: true, curvy: true, points: points }];
  },
  spiral: () => {
    const points = [];
    for (let i = 0; i < 30; i++) {
      const angle = (i / 29) * Math.PI * 5;
      const r = 4 + (i / 29) * 40;
      points.push([50 + Math.cos(angle) * r, 50 + Math.sin(angle) * r]);
    }
    return [{ curvy: true, points: points }];
  },
  zigzag: () => {
    const points = [];
    for (let i = 0; i < 7; i++) points.push([8 + i * 14, i % 2 ? 66 : 34]);
    return [{ points: points }];
  },
  squiggle: () => {
    const points = [];
    for (let i = 0; i < 25; i++) points.push([6 + i * 3.7, 50 + Math.sin(i * 0.8) * 16]);
    return [{ curvy: true, points: points }];
  },
  sparkle: () => [
    { points: [[50, 8], [50, 92]] },
    { points: [[8, 50], [92, 50]] },
    { points: [[26, 26], [74, 74]] },
    { points: [[74, 26], [26, 74]] },
  ],
};

// Turn a stroke into a wobbly line. Every point is nudged a little bit,
// like a real pen would be, so no two lines are ever the same.
function wobblyLine(stroke, wobble) {
  const nudge = (p) => [p[0] + random(-wobble, wobble), p[1] + random(-wobble, wobble)];
  const at = (p) => p[0].toFixed(1) + " " + p[1].toFixed(1);
  let points = stroke.points.map(nudge);

  // closed shapes go a little way past the start, so the ends overlap
  if (stroke.closed) {
    points.push(nudge(stroke.points[0]));
    if (stroke.curvy) points.push(nudge(stroke.points[1]));
  }

  let d = "M" + at(points[0]);
  if (!stroke.curvy) {
    points.slice(1).forEach((p) => (d += " L" + at(p)));
    return d;
  }
  for (let i = 1; i < points.length - 1; i++) {
    const next = points[i + 1];
    const middle = [(points[i][0] + next[0]) / 2, (points[i][1] + next[1]) / 2];
    d += " Q" + at(points[i]) + " " + at(middle);
  }
  return d + " L" + at(points[points.length - 1]);
}

function svgPart(name, settings) {
  const part = document.createElementNS(SVG, name);
  Object.keys(settings).forEach((key) => part.setAttribute(key, settings[key]));
  return part;
}

function drawDoodle(shapeName) {
  const strokes = doodleShapes[shapeName]();
  const svg = svgPart("svg", { viewBox: "0 0 100 100", class: "doodle" });

  // Every shape that joins up gets coloured in with a pencil: one long
  // scribble going back and forth, that only shows inside the shape
  // (and a tiny bit outside the lines).
  if (strokes[0].closed) {
    const id = "pencil-" + doodleNumber++;
    const clip = svgPart("clipPath", { id: id });
    clip.appendChild(svgPart("path", {
      d: wobblyLine(strokes[0], 2) + " Z",
      transform: "translate(" + random(-3, 3).toFixed(1) + " " + random(-3, 3).toFixed(1) + ")",
    }));
    svg.appendChild(clip);

    let scribble = "";
    let leftSide = true;
    for (let y = -25; y < 125; y += random(3.6, 5.4)) {
      const x = leftSide ? random(-28, -20) : random(120, 128);
      scribble += (scribble ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      leftSide = !leftSide;
    }
    const colouring = svgPart("g", { "clip-path": "url(#" + id + ")" });
    colouring.appendChild(svgPart("path", {
      class: "doodle-colour",
      d: scribble,
      style: "--pencil: " + pencils[Math.floor(Math.random() * pencils.length)],
      transform: "rotate(" + random(0, 180).toFixed(0) + " 50 50)",
    }));
    svg.appendChild(colouring);
  }

  // Go over every line twice, like sketching with a pen
  strokes.forEach((stroke) => {
    svg.appendChild(svgPart("path", { d: wobblyLine(stroke, 2.2) }));
    svg.appendChild(svgPart("path", { d: wobblyLine(stroke, 2.2), class: "doodle-again" }));
  });
  return svg;
}

function scatterDoodles() {
  let bag = [];
  document.querySelectorAll(".hero, .section, .footer").forEach((place) => {
    const layer = document.createElement("div");
    layer.className = "doodles";
    layer.setAttribute("aria-hidden", "true");

    // Split each edge into slots so the shapes don't pile up
    const slots = Math.max(1, Math.round(place.offsetHeight / 190));
    ["left", "right"].forEach((side) => {
      for (let slot = 0; slot < slots; slot++) {
        if (Math.random() < 0.2) continue; // leave a gap now and then
        if (bag.length === 0) {
          bag = Object.keys(doodleShapes).sort(() => Math.random() - 0.5);
        }
        const doodle = drawDoodle(bag.pop());
        const size = random(46, 86);
        doodle.style.width = size.toFixed(0) + "px";
        doodle.style.height = size.toFixed(0) + "px";
        doodle.style.top = (((slot + random(0.15, 0.7)) / slots) * 100).toFixed(1) + "%";
        doodle.style.setProperty("--across", random(0.2, 0.8).toFixed(2));
        doodle.style.setProperty("--half", (size / 2).toFixed(0) + "px");
        doodle.style.rotate = random(-30, 30).toFixed(0) + "deg";
        doodle.classList.add("doodle-" + side);
        layer.appendChild(doodle);
      }
    });
    place.prepend(layer);
  });
}

// ---------- Get everything going ----------
chooseFlavour("fruit");
startQuiz();
scatterDoodles();
