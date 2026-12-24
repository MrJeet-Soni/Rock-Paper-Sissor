// Let the User Score & Computer Score be 0 initially.
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice"); //Accessing Rock, Paper & Sissor div
const msg= document.querySelector("#msg");

//Fetching The scores
const userScorePara =document.querySelector("#user-score");
const compScorePara =document.querySelector("#comp-score");

//Computer Choice Logic
const genCompChoice = () => {
    const options = ["rock", "paper", "sissor"];
    const randIdx = Math.floor(Math.random()*3); //Generates random value
    return options[randIdx];
};


//Function for Draw Game
const drawGame = () => {
  
};

//Winner Function Logic
const showWinner= (userWin , userChoice , compChoice) =>{
    if(userWin){
        userScore++; //Increases User Score
        userScorePara.innerText = userScore; //Displays User Score 
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`; //Displays the message in Message Container
    }else{
        compScore++; //Increases Computer Score
        compScorePara.innerText = compScore; //Displays Computer Score
        msg.innerText = `You Lose! ${userChoice} beats ${compChoice}`; //Displays the message in Message Container
 }
};

//Game Logic
const playGame = (userChoice)=>{
const compChoice = genCompChoice();

//User Choice Logic
    if(userChoice === compChoice){
        //Draw Game
        drawGame();
        msg.innerText = "Draw!";
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            //Computer Choice may be scissor or paper
        userWin = compChoice === "paper"?false : true;
        }else if(userChoice === "paper"){
            //Computer Choice may be rock or scissor
        userWin = compChoice === "scissor"?false : true;
        }else{
            //Computer Choice may be rock or paper
        userWin = compChoice === "rock"? false : true;
        }

        showWinner(userWin ,userChoice ,compChoice);
    }
};

//Adding Event Listerner
choices.forEach((choice) => {
    choice.addEventListener("click",() =>{
    const userChoice = choice.getAttribute("id");
    
    playGame(userChoice);
    });
    
});