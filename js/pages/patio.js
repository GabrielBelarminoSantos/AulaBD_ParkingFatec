import '../css-entry.js';
import { supabase } from '../lib/supabase.js';
import { verificarAutenticacao, getPerfilAtual } from '../lib/auth.js';
import { erro } from '../lib/alerts.js';
import { montarLayout } from '../ui/layout.js';
import { renderHeroicons } from '../ui/icons.js';
import { formatarDataHora } from '../utils/formatters.js';

const tabela = document.querySelector('#tabela-patio');
const infoPaginacao = document.querySelector('#info-paginacao');
const btnAnterior = document.querySelector('#btn-anterior');
const btnProxima = document.querySelector('#btn-proxima');
const btnAtualizar = document.querySelector('#btn-atualizar');

const tamanhoPagina = 10;
let paginaAtual = 1;
let totalPaginas = 1;

function renderTabela(registros) {
  if (!registros.length) {
    tabela.innerHTML = '<tr><td class="table-cell text-center text-slate-500" colspan="6">Não há veículos no pátio.</td></tr>';
    return;
  }

  tabela.innerHTML = registros.map((movimentacao) => {
    const veiculo = movimentacao.veiculos;
    return `
      <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/60">
        <td class="table-cell font-semibold">${veiculo?.placa || '-'}</td>
        <td class="table-cell">${veiculo?.marcas?.nome || '-'}</td>
        <td class="table-cell">${veiculo?.modelos?.nome || '-'}</td>
        <td class="table-cell">${veiculo?.clientes?.nome || 'Avulso'}</td>
        <td class="table-cell">${veiculo?.tipo_cliente || '-'}</td>
        <td class="table-cell">${formatarDataHora(movimentacao.data_hora_entrada)}</td>
      </tr>
    `;
  }).join('');
}

async function carregarPatio() {
  const inicio = (paginaAtual - 1) * tamanhoPagina;
  const fim = inicio + tamanhoPagina - 1;

  const { data, error, count } = await supabase
    .from('movimentacoes')
    .select('id, data_hora_entrada, veiculos(placa, tipo_cliente, marcas(nome), modelos(nome), clientes(nome))', { count: 'exact' })
    .eq('status', 'aberta')
    .order('data_hora_entrada', { ascending: true })
    .range(inicio, fim);

  if (error) throw error;

  totalPaginas = Math.max(1, Math.ceil((count || 0) / tamanhoPagina));
  renderTabela(data || []);
  infoPaginacao.textContent = `Página ${paginaAtual} de ${totalPaginas}`;
  btnAnterior.disabled = paginaAtual <= 1;
  btnProxima.disabled = paginaAtual >= totalPaginas;
}

btnAnterior?.addEventListener('click', async () => {
  if (paginaAtual <= 1) return;
  paginaAtual -= 1;
  try {
    await carregarPatio();
  } catch (error) {
    erro('Erro ao carregar pátio', error);
  }
});

btnProxima?.addEventListener('click', async () => {
  if (paginaAtual >= totalPaginas) return;
  paginaAtual += 1;
  try {
    await carregarPatio();
  } catch (error) {
    erro('Erro ao carregar pátio', error);
  }
});

btnAtualizar?.addEventListener('click', async () => {
  try {
    await carregarPatio();
  } catch (error) {
    erro('Erro ao atualizar pátio', error);
  }
});

async function iniciar() {
  try {
    await verificarAutenticacao();
    const perfil = await getPerfilAtual();
    montarLayout(perfil);
    await carregarPatio();
    renderHeroicons();
  } catch (error) {
    erro('Erro ao carregar pátio', error);
  }
}

iniciar();
