let randomNumber=parseInt(Math.random()*100+1)

const submit=document.querySelector('#subt')
const userInput=document.querySelector('#guessField')
const guessSlot=document.querySelector('.guesses')
const remaining=document.querySelector('.lastResult')
const lowOrHi=document.querySelector('.lowOrHi')
const startOver=document.querySelector('.resultParas')

const p=document.createElement('p')


let prevGuess=[]
let numGuess=1

let playGame=true

if(playGame)
{
  submit.addEventListener('click',function(e){
    e.preventDefault();
    const guess=parseInt(userInput.value);
    console.log(guess);
    validateGuess(guess);
  })
}

function validateGuess(guess)
{
//this method is used to chk if number is given right or wrong like number should not be an alphabet like a to z and also it should not exceed 100

if(isNaN(guess)){
  alert('Please enter a valid number')
}else if(guess<1){
  alert("please enter number greater than 1 non-negative number not allowed")
}else if(guess>100)
{
  alert("Please enter number below 100")
}else{
  prevGuess.push(guess);
  if(numGuess===10)
  {
    displayGuess(guess)
    displayMessage(`Game over.Random number was ${randomNumber}`)
    endGame()
  }
  else{
    displayGuess(guess)
    checkGuess(guess)
  }
}

}

function checkGuess(guess)
{
//chk if number is equal to random number,lower or higher
if(guess==randomNumber)
{
  displayMessage("Guessed Right!!")
}
else if(guess<randomNumber){
  displayMessage("Number is Too low ")
}else if(guess>randomNumber)
{
  displayMessage("Number is Too high")
}
}

function displayGuess(guess)
{
  //update values of userinput,prev arrary and no.of guesses

  userInput.value=''
  guessSlot.innerHTML+=`${guess}  `
  numGuess++;
  remaining.innerHTML=`${11-numGuess}`
}

function displayMessage(message)
{
//display msg about low or high

lowOrHi.innerHTML=`<h2>${message}</h2>`
}

function endGame()
{
  //endgame
   userInput.value=''
   userInput.setAttribute('disabled','')
   p.classList.add('button')
   p.innerHTML=`<h2 id="newGame">Start new game</h2>`
   startOver.appendChild(p)
   playGame=false
   newGame()

}

function newGame()
{
  //start game

  const newGameButton=document.querySelector('#newGame')
  newGameButton.addEventListener('click',function(e){
    randomNumber=parseInt(Math.random()*100+1)
    prevGuess=[]
    numGuess=1;
    guessSlot.innerHTML=''
    remaining.innerHTML=`${11-numGuess}`
    userInput.removeAttribute('disabled')
    startOver.removeChild(p)
   playGame=true;
  })
}






 