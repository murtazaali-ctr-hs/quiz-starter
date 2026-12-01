// questions.js — the only file you need to change to make this quiz yours.
//
// How scoring works: every answer adds 1 point to one result.
// The result with the most points at the end wins.
// Ties go to whichever result is listed first in RESULTS.

const QUIZ = {
  title: "Which study break are you?",
  intro: "Six quick questions. No wrong answers.",
};

// Each result needs a unique id. The quiz shows `name` at the end.
const RESULTS = [
  { id: "walk", name: "The Walk Around the Block" },
  { id: "snack", name: "The Snack Run" },
  { id: "scroll", name: "The Five-Minute Scroll" },
  { id: "nap", name: "The Power Nap" },
];

// Each answer points at one result id from RESULTS.
const QUESTIONS = [
  {
    text: "Your focus just ran out. What's your first move?",
    answers: [
      { text: "Stand up and stretch", result: "walk" },
      { text: "Open the fridge", result: "snack" },
      { text: "Pick up my phone", result: "scroll" },
      { text: "Close my eyes for a sec", result: "nap" },
    ],
  },
  {
    text: "Pick a soundtrack for your break.",
    answers: [
      { text: "Birds and traffic", result: "walk" },
      { text: "The crinkle of a chip bag", result: "snack" },
      { text: "Whatever's trending", result: "scroll" },
      { text: "Silence", result: "nap" },
    ],
  },
  {
    text: "How long is the perfect break?",
    answers: [
      { text: "15 minutes, outside", result: "walk" },
      { text: "As long as the snack lasts", result: "snack" },
      { text: "\"Just five minutes\"", result: "scroll" },
      { text: "20 minutes, alarm set", result: "nap" },
    ],
  },
  {
    text: "Where do you study best?",
    answers: [
      { text: "Somewhere with a window", result: "walk" },
      { text: "Close to the kitchen", result: "snack" },
      { text: "Anywhere with Wi-Fi", result: "scroll" },
      { text: "My bed (risky)", result: "nap" },
    ],
  },
  {
    text: "A friend texts \"break?\" You reply…",
    answers: [
      { text: "\"Meet you outside\"", result: "walk" },
      { text: "\"Bring snacks\"", result: "snack" },
      { text: "\"Send memes\"", result: "scroll" },
      { text: "\"zzz\"", result: "nap" },
    ],
  },
  {
    text: "What do you want to feel after the break?",
    answers: [
      { text: "Clear-headed", result: "walk" },
      { text: "Fueled", result: "snack" },
      { text: "Caught up", result: "scroll" },
      { text: "Rested", result: "nap" },
    ],
  },
];
