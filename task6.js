// Perimetri: 16 sm, Yuz: 16 sm²
// Kvadratning Perimetri va Yuzini Hisoblash

function kvadrat(n){
    if(typeof n !== "number"){
        return "Iltimos, son kiriting.";
    }
    if(n <= 0){
        return "Iltimos, musbat son kiriting.";
    }
    let a;
    a = 4 * n;
    let b;
    b = n * n;
    return "Kvadratning Perimetri: " + a + " sm, Yuz: " + b + " sm²";
}

// alert(kvadrat(parseInt(prompt("Iltimos, kvadratning tomonini kiriting:"))));