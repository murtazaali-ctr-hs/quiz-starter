# Quiz starter

This is the starter template for the Handshake Learn mission **Ship an App That AI Code Review Approved**. In the mission, you turn this quiz into your own "Which ___ are you?" quiz on a branch, open a pull request, get it reviewed by GitHub Copilot, decide how to handle each comment, and merge it so your live site updates.

To start, click **Use this template** › **Create a new repository**, and follow the mission's Build page.

**Live demo of the starter:** [REPLACE_WITH_PAGES_URL](https://murtazaali-ctr-hs.github.io/quiz-starter/)

## What's in here

The quiz is plain HTML, CSS and JavaScript, so it has no build step and is ready to publish with GitHub Pages.

| File | What it does |
|---|---|
| `questions.js` | Your quiz: title, results and questions. Start here. |
| `quiz.js` | The engine. It shows one question at a time, tallies points and picks a result. The results screen is built by `showResult`. |
| `index.html` | The page that loads everything. |
| `style.css` | Colors and layout. Change the variables at the top to restyle it. |
| `.github/pull_request_template.md` | Fills in every pull request's description for you. |

## How the scoring works

Every answer adds one point to one result. The result with the most points wins, and ties go to whichever result is listed first.

## Team rule

Nothing merges to `main` without a review. Work on a branch, then open a pull request.
