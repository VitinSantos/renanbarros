// FOTOS: coloque o arquivo em assets/img/ e escreva o caminho entre as aspas.
// Exemplo: banner: "assets/img/modelo.webp"
const FOTOS = {
  banner: "assets/img/renan.webp",
  0: "assets/img/modelo.webp", 1: "assets/img/trabalho3.webp",
  2: "assets/img/trabalho4.webp", 3: "assets/img/trabalho2.webp"
};

document.documentElement.classList.add("js");

document.querySelectorAll("[data-foto]").forEach(area => {
  const src = FOTOS[area.dataset.foto];
  if (!src) return;
  const img = new Image();
  img.alt = area.dataset.alt;
  img.decoding = "async";
  img.onload = () => { area.append(img); area.classList.add("com-foto"); };
  img.src = src;
});

const botao = document.querySelector(".menu");
const nav = document.querySelector("#nav");
function menu(abrir) {
  nav.classList.toggle("aberto", abrir);
  botao.setAttribute("aria-expanded", abrir);
  botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}
botao.addEventListener("click", () => menu(!nav.classList.contains("aberto")));
nav.addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });

const observador = new IntersectionObserver(itens => itens.forEach(i => {
  if (i.isIntersecting) { i.target.classList.add("visivel"); observador.unobserve(i.target); }
}), { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => observador.observe(el));

document.querySelector("#ano").textContent = new Date().getFullYear();
