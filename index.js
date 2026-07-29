
const result = document.createElement("div");

let playerScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice)
{
    let roundResult = " ";
    
    if (humanChoice == computerChoice){
        roundResult = `Its a tie! Computer: ${computerChoice} You: ${humanChoice}`;
    }

    else if (humanChoice == "rock"){

        if (computerChoice == "paper"){
            roundResult =`You lost! Computer: ${computerChoice} You: ${humanChoice}`;
            computerScore++;
        }
        else if (computerChoice == "scissors"){
            roundResult = `You won! Computer: ${computerChoice} You: ${humanChoice}`;
            playerScore++;
        }

    }

    else if (humanChoice == "paper"){

        if (computerChoice == "rock"){
            roundResult = `You won! Computer: ${computerChoice} You: ${humanChoice}`;
            playerScore++;
        }
        else if (computerChoice == "scissors"){
            roundResult = `You lost! Computer: ${computerChoice} You: ${humanChoice}`;
            computerScore++;
        }
    }

    else if (humanChoice == "scissors"){

        if (computerChoice == "paper"){
            roundResult = `You won! Computer: ${computerChoice} You: ${humanChoice}`;
            playerScore++;
        }
        else if (computerChoice == "rock"){
            roundResult = `You lost! Computer: ${computerChoice} You: ${humanChoice}`;
            computerScore++;
        }
    }

    result.innerHTML = `<p>${roundResult}</p><p><strong>Score: You: ${playerScore} Computer: ${computerScore}</strong></p>`;

}

// function getHumanChoice(){
//     let move = prompt("Your move (Rock/Paper/Scissors): ").toLowerCase();
//     return move;
// }

function getComputerChoice(){
    let comp = Math.floor(Math.random() * 3);
    const choices = ["rock", "paper", "scissors"];

    return choices[comp];
}




// console.log("Round " + (i + 1));
// alert("Round " + (i + 1));

// //let humanChoice = getHumanChoice();;
// let computerChoice = getComputerChoice();;



const rock_opt = document.createElement("button");
rock_opt.textContent = "Rock";


const paper_opt = document.createElement("button");
paper_opt.textContent = "Paper";


const scis_opt = document.createElement("button");
scis_opt.textContent = "Scissors";

//---------------------------------------------------


// rock_opt.addEventListener("click", () => {
//     playRound("rock", getComputerChoice());
// });


// paper_opt.addEventListener("click", () => {
//     playRound("paper", getComputerChoice());
// });


// scis_opt.addEventListener("click", () => {
//     playRound("scissors", getComputerChoice());
// });

//-----------------------------------------------------

const buttons = [
    {button: rock_opt, choice: "rock"},
    {button: paper_opt, choice: "paper"},
    {button: scis_opt, choice: "scissors"}
];

buttons.forEach(item => {
    item.button.addEventListener("click", () => {
        playRound(item.choice, getComputerChoice());
    });
});




const bod = document.querySelector("body");
bod.appendChild(rock_opt);
bod.appendChild(paper_opt);
bod.appendChild(scis_opt);
bod.appendChild(result);

// score += playRound(humanChoice, computerChoice);
// console.log("Score: " + score + " / 5");


// alert("Final Score: " + score);


