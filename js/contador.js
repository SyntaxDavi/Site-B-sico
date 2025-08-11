// contador.js
export function iniciarContador() {
    const botao = document.getElementById('botao-incrementar');
    const botao2 = document.getElementById('botao-decrementar');
    const limpar = document.getElementById('botao-limpar');
    const spanValor = document.getElementById('valor');
  
    let contador = 0;
    function atualizarDisplayContador() {
      spanValor.textContent = contador;
    }
  
    botao.addEventListener('click', () => {
      contador += 1;
      atualizarDisplayContador();
      console.log(contador);
    });
  
    botao2.addEventListener('click', () => {
      contador -= 1;
      atualizarDisplayContador();
      console.log(contador);
    });

    limpar.addEventListener('click', () => {
        contador = 0;
        atualizarDisplayContador();
        console.log(contador);
      });
  
    atualizarDisplayContador();
  }