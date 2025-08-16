// Uchta son o'rtasida eng kattasini topish

function engKatta(text){
    let numbers = text.match(/\d+\.?\d*/g).map(Number);
    return "Eng katta son: "  + Math.max(...numbers);
}

// alert(engKatta(prompt("Uchta son kiriting: ")));