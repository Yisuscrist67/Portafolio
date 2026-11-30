// Intro: el ojo aparece, parpadea, se voltea, escribe "Chris Vivas" y se va al logo
const partirEnLetras = (el) => {
  const texto = el.textContent;
  el.setAttribute('aria-label', texto);
  el.innerHTML = [...texto]
    .map((l, i) => `<span class="letra" aria-hidden="true" style="--i:${i}">${l === ' ' ? '&nbsp;' : l}</span>`)
    .join('');
};

const espera = (ms) => new Promise((listo) => setTimeout(listo, ms));

async function intro() {
  const raiz = document.documentElement;
  if (!raiz.classList.contains('con-intro')) return;

  const capa = document.getElementById('intro');
  const ojo = document.getElementById('ojo');
  const resto = document.getElementById('introResto');
  const logo = document.querySelector('.logo');

  partirEnLetras(resto);
  partirEnLetras(logo);
  logo.classList.add('listo');

  await espera(550);              // aparece el ojo (pop)
  ojo.classList.add('parpadea');  // dos parpadeos rápidos
  await espera(400);
  ojo.classList.add('voltea');    // gira como moneda
  await espera(250);
  resto.classList.add('escribe'); // a mitad del giro se empieza a escribir el nombre
  await espera(1200);             // pausa para leer "Chris Vivas"
  capa.classList.add('baja');     // las letras del centro caen
  await espera(150);
  logo.classList.add('sube');     // las del logo suben
  await espera(700);
  capa.classList.add('fuera');    // se desvanece el fondo
  await espera(500);

  capa.remove();
  raiz.classList.remove('con-intro');
  sessionStorage.setItem('introVisto', '1');
}

intro();