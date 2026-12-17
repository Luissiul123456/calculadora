// Referencias a elementos del DOM
const pantalla = document.getElementById("pantalla");
const operacionPrevia = document.getElementById("operacion-previa");
const botonesNumero = document.querySelectorAll(".btn-numero");
const botonesOperador = document.querySelectorAll(".btn-operador");
const btnResultado = document.getElementById("btn-resultado");
const btnLimpiar = document.getElementById("btn-limpiar");

// Variables de estado de la calculadora
let valorActual = "0";
let valorAnterior = "";
let operadorActual = null;
let reiniciarPantalla = false;

// Mapeo de símbolos visuales para mostrar operaciones
const simbolos = { "+": "+", "-": "−", "*": "×", "/": "÷" };

function actualizarPantalla(textoSuperior = "") {
  pantalla.value = valorActual;
  if (textoSuperior !== "") {
    operacionPrevia.textContent = textoSuperior;
  } else if (operadorActual && valorAnterior !== "") {
    operacionPrevia.textContent = `${valorAnterior} ${simbolos[operadorActual]}`;
  } else {
    operacionPrevia.textContent = "";
  }
}

function agregarNumero(digito) {
  if (valorActual === "Error" || reiniciarPantalla) {
    valorActual = digito === "." ? "0." : digito;
    reiniciarPantalla = false;
    actualizarPantalla();
    return;
  }
  if (digito === "." && valorActual.includes(".")) return;
  if (valorActual === "0" && digito !== ".") {
    valorActual = digito;
  } else {
    valorActual += digito;
  }
  actualizarPantalla();
}

function seleccionarOperador(operador) {
  if (valorActual === "Error") return;
  if (operadorActual !== null && !reiniciarPantalla) {
    calcularResultado();
    if (valorActual === "Error") return;
  }
  valorAnterior = valorActual;
  operadorActual = operador;
  reiniciarPantalla = true;
  actualizarPantalla();
}

function calcularResultado() {
  if (operadorActual === null || valorAnterior === "") return;

  const num1 = parseFloat(valorAnterior);
  const num2 = parseFloat(valorActual);
  const expresion = `${valorAnterior} ${simbolos[operadorActual]} ${valorActual} =`;
  let resultado;

  switch (operadorActual) {
    case "+":
      resultado = num1 + num2;
      break;
    case "-":
      resultado = num1 - num2;
      break;
    case "*":
      resultado = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        valorActual = "Error";
        valorAnterior = "";
        operadorActual = null;
        reiniciarPantalla = true;
        actualizarPantalla(expresion);
        return;
      }
      resultado = num1 / num2;
      break;
    default:
      return;
  }

  valorActual = String(Number(resultado.toFixed(10)));
  valorAnterior = "";
  operadorActual = null;
  reiniciarPantalla = true;
  actualizarPantalla(expresion);
}

function limpiarCalculadora() {
  valorActual = "0";
  valorAnterior = "";
  operadorActual = null;
  reiniciarPantalla = false;
  actualizarPantalla();
}

// Asignación de eventos clic a los botones
botonesNumero.forEach((boton) => {
  boton.addEventListener("click", () => agregarNumero(boton.dataset.numero));
});

botonesOperador.forEach((boton) => {
  boton.addEventListener("click", () => seleccionarOperador(boton.dataset.operador));
});

btnResultado.addEventListener("click", calcularResultado);
btnLimpiar.addEventListener("click", limpiarCalculadora);
