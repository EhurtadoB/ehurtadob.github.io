(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))o(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function s(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(t){if(t.ep)return;t.ep=!0;const r=s(t);fetch(t.href,r)}})();const b="CELL Y VARIEDADES L Y S",y="Servicio técnico celular, papelería y fotocopias",f=["cargadores","celulares","accesorios-celulares","computadores","aires-acondicionados","televisores","equipos-sonido","otros"],g="/REPO_NAME/data",h="https://wa.me/573216308707?text=",p=(a,e=document)=>e.querySelector(a),w=a=>new URLSearchParams(window.location.search).get(a),i=a=>encodeURIComponent(a??"");function A(a=""){return a.normalize("NFD").replace(new RegExp("\\p{Diacritic}+","gu"),"").toLowerCase()}function m(a=[]){return a&&a.length>0?a[0]:"assets/img/placeholder.svg"}function S(){const a=p("#app-nav");if(!a)return;const e=f.map(t=>`<li><a class="dropdown-item" href="resultados.html?cat=${i(t)}">${t}</a></li>`).join("");a.innerHTML=`
  <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
    <div class="container">
      <a class="navbar-brand text-primary" href="index.html">${b}</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Categorías
            </a>
            <ul class="dropdown-menu">${e}</ul>
          </li>
        </ul>
        <form id="search-form" class="d-flex" role="search">
          <input id="search-input" class="form-control me-2" type="search" placeholder="Buscar" aria-label="Buscar productos">
          <button class="btn btn-outline-primary" type="submit">Buscar</button>
        </form>
      </div>
    </div>
  </nav>`;const s=p("#search-form",a),o=p("#search-input",a);s==null||s.addEventListener("submit",t=>{var n;t.preventDefault();const r=((n=o==null?void 0:o.value)==null?void 0:n.trim())||"";window.location.href=`resultados.html?q=${i(r)}`})}function L(){const a=document.getElementById("footer-year");a&&(a.textContent=String(new Date().getFullYear()))}async function v(a){try{const e=await fetch(`${g}/${a}.json`,{cache:"no-cache"});if(!e.ok)throw new Error(`HTTP ${e.status}`);const s=await e.json();return Array.isArray(s)?s:[]}catch(e){return console.error("Error cargando categoría",a,e),[]}}async function x(){const a=await Promise.all(f.map(async e=>{try{const s=await v(e);return[e,s]}catch{return[e,[]]}}));return Object.fromEntries(a)}function $({cat:a,producto:e}){const s=m(e.imagenes),o=`producto.html?cat=${i(a)}&id=${i(e.id)}`;return`
    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
      <div class="card h-100">
        <img src="${s}" class="card-img-top category-card-img" alt="Imagen de ${e.nombre}">
        <div class="card-body d-flex flex-column">
          <h3 class="h6 card-title">${e.nombre}</h3>
          <a href="${o}" class="btn btn-primary mt-auto">Ver detalle</a>
        </div>
      </div>
    </div>`}function E(a,e){e.innerHTML=a.map($).join("")}function T({page:a,totalPages:e,baseUrl:s,params:o},t){const r=Math.max(1,parseInt(a||1,10)),n=Math.max(1,r-1),l=Math.min(e,r+1),c=d=>{const u=new URLSearchParams({...o,page:String(d)});return`${s}?${u.toString()}`};t.innerHTML=`
    <ul class="pagination justify-content-center">
      <li class="page-item ${r===1?"disabled":""}">
        <a class="page-link" href="${c(n)}">Anterior</a>
      </li>
      <li class="page-item disabled"><span class="page-link">Página ${r} de ${e}</span></li>
      <li class="page-item ${r===e?"disabled":""}">
        <a class="page-link" href="${c(l)}">Siguiente</a>
      </li>
    </ul>`}function C(a,e){if(!a.length){e.innerHTML='<div class="alert alert-info">Sin novedades por ahora.</div>';return}const s="novedadesCarousel",o=a.map((r,n)=>`<button type="button" data-bs-target="#${s}" data-bs-slide-to="${n}" ${n===0?'class="active" aria-current="true"':""} aria-label="Slide ${n+1}"></button>`).join(""),t=a.map(({cat:r,producto:n},l)=>{const c=l===0?"active":"",d=m(n.imagenes),u=`producto.html?cat=${i(r)}&id=${i(n.id)}`;return`
        <div class="carousel-item ${c}">
          <img src="${d}" class="d-block w-100" alt="Imagen de ${n.nombre}">
          <div class="carousel-caption d-none d-md-block">
            <h5>${n.nombre}</h5>
            <p><a href="${u}" class="btn btn-secondary">Ver detalle</a></p>
          </div>
        </div>`}).join("");e.innerHTML=`
    <div id="${s}" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-indicators">${o}</div>
      <div class="carousel-inner">${t}</div>
      <button class="carousel-control-prev" type="button" data-bs-target="#${s}" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Anterior</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#${s}" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Siguiente</span>
      </button>
    </div>`}function M(a=[],e){const s=m(a),o=a.map((t,r)=>`<img src="${t}" alt="Miniatura ${r+1}" data-src="${t}" class="img-thumbnail me-2 mb-2">`).join("");e.innerHTML=`
    <div class="mb-3">
      <img id="galeria-main" src="${s}" alt="Imagen principal" class="img-fluid w-100" />
    </div>
    <div class="thumbs d-flex flex-wrap">${o}</div>`}function P(a){return h+i(`Cordial saludo, me interesa el producto ${a}`)}export{f as C,b as T,L as a,y as b,E as c,T as d,v as e,x as f,w as g,M as h,S as i,p as q,C as r,A as s,P as w};
