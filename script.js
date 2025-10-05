// Carta
const text = `
Gracias por entenderme siempre aunque no sea fácil  
te amo con toda mi alma y quiero que sepas que haré todo bien para estar contigo y darte todo lo que mereces  
quiero que siempre seas feliz que sonrías cada día y que nunca te falte paz en tu corazón  
estás en todas partes en cada canción en cada recuerdo en cada pensamiento que tengo  
siempre estoy pensando en ti en nosotros en lo que podemos construir juntos  
prometo esforzarme aprender de mis errores y cuidar lo que tenemos  
gracias por ser como eres por tu paciencia y por enseñarme a ser mejor  
eres mi inspiración mi alegría y mi calma  
con todo mi amor Gael
`;

let index = 0;
const letterElement = document.getElementById('letter');

function typeLetter() {
  if (index < text.length) {
    letterElement.textContent += text[index];
    index++;
    setTimeout(typeLetter, 40)
  }
}

typeLetter();

// Generar corazones y flores
function createShape(className) {
  const shape = document.createElement('div')
  shape.classList.add(className)
  shape.style.left = Math.random() * 100 + 'vw'
  const size = 10 + Math.random() * 20
  shape.style.width = size + 'px'
  shape.style.height = size + 'px'
  shape.style.animationDuration = (5 + Math.random() * 5) + 's'
  document.querySelector('.' + className + 's').appendChild(shape)
  setTimeout(() => {
    shape.remove()
  }, 10000)
}

setInterval(() => {
  createShape('heart')
  createShape('flower')
}, 500)