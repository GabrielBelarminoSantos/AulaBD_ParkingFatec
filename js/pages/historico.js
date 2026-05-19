import '../css-entry.js';
import { supabase } from '../lib/supabase.js';
import { verificarAutenticacao, getPerfilAtual } from '../lib/auth.js';
import { erro } from '../lib/alerts.js';
import { montarLayout } from '../ui/layout.js';
import { renderHeroicons } from '../ui/icons.js';
import { formatarDataHora, formatarMoeda, normalizarPlaca } from '../utils/formatters.js';

const tabela = document.querySelector('#tabela-historico');
const formFiltros = document.querySelector('#form-filtros');
const btnLimpar = document.querySelector('#btn-limpar');
const infoPaginacao = document.querySelector('#info-paginacao');
const btnAnterior = document.querySelector('#btn-anterior');
const btnProxima = document.querySelector('#btn-proxima');

const tamanhoPagina = 10;
let paginaAtual = 1;
let totalPaginas = 1;
let filtros = {};

function renderTabela(registros) {
  if (!registros.length) {
    tabela.innerHTML = '<tr><td class="table-cell text-center text-slate-500" colspan="7">Não há movimentações para os filtros atuais.</td></tr>';
    return;
  }

  tabela.innerHTML = registros.map((movimentacao) => {
    const veiculo = movimentacao.veiculos;
    return `
      <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/60">
        <td class="table-cell font-semibold">${veiculo?.placa || '-'}</td>
        <td class="table-cell">${veiculo?.marcas?.nome || '-'} ${veiculo?.modelos?.nome || ''}</td>
        <td class="table-cell">${veiculo?.clientes?.nome || 'Avulso'}</td>
        <td class="table-cell">${formatarDataHora(movimentacao.data_hora_entrada)}</td>
        <td class="table-cell">${formatarDataHora(movimentacao.data_hora_saida)}</td>
        <td class="table-cell">${formatarMoeda(movimentacao.valor_cobrado)}</td>
        <td class="table-cell">
          <span class="rounded-full px-2 py-1 text-xs font-semibold ${movimentacao.status === 'aberta' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-700'}">${movimentacao.status}</span>
        </td>
      </tr>
    `;
  }).join('');
}

function aplicarFiltros(query) {
  if (filtros.status) query = query.eq('status', filtros.status);
  if (filtros.dataInicio) query = query.gte('data_hora_entrada', `${filtros.dataInicio}T00:00:00`);
  if (filtros.dataFim) query = query.lte('data_hora_entrada', `${filtros.dataFim}T23:59:59`);
  if (filtros.placa) query = query.ilike('veiculos.placa', `%${filtros.placa}%`);
  return query;
}

async function carregarHistorico() {
  const inicio = (paginaAtual - 1) * tamanhoPagina;
  const fim = inicio + tamanhoPagina - 1;

  let query = supabase
    .from('movimentacoes')
    .select('id, data_hora_entrada, data_hora_saida, valor_cobrado, status, veiculos!inner(placa, marcas(nome), modelos(nome), clientes(nome))', { count: 'exact' })
    .order('data_hora_entrada', { ascending: false })
    .range(inicio, fim);

  query = aplicarFiltros(query);

  const { data, error, count } = await query;
  if (error) throw error;

  totalPaginas = Math.max(1, Math.ceil((count || 0) / tamanhoPagina));
  renderTabela(data || []);
  infoPaginacao.textContent = `Página ${paginaAtual} de ${totalPaginas}`;
  btnAnterior.disabled = paginaAtual <= 1;
  btnProxima.disabled = paginaAtual >= totalPaginas;
}

formFiltros?.addEventListener('submit', async (event) => {
  event.preventDefault();
  filtros = {
    placa: normalizarPlaca(document.querySelector('#filtro-placa').value),
    dataInicio: document.querySelector('#filtro-inicio').value,
    dataFim: document.querySelector('#filtro-fim').value,
    status: document.querySelector('#filtro-status').value,
  };
  paginaAtual = 1;
  try {
    await carregarHistorico();
  } catch (error) {
    erro('Erro ao carregar histórico', error);
  }
});

btnLimpar?.addEventListener('click', async () => {
  formFiltros.reset();
  filtros = {};
  paginaAtual = 1;
  try {
    await carregarHistorico();
  } catch (error) {
    erro('Erro ao limpar filtros', error);
  }
});

btnAnterior?.addEventListener('click', async () => {
  if (paginaAtual <= 1) return;
  paginaAtual -= 1;
  try {
    await carregarHistorico();
  } catch (error) {
    erro('Erro ao carregar histórico', error);
  }
});

btnProxima?.addEventListener('click', async () => {
  if (paginaAtual >= totalPaginas) return;
  paginaAtual += 1;
  try {
    await carregarHistorico();
  } catch (error) {
    erro('Erro ao carregar histórico', error);
  }
});

async function iniciar() {
  try {
    await verificarAutenticacao();
    const perfil = await getPerfilAtual();
    montarLayout(perfil);
    await carregarHistorico();
    renderHeroicons();
  } catch (error) {
    erro('Erro ao carregar histórico', error);
  }
}

iniciar();
