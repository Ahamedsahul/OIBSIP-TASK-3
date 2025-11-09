document.getElementById("convertBtn").addEventListener("click", convertTemp);

function convertTemp() {
    let tempValue = parseFloat(document.getElementById("tempInput").value);
    let unit = document.getElementById("unitSelect").value;
    let result = document.querySelector(".result");

    if (isNaN(tempValue)) {
        result.innerHTML = "Please enter a valid number!";
        return;
    }

    let c, f, k;

    if (unit === "celsius") {
        c = tempValue;
        f = (c * 9/5) + 32;
        k = c + 273.15;
    }
    else if (unit === "fahrenheit") {
        f = tempValue;
        c = (f - 32) * 5/9;
        k = c + 273.15;
    }
    else if (unit === "kelvin") {
        k = tempValue;
        c = k - 273.15;
        f = (c * 9/5) + 32;
    }

    result.innerHTML = `
        Celsius: ${c.toFixed(2)} °C <br>
        Fahrenheit: ${f.toFixed(2)} °F <br>
        Kelvin: ${k.toFixed(2)} K
    `;
}
