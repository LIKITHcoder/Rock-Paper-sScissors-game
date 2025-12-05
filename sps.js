let yourPoints = 0;
let compPoints= 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg");
const userScore = document.querySelector("#you");
const compScore =document.querySelector("#comp");
const drawGame = () => {
    msg.innerText = "Game drawed !! play again";
    msg.style.backgroundColor="grey";
};
const showWinner = (userWin ,userChoice ,compChoice) => {
    if(userWin){
        yourPoints++;
        userScore.innerText = yourPoints;
        msg.innerText = `you win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "rgb(17, 211, 17);";
    }else{
        compPoints++;
        compScore.innerText = compPoints;
        msg.innerText = `you lost!  ${userChoice} beats your ${compChoice}`;
        msg.style.backgroundColor ="red";
    }
};
const genCompChoice = () => {
    let option  = ["rock","paper","scisseor"];
    const randIdx = Math.floor(Math.random()*3);
    return option[randIdx];
};

const playGame = (userChoice) => {
    console.log("User Choice =",userChoice);
const compChoice = genCompChoice();
console.log("computer choice =",compChoice); 
if(userChoice === compChoice){
    drawGame();
}else {
    let userWin = true;
    if(userChoice ==="rock") {
        userWin = compChoice === "paper" ? false : true;
    }else if(userChoice ==="paper") {
        userWin = compChoice === "scissors" ? false : true;
    }
    else{
        userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin ,userChoice ,compChoice);
}
}

choices.forEach((choice) => {
    choice.addEventListener("click" ,() => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
    });
});


   