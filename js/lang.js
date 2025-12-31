let lang = localStorage.getItem("lang") || "en";

function toggleLang(){
  lang = lang==="en"?"ar":"en";
  localStorage.setItem("lang", lang);
  applyLang();
}

function applyLang(){
  document.querySelectorAll("[data-en]").forEach(el=>{
    el.innerText = lang==="en"?el.dataset.en:el.dataset.ar;
  });
  document.body.dir = lang==="ar"?"rtl":"ltr";
}
