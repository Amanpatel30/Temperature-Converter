function celsiusToFahrenheit(celsius){
    return ((celsius*1.8)+ 32).toFixed(1)
}

function fahrenheitToCelsius(fahrenheit){
    return ((fahrenheit-32)/1.8).toFixed(1)
}


function formatTemperature(value,unit){
    return `${value} ${unit.toUpperCase()}`
}


console.log(formatTemperature(77, 'f'));
console.log(formatTemperature(25, 'C'));

