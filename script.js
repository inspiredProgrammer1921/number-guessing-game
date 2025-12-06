Math.floor(Math.random() * 20 + 1);

const randomNumber = Math.floor(Math.random() * 20 + 1);

const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const message = document.getElementById('message');

submitBtn.addEventListener('click' , ()=>{
    const userGuess = Number(guessInput.value);

    if(userGuess < randomNumber){
        message.textContent = "Too Low!";
    } else if (userGuess > randomNumber){
        message.textContent = "Too Hight!";
    } else {
        message.textContent = "Correct! You Win!";
    }
});