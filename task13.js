// Maoshni hisoblash


function maosh(text){
    let numbers = text.match(/\d+\.?\d*/g).map(Number);
    return numbers[0]*numbers[1] + " so'm"

}

// alert(maosh(prompt("Ish vaqti va soatbay narxni kiriting: ")))