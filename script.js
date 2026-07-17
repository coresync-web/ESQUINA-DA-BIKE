const serviceGroups = {
  motos: {
    eyebrow: "Oficina especializada",
    title: "Precisão do diagnóstico à estrada.",
    description: "Manutenção completa para recuperar desempenho, segurança e confiança em cada saída.",
    items: [
      ["Diagnóstico e solução", "Avaliação cuidadosa para encontrar a origem do problema."],
      ["Sistema de injeção", "Atenção técnica para um funcionamento mais regular."],
      ["Motor e transmissão", "Montagem, desmontagem e manutenção dos conjuntos essenciais."],
      ["Freios e suspensão", "Serviços voltados à estabilidade e à segurança da sua moto."]
    ]
  },
  bikes: {
    eyebrow: "Suporte para bicicletas",
    title: "Sua bicicleta pronta para seguir.",
    description: "Suporte, peças e cuidado para quem usa a bike no trabalho, no lazer ou no dia a dia.",
    items: [
      ["Ajustes essenciais", "Conferência dos pontos que fazem diferença no pedal."],
      ["Peças e acessórios", "Opções para manter sua bicicleta funcional e confortável."],
      ["Pneus e câmaras", "Soluções para renovar a aderência e voltar a rodar."],
      ["Orientação de compra", "Atendimento próximo para escolher o que realmente precisa."]
    ]
  },
  pecas: {
    eyebrow: "Loja completa",
    title: "A peça certa deixa o caminho mais simples.",
    description: "Pneus, lubrificantes e componentes para motos e bicicletas, com ajuda na escolha.",
    items: [
      ["Pneus", "Medidas e opções para diferentes necessidades e rotinas."],
      ["Lubrificantes", "Produtos para proteger o motor e manter o bom funcionamento."],
      ["Peças para motos", "Itens de reposição para manutenção preventiva e corretiva."],
      ["Itens para bicicletas", "Componentes e acessórios para colocar a bike em movimento."]
    ]
  }
};

const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

function closeMenu() {
  mainNav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
}

menuButton.addEventListener("click", () => {
  const willOpen = !mainNav.classList.contains("is-open");
  mainNav.classList.toggle("is-open", willOpen);
  menuButton.setAttribute("aria-expanded", String(willOpen));
  menuButton.setAttribute("aria-label", willOpen ? "Fechar menu" : "Abrir menu");
});

mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 820) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const tabs = [...document.querySelectorAll("[data-service]")];
const servicePanel = document.querySelector("#service-panel");

function selectService(serviceId) {
  const service = serviceGroups[serviceId];
  if (!service) return;

  tabs.forEach((tab) => {
    const selected = tab.dataset.service === serviceId;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });

  const items = service.items.map(([title, description], index) => `
    <article>
      <span>0${index + 1}</span>
      <div><h4>${title}</h4><p>${description}</p></div>
    </article>
  `).join("");

  servicePanel.setAttribute("aria-labelledby", `tab-${serviceId}`);
  servicePanel.innerHTML = `
    <div class="service-intro">
      <span>${service.eyebrow}</span>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <a href="${buildWhatsappUrl(`Olá! Vim pelo site da Esquina da Bike e gostaria de consultar: ${service.eyebrow}.`)}" target="_blank" rel="noopener noreferrer">Consultar atendimento <span aria-hidden="true">↗</span></a>
    </div>
    <div class="service-list">${items}</div>
  `;

  servicePanel.style.animation = "none";
  requestAnimationFrame(() => {
    servicePanel.style.animation = "";
  });
}

tabs.forEach((tab) => tab.addEventListener("click", () => selectService(tab.dataset.service)));

const whatsappNumber = document.body.dataset.whatsappNumber.replace(/\D/g, "");
const defaultWhatsappMessage = "Olá! Vim pelo site da Esquina da Bike e gostaria de atendimento.";

function buildWhatsappUrl(message) {
  const destination = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "https://wa.me/";
  return `${destination}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
  link.href = buildWhatsappUrl(link.dataset.whatsappMessage || defaultWhatsappMessage);
});

const whatsappForm = document.querySelector("#whatsapp-form");
const formStatus = document.querySelector("#form-status");

whatsappForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!whatsappForm.reportValidity()) return;

  const formData = new FormData(whatsappForm);
  const name = formData.get("name").trim();
  const phone = formData.get("phone").trim();
  const service = formData.get("service");
  const message = formData.get("message").trim();
  const phoneLine = phone ? `\n*Telefone:* ${phone}` : "";

  const whatsappMessage = [
    "Olá! Vim pelo site da Esquina da Bike.",
    "",
    `*Nome:* ${name}${phoneLine}`,
    `*Assunto:* ${service}`,
    `*Mensagem:* ${message}`
  ].join("\n");

  formStatus.textContent = "Abrindo o WhatsApp com sua mensagem...";
  window.open(buildWhatsappUrl(whatsappMessage), "_blank", "noopener,noreferrer");
});
