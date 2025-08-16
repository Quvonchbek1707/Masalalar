// Kiritilgan qiymatning data typeni aniqlash

function typeData(anyValue){
    if (typeof anyValue === "number") {
        return "Kiritilgan qiymat son";
    } else{
        return "Kiritilgan qiymat matn";
    }

}

// alert(typeData(prompt("Biror qiymat kiriting: ")));