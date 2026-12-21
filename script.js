function computerChoice() {
    const choice = Math.floor(Math.random() * 10);
    
    if(choice == 0 || choice == 3 || choice == 6 || choice == 9)
        return "rock";
    else if(choice == 1 || choice == 4 || choice == 7)
        return "paper";
    else if(choice == 2 || choice == 5 || choice == 8)
        return "scissors";
}

function humanChoice(){
    const human_input = prompt("Please enter you choice (rock | paper | scissors", "");
    const choice = human_input.toLowerCase();
    if(choice == "rock" || choice == "paper" || choice == "scissors")
        return choice;
    else{
        console.log("You entered an invalid value")
    }
}


