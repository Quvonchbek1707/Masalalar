// Temperaturani Celsiusdan Fahrenheitga Aylantirish

function Selsiy(n){

    if (/\d/.test(n)) {
        // do nothing and continue
    }else {
        return "Valid input kiriting";
        }
    return "Kutilgan natija: " + n + "°C = " + (n * 9/5 + 32) + "°F";
}

// alert(Selsiy(parseInt(prompt("Iltimos, temperaturani Celsiusda kiriting:"))));
