/* =========================================================
   FRUIT A DAY - script
   This file makes the flavour switcher, floating fruit
   and the quiz work. The words you might want to change
   are near the top.
   ========================================================= */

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
const floatersBox = document.querySelector(".floaters");

// ---------- Flavour switcher ----------
function chooseFlavour(key) {
  const flavour = flavours[key];
  body.dataset.flavour = key;

  paintLetters(document.getElementById("brand-name"), flavour.name + " a Day");
  document.getElementById("logo-emoji").textContent = flavour.emoji;
  document.getElementById("box-emoji").textContent = flavour.boxEmoji;
  document.getElementById("box-name").textContent = flavour.name + " a Day";
  document.getElementById("flavour-title").textContent = flavour.name + " a Day";
  document.getElementById("flavour-description").textContent = flavour.description;
  document.getElementById("flavour-tagline").textContent = flavour.tagline;
  document.getElementById("fact-fruit-emoji").textContent =
    key === "fruit" ? "🍓" : flavour.emoji;

  // Light up the button you picked
  document.querySelectorAll(".flavour-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.choose === key);
  });

  // Make the box do a little pop
  const box = document.getElementById("cereal-box");
  box.classList.remove("pop");
  void box.offsetWidth; // restarts the animation
  box.classList.add("pop");

  makeFloaters(flavour.floaters);
}

document.querySelectorAll(".flavour-button").forEach((button) => {
  button.addEventListener("click", () => chooseFlavour(button.dataset.choose));
});

// ---------- Floating fruit and cereal ----------
function makeFloaters(emojis) {
  floatersBox.innerHTML = "";
  const pieces = [...emojis, "🥣", "⭐"]; // a bit of cereal and sparkle too
  const howMany = window.innerWidth < 600 ? 12 : 22;

  for (let i = 0; i < howMany; i++) {
    const piece = document.createElement("span");
    piece.className = "floater";
    piece.textContent = pieces[i % pieces.length];
    piece.style.left = Math.random() * 100 + "%";
    piece.style.fontSize = 1.2 + Math.random() * 1.8 + "rem";
    piece.style.animationDuration = 8 + Math.random() * 10 + "s";
    piece.style.animationDelay = -Math.random() * 18 + "s";
    floatersBox.appendChild(piece);
  }

  // Shiny bubbles floating upwards
  for (let i = 0; i < 10; i++) {
    const bubble = document.createElement("span");
    bubble.className = "bubble";
    const size = 20 + Math.random() * 50;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = Math.random() * 100 + "%";
    bubble.style.animationDuration = 9 + Math.random() * 8 + "s";
    bubble.style.animationDelay = -Math.random() * 17 + "s";
    floatersBox.appendChild(bubble);
  }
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
  document.getElementById("result-emoji").textContent = flavour.emoji;
  document.getElementById("result-name").textContent = flavour.name + " a Day!";
  document.getElementById("result-text").textContent = quizResults[quizWinner];

  quizCard.hidden = true;
  resultCard.hidden = false;
}

document.getElementById("quiz-restart").addEventListener("click", startQuiz);
document.getElementById("result-try").addEventListener("click", () => {
  chooseFlavour(quizWinner);
  document.getElementById("flavours").scrollIntoView({ behavior: "smooth" });
});

// ---------- Colourful wonky letters ----------
// Paints every letter a different colour and tilts it a bit.
const funkyColours = ["berry", "orange", "mango", "apple", "grape", "sky"];

function paintLetters(element, text) {
  element.textContent = "";
  element.setAttribute("aria-label", text);
  let letterNumber = 0;
  text.split(" ").forEach((word, wordNumber) => {
    if (wordNumber > 0) element.append(" ");
    const wordBox = document.createElement("span");
    wordBox.className = "word";
    wordBox.setAttribute("aria-hidden", "true");
    for (const letter of word) {
      const span = document.createElement("span");
      span.className = "letter";
      span.textContent = letter;
      span.style.color = "var(--" + funkyColours[letterNumber % funkyColours.length] + ")";
      span.style.rotate = (Math.random() * 16 - 8).toFixed(1) + "deg";
      span.style.animationDelay = (letterNumber * 0.12).toFixed(2) + "s";
      wordBox.appendChild(span);
      letterNumber++;
    }
    element.appendChild(wordBox);
  });
}

// ---------- Abstract shapes ----------
// Squiggles, zigzags, rings, triangles and blobs scattered behind everything.
// They land in different places every time the page loads.
const shapeDrawings = {
  squiggle:
    '<svg viewBox="0 0 70 24"><path d="M4 12 Q12 0 20 12 T36 12 T52 12 T66 12" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>',
  zigzag:
    '<svg viewBox="0 0 66 26"><polyline points="4,21 15,5 27,21 39,5 51,21 62,5" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ring:
    '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" stroke-width="7"/></svg>',
  dot: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="currentColor"/></svg>',
  triangle:
    '<svg viewBox="0 0 40 40"><polygon points="20,5 36,34 4,34" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>',
  half:
    '<svg viewBox="0 0 60 32"><path d="M2 30 A28 28 0 0 1 58 30 Z" fill="currentColor"/></svg>',
  plus:
    '<svg viewBox="0 0 40 40"><path d="M20 6 V34 M6 20 H34" stroke="currentColor" stroke-width="8" stroke-linecap="round"/></svg>',
  dots:
    '<svg viewBox="0 0 50 50" fill="currentColor"><circle cx="8" cy="8" r="4"/><circle cx="25" cy="8" r="4"/><circle cx="42" cy="8" r="4"/><circle cx="8" cy="25" r="4"/><circle cx="25" cy="25" r="4"/><circle cx="42" cy="25" r="4"/><circle cx="8" cy="42" r="4"/><circle cx="25" cy="42" r="4"/><circle cx="42" cy="42" r="4"/></svg>',
  arch:
    '<svg viewBox="0 0 60 34" fill="none" stroke-width="6" stroke-linecap="round"><path d="M4 31 A26 26 0 0 1 56 31" stroke="currentColor"/><path d="M15 31 A15 15 0 0 1 45 31" stroke="currentColor" opacity="0.55"/></svg>',
  blob:
    '<svg viewBox="0 0 200 200"><path transform="translate(100 100)" fill="currentColor" d="M43-58C56-49 67-36 72-20C77-4 76 14 68 29C60 44 45 56 28 64C11 72-8 76-25 71C-42 66-57 52-66 35C-75 18-78-2-72-19C-66-36-51-50-35-59C-19-68-2-72 14-70C30-68 30-67 43-58Z"/></svg>',
  blob2:
    '<svg viewBox="0 0 200 200"><path transform="translate(100 100)" fill="currentColor" d="M52-44C64-28 68-6 63 14C58 34 44 52 25 62C6 72-18 74-38 65C-58 56-74 36-77 14C-80-8-70-32-53-48C-36-64-12-72 9-70C30-68 40-60 52-44Z"/></svg>',
};

function addShapes(container) {
  const layer = document.createElement("div");
  layer.className = "shapes";
  layer.setAttribute("aria-hidden", "true");
  container.prepend(layer);

  const small = ["squiggle", "zigzag", "ring", "dot", "triangle", "half", "plus", "dots", "arch"];
  const height = container.offsetHeight;
  const narrow = window.innerWidth < 600;

  function place(kind, size, left, top, extraClass) {
    const shape = document.createElement("span");
    shape.className = "shape " + extraClass;
    shape.innerHTML = shapeDrawings[kind];
    shape.style.color =
      "var(--" + funkyColours[Math.floor(Math.random() * funkyColours.length)] + ")";
    shape.style.width = size + "px";
    shape.style.left = left + "%";
    shape.style.top = top + "%";
    shape.style.rotate = Math.floor(Math.random() * 360) + "deg";
    shape.style.animationDuration = (6 + Math.random() * 8).toFixed(1) + "s";
    shape.style.animationDelay = (-Math.random() * 10).toFixed(1) + "s";
    layer.appendChild(shape);
  }

  // A few big see-through blobs of colour
  const howManyBlobs = Math.max(2, Math.round(height / 450));
  for (let i = 0; i < howManyBlobs; i++) {
    const size = (narrow ? 160 : 240) + Math.random() * 200;
    place(Math.random() < 0.5 ? "blob" : "blob2", size, Math.random() * 100 - 10, Math.random() * 90 - 5, "shape-blob");
  }

  // Lots of little shapes, mostly near the edges so the words stay easy to read
  const howManySmall = Math.round(height / (narrow ? 130 : 70));
  for (let i = 0; i < howManySmall; i++) {
    const nearEdge = Math.random() < 0.7;
    let left = Math.random() * 94;
    if (nearEdge) left = Math.random() < 0.5 ? Math.random() * 16 : 78 + Math.random() * 16;
    const kind = small[Math.floor(Math.random() * small.length)];
    place(kind, 26 + Math.random() * 44, left, Math.random() * 96, nearEdge ? "" : "shape-faint");
  }
}

// ---------- Get everything going ----------
addShapes(document.querySelector(".hero"));
addShapes(document.querySelector("main"));
addShapes(document.getElementById("inside"));
chooseFlavour("fruit");
startQuiz();
