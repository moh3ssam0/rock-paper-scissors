alert("Just Press Ctrl + Shift + J (Windows/Linux) or Cmd + Option + J (Mac) to open the console and show result");

//get computer choice
function computerChoice() {
    const choice = Math.floor(Math.random() * 10);
    
    if(choice == 0 || choice == 3 || choice == 6 || choice == 9)
        return "rock";
    else if(choice == 1 || choice == 4 || choice == 7)
        return "paper";
    else if(choice == 2 || choice == 5 || choice == 8)
        return "scissors";
}

//get human choice
function humanChoice(){
    const human_input = prompt("Please enter you choice (rock | paper | scissors", "");
    const choice = human_input.toLowerCase();
    if(choice == "rock" || choice == "paper" || choice == "scissors")
        return choice;
    else{
        console.log("You entered an invalid value")
    }
}

//playing game of 5 rounds
function playGame(){
    let human_score = 0, computer_score = 0;

    //playing one round
    function playRound(h_choice, c_choice){
        if(h_choice === c_choice)
            console.log("It's a tie");
        else if(h_choice === "rock"){
            if(c_choice === "scissors"){
                console.log("You win!, Rock beats Scissors.");
                human_score++;
            }
            else if(c_choice === "paper"){
                console.log("You lose!, Paper beats Rock.");
                computer_score++;
            }
        }
        else if(h_choice === "paper"){
            if(c_choice === "rock"){
                console.log("You win!, Paper beats Rock.")
                human_score++;
            }else if(c_choice === "scissors"){
                console.log("You lose!, Scissors beats Paper.");
                computer_score++;
            }
        }else if(h_choice === "scissors"){
            if(c_choice === "rock"){
                console.log("You lose!, Rock beats Scissors.");
                computer_score++;
            }else if(c_choice === "paper"){
                console.log("You win!, Scissors beats Paper.");
                human_score++;
            }
        }
    }

    //five rounds loop
    for (let i = 0; i < 5; i++) {
        playRound(humanChoice(), computerChoice())
    }

    //final result
    console.log("Your Score: " + human_score);
    console.log("Computer Score: " + computer_score);
    if (human_score > computer_score)
        console.log("You Win!");
    else if(computer_score > human_score)
        console.log("Computer Win!");
    else
        console.log("It's a Tie!");
}

//return if the user want to play again
function playAgain(){
    const x = prompt("Play again? (y/n):");
    return x;
}

//playGame() still running untill the playAgain() value equal 'n'
do {
    playGame();
    
} while (playAgain() !== "n");