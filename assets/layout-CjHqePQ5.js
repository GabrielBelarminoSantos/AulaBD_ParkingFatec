import{a as s,h as r,b as i,c as d}from"./icons-vjxyqLtf.js";import{e as p}from"./alerts-COucimGB.js";const b=[{path:"pages/dashboard.html",label:"Dashboard",icon:"chart-bar"},{path:"pages/veiculos.html",label:"Veículos",icon:"truck"},{path:"pages/movimentacoes.html",label:"Movimentações",icon:"arrow-down-circle"},{path:"pages/patio.html",label:"Pátio",icon:"truck"},{path:"pages/historico.html",label:"Histórico",icon:"clock"}],h=[{path:"cliente/dashboard-cliente.html",label:"Área do Cliente",icon:"home"}];function k(t){var o;const a=document.querySelector("#app-shell");if(!a)return;const n=(t==null?void 0:t.tipo_usuario)==="cliente"?h:b,l=window.location.pathname,c=a.innerHTML;a.innerHTML=`
    <aside class="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:block">
      <div class="mb-8 flex items-center gap-3">
        <img src="${s("assets/logo.png")}" alt="Logotipo do sistema" class="h-10 w-10 object-contain" />
        <div>
          <strong class="block text-sm text-slate-900 dark:text-white">Estacionamento</strong>
          <span class="text-xs text-slate-500 dark:text-slate-400">Controle didático</span>
        </div>
      </div>
      <nav class="space-y-1">
        ${n.map(e=>`<a class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${l.endsWith(e.path)?"bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-100":"text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"}" href="${s(e.path)}">${r(e.icon)}${e.label}</a>`).join("")}
      </nav>
    </aside>
    <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 lg:ml-64">
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm font-semibold text-slate-900 dark:text-white">${(t==null?void 0:t.nome)||"Usuário"}</p>
          <p class="text-xs text-slate-500 dark:text-slate-400">${(t==null?void 0:t.tipo_usuario)==="cliente"?"Cliente mensalista":"Proprietário"}</p>
        </div>
        <button id="btn-logout" class="btn-secondary">
          ${r("arrow-left-on-rectangle")}
          Sair
        </button>
      </div>
    </header>
    ${c}
  `,(o=document.querySelector("#btn-logout"))==null||o.addEventListener("click",async()=>{try{await i()}catch(e){p("Erro ao sair",e)}}),d()}export{k as m};
