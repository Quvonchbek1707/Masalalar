// Sodda foiz stavkasini hisoblash

function foiz(text){
    let numbers = text.match(/\d+\.?\d*/g).map(Number);
    let sum = numbers[0] * numbers[1] * numbers[2] * 0.01;
    return sum + " so'm";
}

// alert(foiz(prompt("Ikkita son kiriting: ")));