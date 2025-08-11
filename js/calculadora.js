export function iniciarCalculadora() {

    const display = document.getElementById('display');
    let primeiroOperando = '';
    let segundoOperando = '';
    let operacao = null;
    let resultado = null;
    let aguardandoSegundo = false;
  
    document.querySelectorAll('.tecla').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = btn.getAttribute('data-valor');
        const op = btn.getAttribute('data-operacao');
  
        if (v !== null) {
          if (!aguardandoSegundo) {
            primeiroOperando += v;
            display.value = primeiroOperando;
          } else {
            segundoOperando += v;
            display.value = segundoOperando;
          }
        } else if (op) {
          operacao = op;
          aguardandoSegundo = true;
        } else if (btn.id === 'igual') {
          const a = parseFloat(primeiroOperando);
          const b = parseFloat(segundoOperando);
          switch (operacao) {
            case '+': resultado = a + b; break;
            case '-': resultado = a - b; break;
            case '*': resultado = a * b; break;
            case '/': resultado = b !== 0 ? a / b : 'Erro'; break;
          }
          display.value = resultado;
          primeiroOperando = resultado.toString();
          segundoOperando = '';
          aguardandoSegundo = false;
          operacao = null;
        } else if (btn.id === 'limpar') {
          primeiroOperando = '';
          segundoOperando = '';
          operacao = null;
          aguardandoSegundo = false;
          display.value = '';
        }
      });
    });
  }