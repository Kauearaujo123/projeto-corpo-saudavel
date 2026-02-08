// Aguarda o carregamento total da página
document.addEventListener("DOMContentLoaded", () => {
  console.log("Site carregado com sucesso!");

  animarScroll();
  botaoTopo();
  calcularIMC();
});

// ==========================
// ANIMAÇÃO AO ROLAR A PÁGINA
// ==========================
function animarScroll() {
  const elementos = document.querySelectorAll(".animar");

  function verificarScroll() {
    const alturaTela = window.innerHeight * 0.85;

    elementos.forEach(el => {
      const distanciaTopo = el.getBoundingClientRect().top;

      if (distanciaTopo < alturaTela) {
        el.classList.add("ativo");
      }
    });
  }

  window.addEventListener("scroll", verificarScroll);
  verificarScroll();
}

// ==========================
// BOTÃO VOLTAR AO TOPO
// ==========================
function botaoTopo() {
  const btn = document.getElementById("btn-topo");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// ==========================
// CALCULADORA DE IMC
// ==========================
function calcularIMC() {
  const form = document.getElementById("form-imc");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultado = document.getElementById("resultado-imc");

    if (!peso || !altura) {
      resultado.innerText = "Preencha todos os campos corretamente.";
      return;
    }

    const imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 24.9) classificacao = "Peso normal";
    else if (imc < 29.9) classificacao = "Sobrepeso";
    else if (imc < 34.9) classificacao = "Obesidade Grau I";
    else if (imc < 39.9) classificacao = "Obesidade Grau II";
    else classificacao = "Obesidade Grau III";

    resultado.innerHTML = `
      Seu IMC é <strong>${imc.toFixed(2)}</strong><br>
      Classificação: <strong>${classificacao}</strong>
    `;
  });
}
