
function playRound(humanChoice, computerChoice)
{
    console.log(computerChoice);
     alert(computerChoice);
    
    if (humanChoice == computerChoice){
        console.log("Tie");
        return 0;
    }

    else if (humanChoice == "rock"){

        if (computerChoice == "paper"){
            console.log("Loss");
            return 0;
        }
        else if (computerChoice == "scissors"){
            console.log("Win");
            return 1;
        }

    }

    else if (humanChoice == "paper"){

        if (computerChoice == "rock"){
            console.log("Win");
            alert("Win");
            return 1;
        }
        else if (computerChoice == "scissors"){
            console.log("Loss");
            alert("Loss");
            return 0;
        }
    }

    else if (humanChoice == "scissors"){

        if (computerChoice == "paper"){
            console.log("Win");
            alert("Win")
            return 1;
        }
        else if (computerChoice == "rock"){
            console.log("Loss");
            alert("Loss");
            return 0;
        }
    }

}

function getHumanChoice(){
    let move = prompt("Your move (Rock/Paper/Scissors): ").toLowerCase();
    return move;
}

function getComputerChoice(){
    let comp = Math.floor(Math.random() * 3);
    const choices = ["rock", "paper", "scissors"];

    return choices[comp];
}



let score = 0;
for (let i = 0; i < 5; i++)
{
    console.log("Round " + (i + 1));
    alert("Round " + (i + 1));
    
    let humanChoice = getHumanChoice();;
    let computerChoice = getComputerChoice();;

    score += playRound(humanChoice, computerChoice);
    console.log("Score: " + score + " / 5");
    alert("Score: " + score + " / 5");

}
