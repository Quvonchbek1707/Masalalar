// Sonlarni taqqoslash

function taqqosla(text){
    let numbers = text.match(/\d+\.?\d*/g).map(Number);
    if (numbers[0] > numbers[1]) {
        return numbers[0] + " katta " + numbers[1] + " dan";
    } else if (numbers[0] < numbers[1]) {
        return numbers[1] + " katta " + numbers[0] + " dan";
    } else {
        return "ikkala son teng";
    }
}

// alert(taqqosla(prompt("Ikkita son kiriting: ")));