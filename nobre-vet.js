
// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuToggle.textContent = nav.classList.contains("active") ? "✕" : "☰";
  });

  // FECHAR MENU AO CLICAR EM UM LINK
  document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });
}

// EFEITO NO CABEÇALHO AO ROLAR
const header = document.getElementById("header");

if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
  });
}

// ANIMAÇÕES DOS ELEMENTOS AO APARECER NA TELA
const elementos = document.querySelectorAll(`
  .section .container,
  .about-section .about-content,
  .about-section .about-image,
  .services-header,
  .service-card,
  .structure-header,
  .structure-card,
  .team-header,
  .team-card,
  .specialties-header,
  .specialty-item,
  .reviews-header,
  .reviews-rating,
  .review-card,
  .contact-header,
  .contact-info,
  .contact-form-box
`);

elementos.forEach(elemento => {
  elemento.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observer.unobserve(entrada.target);
      }
    });
  }, {
    threshold: 0.12
  });

  elementos.forEach(elemento => observer.observe(elemento));
} else {
  elementos.forEach(elemento => {
    elemento.classList.add("visible");
  });
}

// FORMULÁRIO DE AGENDAMENTO NOBRE VET
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("contactName").value;
    const pet = document.getElementById("petName").value;
    const servico = document.getElementById("petService").value;
    const mensagem = document.getElementById("contactMessage").value;

    const numeroWhatsApp = "5562999999999";

    const texto =
`Olá! Gostaria de solicitar um atendimento na NOBRE VET.

Nome do tutor: ${nome}
Nome do pet: ${pet}
Serviço desejado: ${servico}
Mensagem: ${mensagem}

Aguardo o retorno!`;

    const link = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;

    window.open(link, "_blank");
  });
}

// TELA DE CARREGAMENTO
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("loaded");
    }, 700);
  }
});
