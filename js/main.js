// main.js
import { iniciarContador }     from './contador.js';
import { iniciarCalculadora }  from './calculadora.js';
import { iniciarTema }         from './tema.js';

window.addEventListener('DOMContentLoaded', () => {
  iniciarContador();
  iniciarCalculadora();
  iniciarTema();
});