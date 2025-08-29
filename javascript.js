//get input from user

/*
-- create a function named getComputerChoice.
    -- This function will randomly generate "rock", "paper" or "scissors".
*/


let humanScore = 0;
let computerScore = 0;

playGame();

function playGame() {
    for (let i = 0; i < 5; i++)
    {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }
}




function playRound(humanChoice, computerChoice) {
    //human losing scenarios below
    if(humanChoice.toLowerCase() === "rock" && computerChoice.toLowerCase() === "paper") 
        {
        console.log("You lose! Paper beats Rock.")
        computerScore++;
    }

    if(humanChoice.toLowerCase() === "scissors" && computerChoice.toLowerCase() === "rock") 
        {
        console.log("You lose! Rock beats Scissors.")
        computerScore++;
    }

    //human winning scenarios below

    if(humanChoice.toLowerCase() === "paper" && computerChoice.toLowerCase() === "rock") 
        {
        console.log("You win! Rock beats Paper.")
        humanScore++
    }

    if(humanChoice.toLowerCase() === "rock" && computerChoice.toLowerCase() === "scissors") 
        {
        console.log("You win! Scissors beats Rock.")
        humanScore++;
    }

    //Draw scenario below

    if(humanChoice.toLowerCase() === computerChoice.toLowerCase()) 
        {
        console.log("This one's a draw computer also picked " + humanChoice)
        computerScore++;
        humanScore++;
    }

}

function getComputerChoice() {

    function getRandomNumber(max) {
        return Math.floor(Math.random() * max);
    }

    let randomGenerated = getRandomNumber(3);

    //Use this to find out random number generated: console.log(randomGenerated);

    if (randomGenerated == 0) {
        return "rock";
    }

    else if (randomGenerated == 1) {
        return "paper";
    }

    else {
        return "scissors";
    }
}

function getHumanChoice() {
    return prompt("Enter rock, paper or scissors:");
}

//