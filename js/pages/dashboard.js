import '../css-entry.js';
import { supabase } from '../lib/supabase.js';
import { verificarAutenticacao, getPerfilAtual } from '../lib/auth.js';
import { erro } from '../lib/alerts.js';
import { heroicon, renderHeroicons } from '../ui/icons.js';
import { montarLayout } from '../ui/layout.js';
import { formatarDataHora, periodoDiaAtual } from '../utils/formatters.js';

const cardsDashboard = document.querySelector('#cards-dashboard');
const tabelaRecentes = document.querySelector('#tabela-recentes');

async function contar(tabela, aplicarFiltro) {
  let query = supabase.from(tabela).select('id', { count: 'exact', head: true });
  query = aplicarFiltro ? aplicarFiltro(query) : query;
  const { count, error } = await query;
  if (error) throw error;
  return count || 0;
}

function card({ titulo, valor, icon, classe }) {
  return `
    <article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm font-medium text-slate-600 dark:text-slate-300">${titulo}</p>
          <strong class="mt-2 block text-3xl font-bold text-slate-900 dark:text-white">${valor}</strong>
        </div>
        <div class="rounded-lg p-3 text-white ${classe}">${heroicon(icon, 'h-7 w-7')}</div>
      </div>
    </article>
  `;
}

function renderRecentes(registros) {
  if (!registros.length) {
    tabelaRecentes.innerHTML = '<tr><td class="table-cell text-center text-slate-500" colspan="5">Não há movimentações recentes.</td></tr>';
    return;
  }

  tabelaRecentes.innerHTML = registros.map((movimentacao) => {
    const veiculo = movimentacao.veiculos;
    return `
      <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/60">
        <td class="table-cell font-semibold">${veiculo?.placa || '-'}</td>
        <td class="table-cell">${veiculo?.marcas?.nome || '-'} ${veiculo?.modelos?.nome || ''}</td>
        <td class="table-cell">${veiculo?.clientes?.nome || 'Avulso'}</td>
        <td class="table-cell">${formatarDataHora(movimentacao.data_hora_entrada)}</td>
        <td class="table-cell">
          <span class="rounded-full px-2 py-1 text-xs font-semibold ${movimentacao.status === 'aberta' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-700'}">${movimentacao.status}</span>
        </td>
      </tr>
    `;
  }).join('');
}

async function carregarDashboard() {
  const { inicio, fim } = periodoDiaAtual();
  const [veiculosPatio, mensalistasAtivos, entradasHoje, saidasHoje] = await Promise.all([
    contar('movimentacoes', (query) => query.eq('status', 'aberta')),
    contar('clientes', (query) => query.eq('ativo', true)),
    contar('movimentacoes', (query) => query.gte('data_hora_entrada', inicio).lte('data_hora_entrada', fim)),
    contar('movimentacoes', (query) => query.gte('data_hora_saida', inicio).lte('data_hora_saida', fim)),
  ]);

  cardsDashboard.innerHTML = [
    card({ titulo: 'Veículos no pátio', valor: veiculosPatio, icon: 'truck', classe: 'bg-purple-600' }),
    card({ titulo: 'Mensalistas ativos', valor: mensalistasAtivos, icon: 'users', classe: 'bg-emerald-600' }),
    card({ titulo: 'Entradas hoje', valor: entradasHoje, icon: 'arrow-down-circle', classe: 'bg-blue-600' }),
    card({ titulo: 'Saídas hoje', valor: saidasHoje, icon: 'arrow-up-circle', classe: 'bg-amber-600' }),
  ].join('');

  const { data, error } = await supabase
    .from('movimentacoes')
    .select('id, data_hora_entrada, status, veiculos(placa, marcas(nome), modelos(nome), clientes(nome))')
    .order('data_hora_entrada', { ascending: false })
    .limit(5);

  if (error) throw error;
  renderRecentes(data || []);
}

async function iniciar() {
  try {
    await verificarAutenticacao();
    const perfil = await getPerfilAtual();
    montarLayout(perfil);
    await carregarDashboard();
    renderHeroicons();
  } catch (error) {
    erro('Erro ao carregar dashboard', error);
  }
}

iniciar();
