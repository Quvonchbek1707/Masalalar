// Internet tezligini baholash

function internet(n){
    if(n<50){
        alert("Internet sekin")
    }else if(n>=50 && n<=100){
        alert("Internet o'rtacha")
    }else{
        alert("Internet juda tez")
    }
}

// internet(prompt(parseInt("Internet tezligini kiriting: ")))