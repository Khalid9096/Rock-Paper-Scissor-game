let userScore=0;
let CompScore=0;


//This is class and id accessing section
const choices=document.querySelectorAll(".choice");
const msg_para=document.querySelector("#Msg");

const user_score_para=document.querySelector("#user_score");
const comp_score_para=document.querySelector("#comp_score");



//This function is used to generate a random number from comp and we pass that number as array index.
const genCompchoices=() => {
    const options=["rock","paper","scissor"];
    const randIdx=Math.floor(Math.random() * 3);
    return options[randIdx];
}


//this function is used to see if game is a draw
const gameDraw=() =>{
msg_para.innerText="Game was Draw ! Play Again!";
msg_para.style.backgroundColor="#081b31";
}

//This works as button for user ,after user click on any of the 3 option the playgame function will run
choices.forEach((choice)=>{
    choice.addEventListener("click",() => {
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});






//This is Main Logic Where userchoice and compchoice met together and the winner is decided.
const playGame = (userChoices) => {

const compChoices=genCompchoices();
 
//Game Draw condition
if(userChoices === compChoices){
   gameDraw();
}else{
    let userWin=true;
   
    if(userChoices === "rock"){
       userWin=compChoices==="paper" ? false : true; 
    }
    else if(userChoices === "paper"){
       userWin=compChoices==="scissor" ? false :true;
    }

    // (userChoices === "scissor")
    else{
       userWin=compChoices=== "rock" ? false : true;
    }

    showWinner(userWin,userChoices,compChoices);
}
}


//This Function Displays the Winner and update the code
const showWinner=(userWin,userChoices,compChoices) =>{
    if(userWin){
        userScore++;
        user_score_para.innerText=userScore;

        msg_para.innerText=`You Won! Your ${userChoices} beats ${compChoices}`;
        msg_para.style.backgroundColor="green";
    }else{
        CompScore++;
        comp_score_para.innerText=CompScore;

        msg_para.innerText=`You Lose! ${compChoices} beats your ${userChoices}`;
        msg_para.style.backgroundColor="red";
    }
}


