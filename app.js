function convertir() {
  const input = document.getElementById("celsius").value;
  const grado = parseFloat(input);

  if (isNaN(grado)) {
    document.getElementById("error").textContent = "Error ingresa un número.";
    document.getElementById("resultado").textContent = "";
    return;
  }

  document.getElementById("error").textContent = "";

  const fahrenheit = (grado * 9) / 5 + 32;
  const kelvin = grado + 273.15;

  document.getElementById("resultado").innerHTML =
    ` ${grado} Celsius equivalen a:<br>
      ${fahrenheit.toFixed(2)} Fahrenheit<br>
      ${kelvin.toFixed(2)} Kelvin`;
}
