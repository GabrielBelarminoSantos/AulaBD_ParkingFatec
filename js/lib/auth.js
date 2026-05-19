import { supabase } from './supabase.js';
import { appPath } from '../utils/paths.js';

export async function login(email, senha) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password: senha });
  if (error) throw error;
  return data;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  window.location.href = appPath('login.html');
}

export async function getUsuarioAtual() {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  if (!sessionData.session) return null;

  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  return data.user;
}

export async function getPerfilAtual() {
  const usuario = await getUsuarioAtual();
  if (!usuario) return null;

  const { data, error } = await supabase
    .from('perfis')
    .select('id, user_id, nome, email, tipo_usuario')
    .eq('user_id', usuario.id)
    .single();

  if (error) throw error;
  return data;
}

export async function verificarAutenticacao() {
  const usuario = await getUsuarioAtual();
  if (!usuario) {
    window.location.href = appPath('login.html');
    return null;
  }
  return usuario;
}

export async function redirecionarPorPerfil() {
  const perfil = await getPerfilAtual();
  if (!perfil) {
    window.location.href = appPath('login.html');
    return;
  }

  window.location.href = perfil.tipo_usuario === 'cliente'
    ? appPath('cliente/dashboard-cliente.html')
    : appPath('pages/dashboard.html');
}
