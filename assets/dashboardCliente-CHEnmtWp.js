import{v as n,g as c,s as o}from"./icons-DsL-4Fbn.js";import{e as l}from"./alerts-COucimGB.js";import{m as d}from"./layout-DjdyTK7w.js";const i=document.querySelector("#lista-veiculos-cliente");function m(e){if(!e.length){i.innerHTML='<p class="text-sm text-slate-500 dark:text-slate-400">Nenhum veículo vinculado ao seu cadastro.</p>';return}i.innerHTML=e.map(t=>{var a,r;return`
    <article class="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
      <strong class="text-slate-900 dark:text-white">${t.placa}</strong>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">${((a=t.marcas)==null?void 0:a.nome)||"-"} ${((r=t.modelos)==null?void 0:r.nome)||""}</p>
      <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${t.ativo?"Ativo":"Inativo"}</p>
    </article>
  `}).join("")}async function u(e){const{data:t,error:a}=await o.from("clientes").select("id").eq("user_id",e.user_id).single();if(a)throw a;const{data:r,error:s}=await o.from("veiculos").select("id, placa, ativo, marcas(nome), modelos(nome)").eq("cliente_id",t.id).order("placa",{ascending:!0});if(s)throw s;m(r||[])}async function p(){try{await n();const e=await c();d(e),await u(e)}catch(e){l("Erro ao carregar área do cliente",e)}}p();
