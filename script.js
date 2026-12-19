const frases = [
  "Hello! I am Kerly, a software engineering student.",
  "I have experience with project management.",
  "I am building my portfolio, one project at a time.",
];

const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

let indice = 0;

botao.addEventListener("click", function () {
  mensagem.textContent = frases[indice];
  indice = (indice + 1) % frases.length;
});
