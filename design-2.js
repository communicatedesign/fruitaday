/* =========================================================
   FRUIT A DAY - DESIGN 2 script
   (The words here are a copy of the ones in script.js, so if
   you change a description or quiz question, change it in
   both files while you're comparing the two designs.)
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
const flavourOrder = ["berry", "orange", "mango", "apple"]; // rainbow order
let leafTurns = 0;

// ---------- Build the four colour panels ----------
const panelsBox = document.getElementById("panels");
flavourOrder.forEach((key) => {
  const flavour = flavours[key];
  const panel = document.createElement("button");
  panel.className = "panel";
  panel.dataset.choose = key;
  panel.innerHTML =
    '<span class="panel-emoji">' + flavour.emoji + "</span>" +
    '<span class="panel-picked">Picked</span>' +
    '<span class="panel-name">' + flavour.name + " a Day</span>" +
    '<span class="panel-description">' + flavour.description + "</span>" +
    '<span class="panel-tagline">' + flavour.tagline + "</span>";
  panel.addEventListener("click", () => chooseFlavour(key));
  panelsBox.appendChild(panel);
});

document.getElementById("show-all").addEventListener("click", () => chooseFlavour("fruit"));

// ---------- Flavour switcher ----------
function chooseFlavour(key, quiet) {
  const flavour = flavours[key];
  body.dataset.flavour = key;

  document.getElementById("hero-fruit").textContent = flavour.name;
  document.getElementById("box-emoji").textContent = flavour.boxEmoji;
  document.getElementById("box-name").textContent = flavour.name + " a Day";

  document.querySelectorAll(".panel").forEach((panel) => {
    const active = panel.dataset.choose === key;
    panel.classList.toggle("is-active", active);
    panel.setAttribute("aria-pressed", active);
  });

  // The four leaves do a quarter turn each time you switch
  if (!quiet) {
    leafTurns++;
    document.getElementById("leaves").style.transform = "rotate(" + leafTurns * 90 + "deg)";
  }
}

// ---------- Quiz ----------
let questionNumber = 0;
let scores = {};
let quizWinner = null;

const quizCard = document.getElementById("quiz-card");
const resultCard = document.getElementById("quiz-result");
const stepsBox = document.getElementById("quiz-steps");

quizQuestions.forEach(() => stepsBox.appendChild(document.createElement("span")));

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

  stepsBox.querySelectorAll("span").forEach((step, i) => {
    step.classList.toggle("is-done", i <= questionNumber);
  });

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
  const name = document.getElementById("result-name");
  name.textContent = flavour.name + " a Day!";
  name.style.color = quizWinner === "mango" ? "#B88900" : "var(--" + quizWinner + ")";
  document.getElementById("result-text").textContent = quizResults[quizWinner];

  quizCard.hidden = true;
  resultCard.hidden = false;
}

document.getElementById("quiz-restart").addEventListener("click", startQuiz);
document.getElementById("result-try").addEventListener("click", () => {
  chooseFlavour(quizWinner);
  document.getElementById("top").scrollIntoView({ behavior: "smooth" });
});

// ---------- Get everything going ----------
chooseFlavour("fruit", true);
startQuiz();
