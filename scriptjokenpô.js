const result = document.querySelector('.result');
const humanScore= document.querySelector('#ponto-humano');
const machineScore= document.querySelector('#ponto-maquina');

let humanScoreNumber = 0;
let machineScoreNumber = 0;

const playhuman = (humanChoice) => {
    playTheGame(humanChoice, playComputer());
}

const playComputer = () => {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

const playTheGame = (human, machine) => {
    console.log('humano: ' + human + " | maquina: " + machine);

    if (human === machine) {
        result.innerHTML = "Empate!";
    } else if (
        (human === 'rock' && machine === 'scissors') ||
        (human === 'paper' && machine === 'rock') ||
        (human === 'scissors' && machine === 'paper')
    ) {
        humanScoreNumber++;
        humanScore.innerHTML = humanScoreNumber;
        result.innerHTML = "Você Ganhou!";
    } else {
        machineScoreNumber++;
        machineScore.innerHTML = machineScoreNumber;
        result.innerHTML = "Você Perdeu para a Máquina!";
    }
}