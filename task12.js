// Haydovchilik guvohnomasi tekshirish



function haydovchi(str){
    let parts = str.split(",");

    let yosh = parseInt(parts[0].split("=")[1].trim());
    let tur = parts[1].split("=")[1].trim().replace(/"/g, "");

    console.log(yosh);
    console.log(tur);
}

// alert(haydovchi(prompt("Yosh va turini kiriting (masalan, 'yosh = 20, tur = \"yengil\"'): ")));
