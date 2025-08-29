//get input from user

/*
-- create a function named getComputerChoice.
    -- This function will randomly generate "rock", "paper" or "scissors".
*/


let humanChoice = getHumanChoice();
let computerChoice = getComputerChoice();

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    //human losing scenarios here.
    if(humanChoice.toLowerCase() === "rock" && computerChoice.toLowercase() === "paper") 
        {
        console.log("You lose! Paper beats Rock.")
        computerScore++;
    }

    if(humanChoice.toLowerCase() === "scissors" && computerChoice.toLowercase() === "rock") 
        {
        console.log("You lose! Rock beats Scissors.")
        computerScore++;
    }

    if(humanChoice.toLowerCase() === computerChoice.toLowercase()) 
        {
        console.log("This one's a draw computer also picked ")
        computerScore++;
    }

}


function getComputerChoice() {

    function getRandomNumber(max) {
        return Math.floor(Math.random() * max);
    }

    let randomGenerated = getRandomNumber(3);

    //Use this to find out random number generated: console.log(randomGenerated);

    if (randomGenerated == 0) {
        console.log("rock");
    }

    else if (randomGenerated == 1) {
        console.log("paper");
    }

    else {
        console.log("scissors");
    }

}

function getHumanChoice() {
    return prompt("Enter rock, paper or scissors:");
}

//