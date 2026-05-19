import{h as s,a as c,b as i}from"./icons-DsL-4Fbn.js";import{e as d}from"./alerts-COucimGB.js";const b=[{href:"/pages/dashboard.html",label:"Dashboard",icon:"chart-bar"},{href:"/pages/veiculos.html",label:"Veículos",icon:"truck"},{href:"/pages/movimentacoes.html",label:"Movimentações",icon:"arrow-down-circle"},{href:"/pages/patio.html",label:"Pátio",icon:"truck"},{href:"/pages/historico.html",label:"Histórico",icon:"clock"}],h=[{href:"/cliente/dashboard-cliente.html",label:"Área do Cliente",icon:"home"}];function x(e){var o;const a=document.querySelector("#app-shell");if(!a)return;const r=(e==null?void 0:e.tipo_usuario)==="cliente"?h:b,n=window.location.pathname,l=a.innerHTML;a.innerHTML=`
    <aside class="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:block">
      <div class="mb-8 flex items-center gap-3">
        <img src="/assets/logo.png" alt="Logotipo do sistema" class="h-10 w-10 object-contain" />
        <div>
          <strong class="block text-sm text-slate-900 dark:text-white">Estacionamento</strong>
          <span class="text-xs text-slate-500 dark:text-slate-400">Controle didático</span>
        </div>
      </div>
      <nav class="space-y-1">
        ${r.map(t=>`<a class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${n.endsWith(t.href)?"bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-100":"text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"}" href="${t.href}">${s(t.icon)}${t.label}</a>`).join("")}
      </nav>
    </aside>
    <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 lg:ml-64">
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm font-semibold text-slate-900 dark:text-white">${(e==null?void 0:e.nome)||"Usuário"}</p>
          <p class="text-xs text-slate-500 dark:text-slate-400">${(e==null?void 0:e.tipo_usuario)==="cliente"?"Cliente mensalista":"Proprietário"}</p>
        </div>
        <button id="btn-logout" class="btn-secondary">
          ${s("arrow-left-on-rectangle")}
          Sair
        </button>
      </div>
    </header>
    ${l}
  `,(o=document.querySelector("#btn-logout"))==null||o.addEventListener("click",async()=>{try{await c()}catch(t){d("Erro ao sair",t)}}),i()}export{x as m};
