// Xarid Summasiga Diskont Qo'llash

function discount(text){
    let number = Number(text.match(/\d+\.?\d*/)[0]);
    if (number > 500000) {
        return "Chegirma: "+number * 0.1 + ", " +"To'lov: "+number * 0.9 + " so'm";
    } else {
        return number + " so'm";
    }
}

// alert(discount(prompt("Xarid summasini kiriting: ")));