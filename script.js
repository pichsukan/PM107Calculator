let currentInput = "";
const expressionDiv = document.getElementById('expression');
const resultDiv = document.getElementById('result');

function append(value) {
    if (currentInput === "0" && value !== ".") {
        currentInput = "";
    }
    currentInput += value;
    updateDisplay();
}

function clearAll() {
    currentInput = "0";
    resultDiv.innerText = "";
    updateDisplay();
}

function updateDisplay() {
    expressionDiv.innerText = currentInput;
}

function calculate() {
    try {
        let calcStr = currentInput
            .replace(/sin\(/g, 'Math.sin(')
            .replace(/cos\(/g, 'Math.cos(')
            .replace(/tan\(/g, 'Math.tan(')
            .replace(/asin\(/g, 'Math.asin(')
            .replace(/acos\(/g, 'Math.acos(')
            .replace(/atan\(/g, 'Math.atan(')
            .replace(/log\(/g, 'Math.log10(')
            .replace(/√\(/g, 'Math.sqrt(')
            .replace(/π/g, 'Math.PI')
            .replace(/e/g, 'Math.E')
            .replace(/\^/g, '**'); 

        let result = new Function('return ' + calcStr)();

        if(result % 1 !== 0) result = result.toFixed(4);
        
        resultDiv.innerText = "= " + result;
    } catch (e) {
        resultDiv.innerText = "Error";
    }
}

function openHistory() {
    alert("ระบบประวัติการคำนวณ (รอดำเนินการสร้าง)");
}

const soundList = ['sound.wav', 'sound2.wav'];

const audioObjects = soundList.map(file => new Audio(file));

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * audioObjects.length);
        const randomSound = audioObjects[randomIndex];

        randomSound.currentTime = 0; 
        randomSound.play();
    });
});