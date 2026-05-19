import '../css-entry.js';
import { supabase } from '../lib/supabase.js';
import { verificarAutenticacao, getPerfilAtual } from '../lib/auth.js';
import { aviso, confirmar, erro, sucesso } from '../lib/alerts.js';
import { montarLayout } from '../ui/layout.js';
import { renderHeroicons } from '../ui/icons.js';
import { normalizarPlaca } from '../utils/formatters.js';

const formEntrada = document.querySelector('#form-entrada');
const formSaida = document.querySelector('#form-saida');

async function buscarVeiculoAtivoPorPlaca(placa) {
  const { data, error } = await supabase
    .from('veiculos')
    .select('id, placa, ativo, marcas(nome), modelos(nome), clientes(nome)')
    .eq('placa', placa)
    .single();

  if (error) throw error;
  if (!data.ativo) throw new Error('O veículo informado está inativo.');
  return data;
}

async function buscarMovimentacaoAberta(veiculoId) {
  const { data, error } = await supabase
    .from('movimentacoes')
    .select('id, data_hora_entrada, status')
    .eq('veiculo_id', veiculoId)
    .eq('status', 'aberta')
    .maybeSingle();

  if (error) throw error;
  return data;
}

formEntrada?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const placa = normalizarPlaca(document.querySelector('#placa-entrada').value);

  if (!placa) {
    await aviso('Placa obrigatória', 'Informe a placa do veículo para registrar a entrada.');
    return;
  }

  try {
    const veiculo = await buscarVeiculoAtivoPorPlaca(placa);
    const aberta = await buscarMovimentacaoAberta(veiculo.id);
    if (aberta) throw new Error('Este veículo já possui uma movimentação aberta.');

    const resposta = await confirmar('Confirmar entrada', `Registrar entrada para a placa ${veiculo.placa}?`, 'Registrar entrada');
    if (!resposta.isConfirmed) return;

    const { error } = await supabase.from('movimentacoes').insert({
      veiculo_id: veiculo.id,
      data_hora_entrada: new Date().toISOString(),
      status: 'aberta',
    });

    if (error) throw error;
    formEntrada.reset();
    await sucesso('Entrada registrada', 'A movimentação foi aberta com sucesso.');
  } catch (error) {
    erro('Erro ao registrar entrada', error);
  }
});

formSaida?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const placa = normalizarPlaca(document.querySelector('#placa-saida').value);
  const valor = Number(document.querySelector('#valor-cobrado').value);

  if (!placa) {
    await aviso('Placa obrigatória', 'Informe a placa do veículo para registrar a saída.');
    return;
  }

  if (Number.isNaN(valor) || valor < 0) {
    await aviso('Valor inválido', 'Informe um valor cobrado válido.');
    return;
  }

  try {
    const veiculo = await buscarVeiculoAtivoPorPlaca(placa);
    const aberta = await buscarMovimentacaoAberta(veiculo.id);
    if (!aberta) throw new Error('Não existe movimentação aberta para este veículo.');

    const resposta = await confirmar('Confirmar saída', `Encerrar a movimentação da placa ${veiculo.placa}?`, 'Registrar saída');
    if (!resposta.isConfirmed) return;

    const { error } = await supabase
      .from('movimentacoes')
      .update({
        data_hora_saida: new Date().toISOString(),
        valor_cobrado: valor,
        status: 'encerrada',
      })
      .eq('id', aberta.id)
      .eq('status', 'aberta');

    if (error) throw error;
    formSaida.reset();
    await sucesso('Saída registrada', 'A movimentação foi encerrada com sucesso.');
  } catch (error) {
    erro('Erro ao registrar saída', error);
  }
});

async function iniciar() {
  try {
    await verificarAutenticacao();
    const perfil = await getPerfilAtual();
    montarLayout(perfil);
    renderHeroicons();
  } catch (error) {
    erro('Erro ao carregar movimentações', error);
  }
}

iniciar();
