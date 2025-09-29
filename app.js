let userScore = 0;
let computerScore = 0;
const choices = document.querySelectorAll('.choice');

const generateComputerChoice = ()=>{
    const computerChoices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random()*3);
    return computerChoices[randomNumber];
}

const playgame = (userChoice)=>{
    
    //generate computer choice
    const computerChoice = generateComputerChoice();
    
    //compare user choice and computer choice
    if(userChoice === computerChoice){
        document.getElementById('msg').innerText = "It's a tie!";
        msg.style.backgroundColor = "gray";
    }else if((userChoice === 'rock' && computerChoice === 'scissors') ||
             (userChoice === 'paper' && computerChoice === 'rock') ||
             (userChoice === 'scissors' && computerChoice === 'paper')){
                userScore++;
                document.getElementById('user-score').innerText = userScore;
                document.getElementById('msg').innerText = `You win! Your ${userChoice} beats ${computerChoice}`;
                msg.style.backgroundColor = "green";
             }
             else{
                
                computerScore++;
                document.getElementById('computer-score').innerText = computerScore;
                document.getElementById('msg').innerText = `Computer wins! Computer ${computerChoice} beats your ${userChoice}`;
                msg.style.backgroundColor = "red";
             }
}
choices.forEach((choice)=>{
    choice.addEventListener('click', ()=>{
        const userChoice = choice.getAttribute('id');
        playgame(userChoice);
    })
})