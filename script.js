// Gerador de Senhas
// Projeto em HTML, CSS e JavaScript: gera senhas aleatórias
// com tamanho e tipos de caracteres configuráveis.

const campoSenha = document.getElementById("senha");
const botaoGerar = document.getElementById("gerar");
const botaoCopiar = document.getElementById("copiar");
const mensagem = document.getElementById("mensagem");
const campoTamanho = document.getElementById("tamanho");
const valorTamanho = document.getElementById("valor-tamanho");

const maiusculas = document.getElementById("maiusculas");
const minusculas = document.getElementById("minusculas");
const numeros = document.getElementById("numeros");
const simbolos = document.getElementById("simbolos");

// Atualiza o número exibido ao mover o controle de tamanho
campoTamanho.addEventListener("input", () => {
  valorTamanho.textContent = campoTamanho.value;
});

function gerarSenha() {
  let caracteres = "";

  if (maiusculas.checked) caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (minusculas.checked) caracteres += "abcdefghijklmnopqrstuvwxyz";
  if (numeros.checked) caracteres += "0123456789";
  if (simbolos.checked) caracteres += "!@#$%^&*()_+-=[]{};:,.<>?";

  if (caracteres === "") {
    mensagem.textContent = "Selecione pelo menos um tipo de caractere.";
    mensagem.style.color = "#c62828";
    campoSenha.value = "";
    return;
  }

  const tamanho = Number(campoTamanho.value);
  let senha = "";

  for (let i = 0; i < tamanho; i++) {
    const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
    senha += caracteres[indiceAleatorio];
  }

  campoSenha.value = senha;
  mensagem.textContent = "";
}

botaoGerar.addEventListener("click", gerarSenha);

botaoCopiar.addEventListener("click", async () => {
  if (campoSenha.value === "") {
    mensagem.textContent = "Gere uma senha primeiro.";
    mensagem.style.color = "#c62828";
    return;
  }

  try {
    await navigator.clipboard.writeText(campoSenha.value);
    mensagem.textContent = "Senha copiada!";
    mensagem.style.color = "#2e7d32";
  } catch (erro) {
    campoSenha.select();
    mensagem.textContent = "Selecione e copie manualmente (Ctrl+C).";
    mensagem.style.color = "#c62828";
  }
});

// Gera uma senha ao abrir a página
gerarSenha();
