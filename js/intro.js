// Intro: el nombre aparece al centro, sus letras bajan y suben en el logo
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
  const nombre = document.getElementById('introNombre');
  const logo = document.querySelector('.logo');

  partirEnLetras(nombre);
  partirEnLetras(logo);
  logo.classList.add('listo');

  await espera(900);            // pop + pausa para que se lea el nombre
  capa.classList.add('baja');   // las letras del centro caen
  await espera(150);
  logo.classList.add('sube');   // las del logo suben
  await espera(700);
  capa.classList.add('fuera');  // se desvanece el fondo
  await espera(500);

  capa.remove();
  raiz.classList.remove('con-intro');
  sessionStorage.setItem('introVisto', '1');
}

intro();