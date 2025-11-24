"use strict";

//player score variables
let humanScore = 0;
let computerScore = 0;

// DOM element selection
// Select the div that says the outcome of each round
const divContainer = document.querySelector("#div1");

//current score DOM element selectors
const humanScoreNum = document.querySelector("#human-score-num");
const computerScoreNum = document.querySelector("#computer-score-num");

// playGame();

function findWinner() {
  if (humanScore === 5) {
    divContainer.textContent = `The human won! You scored ${humanScore} points and the computer scored ${computerScore} points 🎉`;
  } else if (computerScore === 5) {
    divContainer.textContent = `The computer won! It scored ${computerScore} points and you scored ${humanScore} points 🎉`;
  } else {
    return;
  }
}

function scoreUpdate() {
  humanScoreNum.textContent = `${humanScore}`;
  computerScoreNum.textContent = `${computerScore}`;
}
//use scoreUpdate() function when a round is over.

const rockButton = document.querySelector("#rock-button");
rockButton.addEventListener("click", () => {
  playRound("rock", getComputerChoice());
  scoreUpdate();
  findWinner();
});

const paperButton = document.querySelector("#paper-button");
paperButton.addEventListener("click", () => {
  playRound("paper", getComputerChoice());
  scoreUpdate();
  findWinner();
});

const scissorsButton = document.querySelector("#scissors-button");
scissorsButton.addEventListener("click", () => {
  playRound("scissors", getComputerChoice());
  scoreUpdate();
  findWinner();
});

const getComputerChoice = () => {
  const randomNumber = Math.floor(Math.random() * 3);
  if (randomNumber === 0) {
    return "rock";
  } else if (randomNumber === 1) {
    return "paper";
  } else {
    return "scissors";
  }
};

function playRound(humanChoice, computerChoice) {
  // computer wins scenario
  if (humanChoice === "rock" && computerChoice === "paper") {
    //div on the dom will display results
    divContainer.textContent = `You lose! Paper beats rock.`;
    computerScore++;
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    divContainer.textContent = "You lose! Rock beats scissors";
    computerScore++;
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    divContainer.textContent = "You lose! Scissors beats paper.";
    computerScore++;
  }

  //human winning scenarios below

  if (humanChoice === "paper" && computerChoice === "rock") {
    divContainer.textContent = "You win! Paper beats rock.";
    humanScore++;
  } else if (humanChoice === "rock" && computerChoice === "scissors") {
    divContainer.textContent = "You win! Rock beats scissors";
    humanScore++;
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    divContainer.textContent = "You win! scissors beats paper";
    humanScore++;
  }

  //Draw scenario below

  if (humanChoice === computerChoice) {
    divContainer.textContent = `This one's a draw. Computer also picked ${humanChoice}`;
  }
}
