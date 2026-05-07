let difficulty = prompt("Choose Difficulty: Easy, Medium, Hard").toLowerCase();
let maxNumber; 
if (difficulty === "easy") {
    maxNumber=10;
} else if (difficulty === "medium") {
    maxNumber = 100;
} else if (difficulty === "hard") {
    maxNumber = 1000;
} else {
    alert("Difficulty not chosen, defaulting to medium.")
    maxNumber = 100;
}
const secretNumber = Math.floor(Math.random()*maxNumber) +1;
let guesses = [];
let guess;
let attempts = 1;
while (guess !== secretNumber) {
    guess = Number(prompt(`Guess a number between 1 and ${maxNumber} (Attempt ${attempts})`))

    if (guess === 9999) {
    alert(`CHEATCODE: The secret number is ${secretNumber}`);
} else if(guess < secretNumber) {
    alert("Too low!");
     attempts += 1
     guesses.push(guess);
} else if (guess > secretNumber) {
    alert("Too high!");
     attempts += 1
     guesses.push(guess);
} else  { alert(`You got it! The number was ${secretNumber}.`) 
    guesses.push(guess);
}


};
    



if (attempts === 1) {
    alert("WHAT!!! You got it in 1 guess!!!")
} else if (attempts <= 3) {
    alert(`Whoopie! You got it in ${attempts} guesses.`);
} else if (attempts <= 5) {
    alert(`Yay! You got it in ${attempts} guesses.`);
} else {
    alert(`Whomp whomp whaaaa. You got it in ${attempts} guesses`);
}

alert("Here is all of your guesses loser. Go back to loser town, " + guesses)