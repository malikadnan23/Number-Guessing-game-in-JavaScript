const guessBtn = document.getElementById('guessBtn')
const guessInput = document.getElementById('guessInput')
const message = document.getElementById('message')
const attemptsText = document.getElementById('attempts')

const randomeNumber = Math.floor(Math.random() * 100) + 1

let attempts = 0

guessBtn.addEventListener('click', () => {
    const userGuess = Number(guessInput.value)

    if (!userGuess) {
        message.textContent = "Please enter a valid number"
        return;
    }
    attempts++
    attemptsText.textContent = `Attempts: ${attempts}`
    
    if (userGuess === randomeNumber) {
        message.textContent = `Correct! The number was ${randomeNumber}`
        guessBtn.disabled = true
    } else if(userGuess > randomeNumber){
        message.textContent = "Too High! Try Again"
    } else {
        message.textContent = "Too Low! Try Again"
    }
    guessInput.value = ""
})
