const form = document.querySelector("#chat-form");
const input = document.querySelector("#message");
const messages = document.querySelector("#messages");

function addBubble(text, who) {
  const el = document.createElement("div");
  el.className = `bubble ${who}`;
  el.textContent = text;
  messages.appendChild(el);
  el.scrollIntoView({behavior:"smooth", block:"nearest"});
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addBubble(text, "user");
  input.value = "";
  addBubble("Bu prototip henüz gerçek bir yapay zekâya bağlı değil. Sonraki geliştirme aşamasında güvenli sunucu bağlantısı ve gerçek sohbet motoru ekleyeceğiz.", "assistant");
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    input.value = button.dataset.prompt;
    input.focus();
  });
});
