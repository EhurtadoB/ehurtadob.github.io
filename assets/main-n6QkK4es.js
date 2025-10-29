import{i as r,a as d,T as i,b as l,f as m,r as g,C as u}from"./render-dEzNa2ep.js";function h(o){o.innerHTML=u.map(t=>`
    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
      <div class="card h-100 text-center">
        <img src="${`assets/img/icons/${t}.svg`}" class="card-img-top category-card-img" alt="Icono de ${t}">
        <div class="card-body d-flex flex-column">
          <h3 class="h6 text-capitalize mb-3">${t}</h3>
          <a href="resultados.html?cat=${encodeURIComponent(t)}" class="btn btn-secondary mt-auto">Ver todo</a>
        </div>
      </div>
    </div>`).join("")}async function f(){r(),d(),document.getElementById("hero-title").textContent=i,document.getElementById("hero-slogan").textContent=l;const o=document.getElementById("categorias-grid");h(o);const t=await m(),n=[];for(const[s,e]of Object.entries(t))if(e&&e.length){const c=e[e.length-1];n.push({cat:s,producto:c})}const a=document.getElementById("novedades-container");g(n,a)}f();
