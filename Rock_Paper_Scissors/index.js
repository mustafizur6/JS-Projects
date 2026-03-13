
function getComputerChoice(){
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random()*3);
    return choices[randomIndex];
}

function playGame(playerChoice) {
    const computerChoice = getComputerChoice()

    let result = "";

    if(playerChoice === computerChoice){
        result = "It's a Draw";
    }
    else if(
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ){ 
        result = "you Win"
    }
    else{
        result = "computer Wins !"
    }
    
    document.getElementById('result').innerText = `You chose ${playerChoice}, Computer chose ${computerChoice}. ${result}`
}