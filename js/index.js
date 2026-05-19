import './css-entry.js';
import { verificarAutenticacao, redirecionarPorPerfil } from './lib/auth.js';
import { renderHeroicons } from './ui/icons.js';

async function iniciar() {
  renderHeroicons();

  try {
    const usuario = await verificarAutenticacao();
    if (usuario) await redirecionarPorPerfil();
  } catch (error) {
    const mensagem = document.querySelector('#mensagem-inicial');
    const linkLogin = document.querySelector('#link-login');
    if (mensagem) {
      mensagem.textContent = error?.message || 'Não foi possível carregar o acesso automaticamente.';
    }
    linkLogin?.classList.remove('hidden');
  }
}

iniciar();
