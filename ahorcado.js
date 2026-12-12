// palabras puestas y la pista xd
const palabras = [
  { palabra: 'JAVASCRIPT', pista: 'Lenguaje de la web' },
  { palabra: 'NAVEGADOR',  pista: 'Chrome, Firefox o Edge' },
  { palabra: 'TECLADO',  pista: 'Sirve para escribir' },
  { palabra: 'ELEFANTE', pista: 'Animal con trompa' },
  { palabra: 'GUITARRA',  pista: 'Instrumento de cuerdas' },
  { palabra: 'CHOCOLATE', pista: 'Dulce hecho de cacao' },
  { palabra: 'MAZATLAN', pista: 'Puerto de Sinaloa' },
  { palabra: 'DINOSAURIO', pista: 'animal prehistorico' },
  { palabra: 'CABALLO', pista: 'animal que se monta' },
  { palabra: 'CUADRADO',  pista: 'figura geometrica basica' }
];
const MAX_ERRORES = 6;
const letras = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
// todas las palabras y sus pistas, hay un maximo de 6 erroees 

// Elementos del DOM | el queryselector solo hagarra uno y el queryselectorall haagarra todo
const elPista = document.querySelector('#pista'); // muuestra la pista
const elPalabra = document.querySelector('#palabra'); // muestra la palabra w
const elTeclado = document.querySelector('#teclado');
const elErrores = document.querySelector('#errores'); // a que no adivinas que hace este 
const elMensaje = document.querySelector('#mensaje');
const botonReiniciar = document.querySelector('#btn-reiniciar'); // otra vez
const partesMuneco = document.querySelectorAll('.muneco');   // las 6 partes

// Son las variables que cambian mientras juegas, la palabra actual, las letras que ya adivinaste, cuantos errores llevas y si la partida ya termino
let secreta = '';
let acertadas = [];
let errores = 0;
let terminado = false;

// aqui reinicia todo ya que aqui inicia xddd, busca una palabra nueva con su pista nueva, reinicia los erores, las letras acertadas y tambien quita todo el muñequito 
function iniciar() {
  const elegida = palabras[Math.floor(Math.random() * palabras.length)];
  secreta = elegida.palabra;
  acertadas = [];
  errores = 0;
  terminado = false;

  elPista.textContent = elegida.pista;
  elErrores.textContent = errores;
  elMensaje.textContent = '';
  partesMuneco.forEach(p => p.classList.remove('visible'));   // esto oculta el monito hasta que te equivocas 

  crearTeclado();
  dibujarPalabra();
}

// Crea un boton por cada letra
function crearTeclado() {
  elTeclado.innerHTML = '';
  for (const letra of letras) {
    const boton = document.createElement('button');
    boton.textContent = letra;
    boton.dataset.letra = letra;
    boton.addEventListener('click', () => elegirLetra(letra, boton));
    elTeclado.appendChild(boton);
  }
}

// Muestra la palabra con guiones bajos en las letras no adivinadas
function dibujarPalabra() {
  let texto = '';
  for (const letra of secreta) {
    texto += acertadas.includes(letra) ? letra + ' ' : '_ ';
  }
  elPalabra.textContent = texto.trim();
}


function elegirLetra(letra, boton) {
  if (terminado) return;
  boton.disabled = true;

  if (secreta.includes(letra)) {
    boton.classList.add('acierto');
    acertadas.push(letra);
    dibujarPalabra();
    // aqui pregunta si estan todas las letritas
    if ([...secreta].every(l => acertadas.includes(l))) {
      terminar(' ¡Ganaste! YIIPI');
    }
  } else {
    boton.classList.add('fallo');
    partesMuneco[errores].classList.add('visible');   // aparece una parte mas
    errores++;
    elErrores.textContent = errores;
    if (errores === MAX_ERRORES) {
      elPalabra.textContent = [...secreta].join(' ');   // revelar la palabra
      terminar(' Perdiste. Era: ' + secreta);
    }
  }
}

// esto termina declara el final del programa, no te deja presionar las letras, te muestra el mensaje de derrota o de victoria dpendiendo si ganaste o perdiste
function terminar(texto) {
  terminado = true;
  elMensaje.textContent = texto;
  // Desactivar todas las teclas que no se usaron
  elTeclado.querySelectorAll('button').forEach(b => b.disabled = true);
}

// reconoce cualquier tecla que hayas presionado y la busca entre las letras y si es que oesta le hace click, si ya se uso la letra no hace nada
document.addEventListener('keydown', function (evento) {
  const letra = evento.key.toUpperCase();
  const boton = elTeclado.querySelector('[data-letra="' + letra + '"]');
  if (boton && !boton.disabled) boton.click();
});

// boton de reiniciar
botonReiniciar.addEventListener('click', iniciar);
iniciar();
