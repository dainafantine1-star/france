const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

for (const button of document.querySelectorAll("[data-carousel]")) {
  button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.carousel);
    const card = track.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: (card.getBoundingClientRect().width + gap) * Number(button.dataset.direction),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  });
}

const scenarios = {
  presentation: [
    "Bonjour ! Je m’appelle Camille. Et vous ?",
    "Enchantée ! Vous habitez où ?",
    "Qu’est-ce que vous aimez faire pendant votre temps libre ?",
    "Merci pour la conversation. À bientôt !",
  ],
  cafe: [
    "Bonjour ! Qu’est-ce que vous voulez boire ?",
    "Vous voulez quelque chose à manger ?",
    "C’est sur place ou à emporter ?",
    "Merci et bonne journée !",
  ],
  directions: [
    "Bonjour ! Vous cherchez quel endroit ?",
    "Allez tout droit, puis tournez à droite.",
    "C’est à cinq minutes à pied.",
    "Je vous en prie ! Bonne journée.",
  ],
};

const topic = document.querySelector("#chat-topic");
const chatLog = document.querySelector("#chat-log");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
let turn = 0;

function addChatMessage(message, isUser = false) {
  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  if (isUser) paragraph.className = "chat-user";
  chatLog.append(paragraph);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function resetChat() {
  turn = 0;
  chatLog.replaceChildren();
  chatInput.value = "";
  addChatMessage(scenarios[topic.value][0]);
}

topic.addEventListener("change", resetChat);
document.querySelector("#chat-reset").addEventListener("click", () => {
  resetChat();
  chatInput.focus();
});
chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  addChatMessage(message, true);
  chatInput.value = "";
  const lines = scenarios[topic.value];
  if (turn < lines.length - 1) {
    turn += 1;
    addChatMessage(lines[turn]);
  } else {
    addChatMessage("Vous pouvez recommencer ou choisir une autre situation.");
  }
});
chatForm.querySelector("button").disabled = false;

const copy = document.querySelector("#copy-comment");
const comment = document.querySelector("#comment-text");
const copyStatus = document.querySelector("#copy-status");

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(comment.textContent);
    copyStatus.textContent = "Mensagem copiada. Cole na conversa do Instagram.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(comment);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "A mensagem está selecionada. Use a opção de copiar do seu aparelho.";
  }
});
copy.hidden = false;
