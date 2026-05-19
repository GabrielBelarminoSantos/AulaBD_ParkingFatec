import '../css-entry.js';
import { supabase } from '../lib/supabase.js';
import { verificarAutenticacao, getPerfilAtual } from '../lib/auth.js';
import { aviso, erro, sucesso } from '../lib/alerts.js';
import { montarLayout } from '../ui/layout.js';
import { renderHeroicons } from '../ui/icons.js';
import { normalizarPlaca } from '../utils/formatters.js';
import { appPath } from '../utils/paths.js';

const form = document.querySelector('#form-veiculo');
const selectMarca = document.querySelector('#marca-id');
const selectModelo = document.querySelector('#modelo-id');
const selectCliente = document.querySelector('#cliente-id');
const selectTipoCliente = document.querySelector('#tipo-cliente');

function preencherSelect(select, registros, textoInicial) {
  select.innerHTML = `<option value="">${textoInicial}</option>`;
  select.innerHTML += registros.map((registro) => (
    `<option value="${registro.id}">${registro.nome}</option>`
  )).join('');
}

async function carregarMarcas() {
  const { data, error } = await supabase
    .from('marcas')
    .select('id, nome')
    .order('nome', { ascending: true });

  if (error) throw error;
  preencherSelect(selectMarca, data || [], 'Selecione');
}

async function carregarModelos(marcaId = '') {
  selectModelo.innerHTML = '<option value="">Selecione</option>';
  if (!marcaId) return;

  const { data, error } = await supabase
    .from('modelos')
    .select('id, nome')
    .eq('marca_id', marcaId)
    .order('nome', { ascending: true });

  if (error) throw error;
  preencherSelect(selectModelo, data || [], 'Selecione');
}

async function carregarClientes() {
  const { data, error } = await supabase
    .from('clientes')
    .select('id, nome')
    .eq('ativo', true)
    .order('nome', { ascending: true });

  if (error) throw error;
  preencherSelect(selectCliente, data || [], 'Sem cliente vinculado');
}

function obterDadosFormulario() {
  const dados = new FormData(form);
  const tipoCliente = String(dados.get('tipo_cliente') || '');
  const clienteId = String(dados.get('cliente_id') || '') || null;

  return {
    placa: normalizarPlaca(String(dados.get('placa') || '')),
    cor: String(dados.get('cor') || '').trim(),
    marca_id: String(dados.get('marca_id') || ''),
    modelo_id: String(dados.get('modelo_id') || ''),
    tipo_cliente: tipoCliente,
    cliente_id: tipoCliente === 'mensalista' ? clienteId : null,
    ativo: true,
  };
}

async function validarDados(dados) {
  if (!dados.placa || !dados.cor || !dados.marca_id || !dados.modelo_id || !dados.tipo_cliente) {
    await aviso('Campos obrigatórios', 'Preencha placa, cor, marca, modelo e tipo de cliente.');
    return false;
  }

  if (dados.tipo_cliente === 'mensalista' && !dados.cliente_id) {
    await aviso('Cliente obrigatório', 'Selecione um cliente para cadastrar um veículo mensalista.');
    return false;
  }

  return true;
}

selectMarca?.addEventListener('change', async () => {
  try {
    await carregarModelos(selectMarca.value);
  } catch (error) {
    erro('Operação não concluída', error);
  }
});

selectTipoCliente?.addEventListener('change', () => {
  const mensalista = selectTipoCliente.value === 'mensalista';
  selectCliente.required = mensalista;
  selectCliente.disabled = !mensalista;
  if (!mensalista) selectCliente.value = '';
});

form?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const dados = obterDadosFormulario();
  const dadosValidos = await validarDados(dados);
  if (!dadosValidos) return;

  try {
    const { error } = await supabase
      .from('veiculos')
      .insert(dados);

    if (error) throw error;

    form.reset();
    selectCliente.disabled = false;
    await carregarModelos('');
    await sucesso('Registro concluído com sucesso', 'O veículo foi cadastrado com sucesso.');
  } catch (error) {
    erro('Operação não concluída', error);
  }
});

async function iniciar() {
  try {
    await verificarAutenticacao();
    const perfil = await getPerfilAtual();
    montarLayout(perfil);

    if (perfil.tipo_usuario !== 'proprietario') {
      window.location.href = appPath('cliente/dashboard-cliente.html');
      return;
    }

    await Promise.all([carregarMarcas(), carregarClientes()]);
    selectCliente.disabled = true;
    renderHeroicons();
  } catch (error) {
    erro('Operação não concluída', error);
  }
}

iniciar();
