// Dollardan so'mga konvertatsiya

function dollarToSom(dollar) {
    const rate = 10650;
    return "Kutilgan natija: " + dollar * rate + " so'm";
}

// console.log(dollarToSom(parseInt(prompt("Dollar miqdorini kiriting: "))));