// tema.js
export function iniciarTema() {
    const botaoTema = document.getElementById('toggle-tema');
  
    function atualizarIconeTema() {
      const escuro = document.body.classList.contains('tema-escuro');
      botaoTema.textContent = escuro ? '🌞' : '🌙';
    }
  
    botaoTema.addEventListener('click', () => {
      document.body.classList.toggle('tema-escuro');
      atualizarIconeTema();
      const temaAtual = document.body.classList.contains('tema-escuro') ? 'escuro' : 'claro';
      localStorage.setItem('tema', temaAtual);
      
    });
  
    window.addEventListener('DOMContentLoaded', () => {
      const temaSalvo = localStorage.getItem('tema');
      if (temaSalvo === 'escuro') {
        document.body.classList.add('tema-escuro');
      }
      atualizarIconeTema();
    });
  }