// Hayotiy yoshni aniqlash

function yoshHayotiy(n){
    if(typeof n !== "number"){
        return "Iltimos, son kiriting.";
    }
    if(n<18){
        return "Siz voyaga yetmagansiz.";
    }else{
        return "Siz voyaga yetgansiz.";
    }
}

// alert(yoshHayotiy(parseInt(prompt("Iltimos, yoshni kiriting:"))));