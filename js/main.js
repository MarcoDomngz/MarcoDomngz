/* Edita esta configuración cuando estén listos los materiales para publicar. */
const perfil = {
  cv: "", // Ejemplo: "media/cv.pdf"
  email: "",
  linkedin: ""
};

const proyectos = [
  {
    id: "catalogos", categoria: "bi", etiqueta: "Business Intelligence",
    nombre: "Análisis de ventas por catálogo",
    resumen: "Exploración de indicadores comerciales y comparación del desempeño entre temporadas.",
    problema: "Consultar y comparar el desempeño de múltiples catálogos con información de diferentes periodos.",
    solucion: "Desarrollé una herramienta para consolidar indicadores y presentar una visión comparable de ventas y utilidad.",
    funcionalidades: ["Consulta y filtros por catálogo y periodo.", "Comparación de ventas, utilidad y evolución comercial.", "Procesamiento incremental y validación de información."],
    tecnologias: ["Oracle SQL","Python","Pandas","Streamlit","Parquet"],
    estilo: "", video: "", ilustracion: "dashboard"
  },
{
    id: "seleccion", 
    categoria: "bi", 
    etiqueta: "Business Intelligence",
    nombre: "Selección de ventas",
    resumen: "Análisis de la clasificación comercial de los modelos respaldada por su desempeño de ventas a lo largo del año.",
    problema: "Identificar si la clasificación de los modelos está respaldada por su comportamiento comercial.",
    solucion: "Desarrollé una herramienta que integra la clasificación de los productos con su histórico de ventas para facilitar su evaluación comercial.",
    funcionalidades: [
        "Seguimiento de la clasificación ABC por modelo.",
        "Análisis histórico de ventas.",
        "Evaluación del desempeño comercial de los productos.",
        "Filtros y comparación de modelos."
    ],
    tecnologias: ["Oracle SQL", "Python", "Pandas", "Streamlit", "Parquet"],
    estilo: "light", 
    video: "", 
    ilustracion: "dashboard"
},
  {
    id: "automatizacion", categoria: "auto", etiqueta: "Automatización",
    nombre: "Automatización de reportes",
    resumen: "Extracción de información desde Oracle y actualización centralizada de archivos para el análisis operativo.",
    problema: "Reducir el trabajo repetitivo de extracción y preparación manual de información.",
    solucion: "Implementé procesos en Python que consultan Oracle y actualizan archivos estructurados para su consumo en reportes.",
    funcionalidades: ["Extracción automatizada y parametrización de consultas.", "Generación de archivos de datos.", "Validación de entradas y control de ejecución."],
    tecnologias: ["Python","Oracle SQL","Pandas","Excel"],
    estilo: "flow", video: "", ilustracion: "flow"
  },
  {
    id: "abastecimiento", categoria: "inventario", etiqueta: "Abastecimiento",
    nombre: "Seguimiento de entregas",
    resumen: "Seguimiento de disponibilidad, pedidos y fechas de entrega para visualizar avances de abastecimiento.",
    problema: "Consultar el avance de entregas y relacionar pedidos con información de inventarios.",
    solucion: "Organicé diferentes fuentes de información en una herramienta de seguimiento que permite consultar el estado de abastecimiento.",
    funcionalidades: ["Consolidación de información de inventarios y pedidos.", "Exploración mediante filtros.", "Seguimiento del estado de entrega por producto."],
    tecnologias: ["Oracle SQL","Excel","Apps Script"],
    estilo: "light", video: "", ilustracion: "dashboard"
  },
  {
    id: "entrenamiento", categoria: "personal", etiqueta: "Proyecto personal",
    nombre: "Diario de entrenamiento",
    resumen: "Aplicación móvil para registrar sesiones, organizar ciclos y visualizar el progreso de entrenamiento.",
    problema: "Registrar cargas y repeticiones de forma organizada y comparar el rendimiento semana a semana.",
    solucion: "Desarrollé una aplicación web móvil con almacenamiento en Google Sheets y seguimiento de ciclos de entrenamiento.",
    funcionalidades: ["Registro de series, cargas y repeticiones.", "Gestión de ciclos y rutinas.", "Comparación semanal de tonelaje por ejercicio."],
    tecnologias: ["HTML","CSS","JavaScript","Apps Script","Google Sheets"],
    estilo: "mobile", video: "", ilustracion: "mobile"
  }
];

const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[ch]);
const tags = values => '<div class="tags">'+ values.map(t=>'<span>'+escapeHTML(t)+'</span>').join("")+'</div>';
const mockMetrics = '<div class="mock-metrics"><i></i><i></i><i></i></div>';
const mockTable = '<div class="mock-table">'+[84,63,93,72,55,80].map(v=>'<i style="--v:'+v+'%"></i>').join("")+'</div>';
const mockGraph = '<div class="mock-graph">'+[35,60,48,78,52,90,72,87].map(v=>'<i style="--v:'+v+'%"></i>').join("")+'</div>';
function visual(p){
  const top='<div class="mock-top"><i></i><i></i><i></i><b></b></div>';
  let inner=top+mockMetrics+'<div class="mock-charts">'+mockGraph+mockTable+'</div>';
  if(p.ilustracion==="flow") inner='<div class="mini-flow"><b>SQL</b><span>→</span><b>Python</b><span>→</span><b>Excel</b></div>'+mockTable;
  if(p.ilustracion==="mobile") inner=top+mockMetrics+mockMetrics;
  return '<div class="project-visual '+escapeHTML(p.estilo)+'" aria-hidden="true"><div class="mock">'+inner+'</div><span class="preview-note">Ilustración conceptual</span></div>';
}

const grid = document.getElementById("project-grid");
grid.innerHTML = proyectos.map(p=>'<article class="project" data-category="'+escapeHTML(p.categoria)+'">'+visual(p)+'<div class="project-copy"><span class="project-category">'+escapeHTML(p.etiqueta)+'</span><h3>'+escapeHTML(p.nombre)+'</h3><p>'+escapeHTML(p.resumen)+'</p>'+tags(p.tecnologias)+'<button class="project-open" data-id="'+escapeHTML(p.id)+'" aria-label="Ver proyecto: '+escapeHTML(p.nombre)+'">Ver proyecto <span>↗</span></button></div></article>').join("");

const filters = document.querySelectorAll(".filter");
filters.forEach(btn=>btn.addEventListener("click",()=>{
  filters.forEach(b=>{
    b.classList.toggle("active",b===btn);
    b.setAttribute("aria-pressed", b===btn ? "true":"false");
  });
  document.querySelectorAll(".project").forEach(card=>{
    card.hidden=btn.dataset.filter!=="todos" && card.dataset.category!==btn.dataset.filter;
  });
}));

const dialog=document.getElementById("project-dialog");
function openProject(p){
  document.getElementById("dialog-category").textContent=p.etiqueta;
  const video=p.video ? '<video controls playsinline preload="metadata" src="'+escapeHTML(p.video)+'" aria-label="Demostración de '+escapeHTML(p.nombre)+'"></video>' : '<div class="video-placeholder"><span aria-hidden="true">▷</span><strong>Demostración en video pendiente</strong><small>Se incorporará una grabación revisada y autorizada.</small></div>';
  document.getElementById("dialog-content").innerHTML='<h2 id="dialog-title">'+escapeHTML(p.nombre)+'</h2><p>'+escapeHTML(p.resumen)+'</p>'+tags(p.tecnologias)+video+'<section class="detail-section"><h3>Problema</h3><p>'+escapeHTML(p.problema)+'</p></section><section class="detail-section"><h3>Solución</h3><p>'+escapeHTML(p.solucion)+'</p></section><section class="detail-section"><h3>Funcionalidades</h3><ul>'+p.funcionalidades.map(f=>'<li>'+escapeHTML(f)+'</li>').join("")+'</ul></section>';
  dialog.showModal();
}
grid.addEventListener("click", e=>{
  const b=e.target.closest(".project-open");
  if(b){const p=proyectos.find(p=>p.id===b.dataset.id);if(p)openProject(p);}
});
document.querySelector(".close-dialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener("close",()=>{const video=dialog.querySelector("video");if(video)video.pause();});

const navbar=document.querySelector("#navigation");
const toggle=document.querySelector(".nav-toggle");
toggle.addEventListener("click",()=>{
  const open=navbar.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");
});
navbar.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  navbar.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Abrir menú");
}));

const contact=document.getElementById("contact-actions");
const links=[];
if(perfil.cv) links.push('<a class="btn" href="'+escapeHTML(perfil.cv)+'" download>Descargar CV ↓</a>');
if(perfil.email) links.push('<a class="btn" href="mailto:'+escapeHTML(perfil.email)+'">Correo ↗</a>');
if(perfil.linkedin) links.push('<a class="btn" href="'+escapeHTML(perfil.linkedin)+'" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>');
if(links.length) contact.innerHTML=links.join("");

const bars=document.querySelector(".signal-bars");
const heights=[8,12,17,10,21,14,24,13,19,7,22,15,11,20,8,24,18,10,16,6,19,13,23,8];
bars.innerHTML=heights.map((h,i)=>'<i style="--h:'+h+'px;--d:-'+(i%7)*.18+'s"></i>').join("");
if("IntersectionObserver" in window){
  document.documentElement.classList.add("js");
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
  }),{threshold:.08});
  document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
}
