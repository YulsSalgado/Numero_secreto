const intentosMaximos = 3;
let numerosIntentados = [];

// número entre 1 y 10
const numeroSecreto = Math.floor(Math.random() * 10) + 1;

function juegoEsquema() {
  let contador = 0;

  while (contador < intentosMaximos) {
    let input = prompt("Por favor, ingresa tu número (1 al 10):");

    if (input === null) {
      alert("Juego cancelado. ¡Hasta pronto!");
      return;
    }

    let numeroUsuario = parseInt(input);

    if (isNaN(numeroUsuario)) {
      alert("Eso no es un número válido. Intenta de nuevo.");
      continue;
    }

    if (numeroUsuario < 1 || numeroUsuario > 10) {
      alert("Por favor, ingresa un número entre 1 y 10.");
      continue;
    }

    if (numerosIntentados.includes(numeroUsuario)) {
      alert("Ya intentaste ese número. Intenta con otro.");
      continue;
    }

    numerosIntentados.push(numeroUsuario);
    contador++;

    if (numeroUsuario === numeroSecreto) {
      alert("🎉 ¡Felicidades, adivinaste el número secreto!");
      return;
    } else {
      alert(
        `Número incorrecto.\nNúmeros intentados: ${numerosIntentados.join(", ")}\nTe quedan ${
          intentosMaximos - contador
        } intentos.`
      );
    }
  }

  alert(`Lo siento, has agotado tus intentos. El número secreto era: ${numeroSecreto}`);
  alert("Gracias por jugar 🙌");
}

// 👉 Aquí se espera al botón para iniciar el juego
document.getElementById("btn-jugar").addEventListener("click", function () {
  alert("¡Buena suerte! El juego comenzará ahora.");
  juegoEsquema();
});
