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
const heroA = document.getElementById("hero-a");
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
    heroA.hidden = true;
    if (!calmMode) {
      miniTimer = setInterval(() => {
        miniNumber = (miniNumber + 1) % miniOrder.length;
        heroMini.src = drawings[miniOrder[miniNumber]].mini;
      }, 1800);
    }
  } else if (drawings[key]) {
    heroMini.src = drawings[key].mini;
    heroMini.hidden = false;
    heroA.hidden = true;
  } else {
    // no tiny fruit drawn yet, so use the letter "a"
    heroMini.hidden = true;
    heroA.hidden = false;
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
}

document.getElementById("quiz-restart").addEventListener("click", startQuiz);
document.getElementById("result-try").addEventListener("click", () => {
  chooseFlavour(quizWinner);
  document.getElementById("top").scrollIntoView({ behavior: calmMode ? "auto" : "smooth" });
});

// ---------- Get everything going ----------
chooseFlavour("fruit");
startQuiz();
