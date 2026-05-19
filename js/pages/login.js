import '../css-entry.js';
import { login, redirecionarPorPerfil } from '../lib/auth.js';
import { erro, aviso } from '../lib/alerts.js';
import { renderHeroicons } from '../ui/icons.js';

const form = document.querySelector('#form-login');

renderHeroicons();

form?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const dados = new FormData(form);
  const email = String(dados.get('email') || '').trim();
  const senha = String(dados.get('senha') || '');

  if (!email || !senha) {
    await aviso('Campos obrigatórios', 'Informe o e-mail e a senha para entrar.');
    return;
  }

  try {
    await login(email, senha);
    await redirecionarPorPerfil();
  } catch (error) {
    erro('Erro ao entrar', error);
  }
});
