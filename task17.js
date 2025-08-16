// O'rtacha qiymatni hisoblash

function ortacha(text){
    let numbers = text.match(/\d+\.?\d*/g).map(Number);
    let sum = numbers[0]+numbers[1]+numbers[2];
    return sum / 3;
}

// alert(ortacha(prompt("Ikkita son kiriting: ")));