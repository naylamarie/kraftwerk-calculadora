/**
 * Lógica de la calculadora Kraftwerk / Casio FX.
 * Utiliza math.js para el procesamiento de expresiones científicas.
 */

math.config({ predictable: true });

const screen = document.querySelector(".lcd-content");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    /**
     * Resolución del valor de entrada.
     * Determina la acción según el texto del botón, su atributo data-val
     * o la etiqueta del contenedor padre (para botones decorativos).
     */
    const val =
      btn.innerText ||
      btn.getAttribute("data-val") ||
      (btn.parentElement.querySelector(".lbl-b, .lbl-y")
        ? btn.parentElement.querySelector(".lbl-b, .lbl-y").innerText
        : "");

    // Manejo de comandos globales
    if (val === "AC") {
      currentInput = "";
      screen.innerText = "0";
      return;
    }

    if (val === "C") {
      currentInput = currentInput.slice(0, -1);
      screen.innerText = currentInput || "0";
      return;
    }

    // Procesamiento y Evaluación
    if (val === "EXE" || val === "=") {
      try {
        /**
         * Normalización de la cadena de entrada:
         * Convierte símbolos visuales de la UI a sintaxis ejecutable por math.js.
         * Las funciones trig multiplican por pi/180 para convertir grados a radianes,
         * ya que math.js v12 no soporta la opción angles: "deg".
         */
        let evalString = currentInput
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/EXP/g, "e")
          .replace(/SIN/gi, "sin(pi/180*")
          .replace(/COS/gi, "cos(pi/180*")
          .replace(/TAN/gi, "tan(pi/180*")
          .replace(/LOG/gi, "log10(")
          .replace(/LN/gi, "log(")
          .replace(/\^/g, "^");

        // Balanceo automático de paréntesis para mejorar la UX
        const openParen = (evalString.match(/\(/g) || []).length;
        const closeParen = (evalString.match(/\)/g) || []).length;
        if (openParen > closeParen) {
          evalString += ")".repeat(openParen - closeParen);
        }

        const result = math.evaluate(evalString);
        currentInput = math.format(result, { precision: 10, upperExp: 10 });
        screen.innerText = currentInput;
      } catch (err) {
        screen.innerText = "ERROR";
        currentInput = "";
      }
    } else {
      /**
       * Filtro de seguridad: Evita que etiquetas decorativas largas (como "MODE" o "GOTO")
       * se añadan a la pantalla, permitiendo solo funciones científicas y paréntesis.
       */
      if (
        val.length > 5 &&
        !["SIN", "COS", "TAN", "LOG", "LN", "[( ---", "5 --- )]"].includes(val)
      )
        return;

      if (currentInput === "0") currentInput = "";

      // Mapeo de interfaz a símbolo
      if (val === "X-M") {
        currentInput += "^";
      } else if (val === "[( ---") {
        currentInput += "(";
      } else if (val === "5 --- )]") {
        currentInput += ")";
      } else {
        currentInput += val;
      }

      screen.innerText = currentInput;
    }
  });
});
