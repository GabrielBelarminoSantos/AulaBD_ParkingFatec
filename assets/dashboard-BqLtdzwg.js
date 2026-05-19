import{v as b,g as f,b as h,s as m,h as p}from"./icons-DsL-4Fbn.js";import{e as g}from"./alerts-COucimGB.js";import{m as x}from"./layout-DjdyTK7w.js";import{p as w,f as v}from"./formatters-BPNYDJ08.js";const _=document.querySelector("#cards-dashboard"),i=document.querySelector("#tabela-recentes");async function l(t,e){let a=m.from(t).select("id",{count:"exact",head:!0});a=e?e(a):a;const{count:s,error:r}=await a;if(r)throw r;return s||0}function c({titulo:t,valor:e,icon:a,classe:s}){return`
    <article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm font-medium text-slate-600 dark:text-slate-300">${t}</p>
          <strong class="mt-2 block text-3xl font-bold text-slate-900 dark:text-white">${e}</strong>
        </div>
        <div class="rounded-lg p-3 text-white ${s}">${p(a,"h-7 w-7")}</div>
      </div>
    </article>
  `}function $(t){if(!t.length){i.innerHTML='<tr><td class="table-cell text-center text-slate-500" colspan="5">Não há movimentações recentes.</td></tr>';return}i.innerHTML=t.map(e=>{var s,r,n;const a=e.veiculos;return`
      <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/60">
        <td class="table-cell font-semibold">${(a==null?void 0:a.placa)||"-"}</td>
        <td class="table-cell">${((s=a==null?void 0:a.marcas)==null?void 0:s.nome)||"-"} ${((r=a==null?void 0:a.modelos)==null?void 0:r.nome)||""}</td>
        <td class="table-cell">${((n=a==null?void 0:a.clientes)==null?void 0:n.nome)||"Avulso"}</td>
        <td class="table-cell">${v(e.data_hora_entrada)}</td>
        <td class="table-cell">
          <span class="rounded-full px-2 py-1 text-xs font-semibold ${e.status==="aberta"?"bg-green-100 text-green-800":"bg-slate-100 text-slate-700"}">${e.status}</span>
        </td>
      </tr>
    `}).join("")}async function y(){const{inicio:t,fim:e}=w(),[a,s,r,n]=await Promise.all([l("movimentacoes",o=>o.eq("status","aberta")),l("clientes",o=>o.eq("ativo",!0)),l("movimentacoes",o=>o.gte("data_hora_entrada",t).lte("data_hora_entrada",e)),l("movimentacoes",o=>o.gte("data_hora_saida",t).lte("data_hora_saida",e))]);_.innerHTML=[c({titulo:"Veículos no pátio",valor:a,icon:"truck",classe:"bg-purple-600"}),c({titulo:"Mensalistas ativos",valor:s,icon:"users",classe:"bg-emerald-600"}),c({titulo:"Entradas hoje",valor:r,icon:"arrow-down-circle",classe:"bg-blue-600"}),c({titulo:"Saídas hoje",valor:n,icon:"arrow-up-circle",classe:"bg-amber-600"})].join("");const{data:u,error:d}=await m.from("movimentacoes").select("id, data_hora_entrada, status, veiculos(placa, marcas(nome), modelos(nome), clientes(nome))").order("data_hora_entrada",{ascending:!1}).limit(5);if(d)throw d;$(u||[])}async function j(){try{await b();const t=await f();x(t),await y(),h()}catch(t){g("Erro ao carregar dashboard",t)}}j();
