function curtir(botao) {
  const contador = botao.querySelector("span");
  let valorAtual = parseInt(contador.textContent);
  contador.textContent = valorAtual + 1;
}
