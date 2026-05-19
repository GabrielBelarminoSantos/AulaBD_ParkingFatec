import Swal from 'sweetalert2';

const swalBase = {
  confirmButtonColor: '#a855f7',
  cancelButtonColor: '#64748B',
};

export function sucesso(titulo, texto = '') {
  return Swal.fire({ ...swalBase, icon: 'success', title: titulo, text: texto });
}

export function erro(titulo, error) {
  const mensagem = error?.message || error || 'Não foi possível concluir a operação.';
  return Swal.fire({ ...swalBase, icon: 'error', title: titulo, text: mensagem });
}

export function aviso(titulo, texto) {
  return Swal.fire({ ...swalBase, icon: 'warning', title: titulo, text: texto });
}

export function confirmar(titulo, texto, confirmButtonText = 'Confirmar') {
  return Swal.fire({
    ...swalBase,
    icon: 'question',
    title: titulo,
    text: texto,
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText: 'Cancelar',
  });
}
