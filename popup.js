const botao = document.getElementById("botao");
const aviso = document.getElementById("aviso");

// Esta função roda dentro da aba do PDF.
function modoEscuro(alternar) {
  const ID = "pdf-escuro-camada";
  let camada = document.getElementById(ID);

  if (alternar) {
    if (camada) {
      camada.remove();
      camada = null;
    } else {
      camada = document.createElement("div");
      camada.id = ID;
      camada.style.cssText =
        "position:fixed;inset:0;z-index:2147483647;pointer-events:none;" +
        "backdrop-filter:invert(1) hue-rotate(180deg);";
      document.documentElement.appendChild(camada);
    }
  }
  return Boolean(camada);
}

async function executar(alternar) {
  try {
    const [aba] = await chrome.tabs.query({ active: true, currentWindow: true });
    const [resposta] = await chrome.scripting.executeScript({
      target: { tabId: aba.id },
      func: modoEscuro,
      args: [alternar]
    });
    const ativo = resposta.result;
    botao.setAttribute("aria-pressed", ativo);
    botao.textContent = ativo ? "Desativar modo escuro" : "Ativar modo escuro";
    aviso.textContent = "";
  } catch (erro) {
    aviso.textContent =
      "Não foi possível acessar esta aba. Se o PDF está no seu computador, ative " +
      "\"Permitir acesso a URLs de arquivo\" nos detalhes da extensão.";
  }
}

botao.addEventListener("click", () => executar(true));
executar(false);
