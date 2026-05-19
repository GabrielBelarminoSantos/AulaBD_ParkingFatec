import '../css-entry.js';
import { supabase } from '../lib/supabase.js';
import { verificarAutenticacao, getPerfilAtual } from '../lib/auth.js';
import { erro } from '../lib/alerts.js';
import { montarLayout } from '../ui/layout.js';

const lista = document.querySelector('#lista-veiculos-cliente');

function renderVeiculos(veiculos) {
  if (!veiculos.length) {
    lista.innerHTML = '<p class="text-sm text-slate-500 dark:text-slate-400">Nenhum veículo vinculado ao seu cadastro.</p>';
    return;
  }

  lista.innerHTML = veiculos.map((veiculo) => `
    <article class="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
      <strong class="text-slate-900 dark:text-white">${veiculo.placa}</strong>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">${veiculo.marcas?.nome || '-'} ${veiculo.modelos?.nome || ''}</p>
      <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${veiculo.ativo ? 'Ativo' : 'Inativo'}</p>
    </article>
  `).join('');
}

async function carregarVeiculos(perfil) {
  const { data: cliente, error: erroCliente } = await supabase
    .from('clientes')
    .select('id')
    .eq('user_id', perfil.user_id)
    .single();

  if (erroCliente) throw erroCliente;

  const { data, error } = await supabase
    .from('veiculos')
    .select('id, placa, ativo, marcas(nome), modelos(nome)')
    .eq('cliente_id', cliente.id)
    .order('placa', { ascending: true });

  if (error) throw error;
  renderVeiculos(data || []);
}

async function iniciar() {
  try {
    await verificarAutenticacao();
    const perfil = await getPerfilAtual();
    montarLayout(perfil);
    await carregarVeiculos(perfil);
  } catch (error) {
    erro('Erro ao carregar área do cliente', error);
  }
}

iniciar();
