(() => {
  const $ = (id) => document.getElementById(id);
  const startedAt = Date.now();
  const pad = (n) => String(n).padStart(2, "0");
  const updateClock = () => {
    const now = new Date();
    $("clock").textContent = [pad(now.getHours()), pad(now.getMinutes()), pad(now.getSeconds())].join(":");
    $("dateLabel").textContent = now.toLocaleDateString("pt-BR");
    const elapsed = Math.floor((Date.now() - startedAt) / 1000);
    $("uptime").textContent = [pad(Math.floor(elapsed / 3600)), pad(Math.floor(elapsed / 60) % 60), pad(elapsed % 60)].join(":");
  };
  updateClock();
  setInterval(updateClock, 1000);

  const connection = navigator.onLine ? "CONECTADO" : "OFFLINE";
  $("networkState").textContent = connection;
  window.addEventListener("online", () => $("networkState").textContent = "CONECTADO");
  window.addEventListener("offline", () => $("networkState").textContent = "OFFLINE");

  $("fullscreenBtn").addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (_) {
      $("footerMessage").textContent = "TELA CHEIA INDISPONÍVEL NESTE NAVEGADOR";
    }
  });

  document.querySelectorAll(".dock-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".dock-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const labels = {
        overview: ["VISÃO GERAL", "PAINEL PRINCIPAL ATIVO"],
        diagnostics: ["DIAGNÓSTICO", "MÓDULOS VERIFICADOS — SIMULAÇÃO VISUAL"],
        memory: ["MEMÓRIA", "MÓDULO DE MEMÓRIA AGUARDANDO INTEGRAÇÃO"],
        tools: ["FERRAMENTAS", "CENTRAL DE FERRAMENTAS SELECIONADA"],
        settings: ["CONFIGURAÇÕES", "CONFIGURAÇÕES DA INTERFACE"]
      };
      const [title, message] = labels[button.dataset.panel] || labels.overview;
      $("footerMessage").textContent = title + " • " + message;
    });
  });

  // Indicadores visuais ilustrativos; não representam telemetria real do aparelho.
  const ids = ["cpu1", "cpu2", "cpu3", "cpu4"];
  setInterval(() => {
    ids.forEach((id) => {
      const value = 20 + Math.floor(Math.random() * 65);
      $(id).textContent = value + "%";
      const bar = $(id).previousElementSibling.firstElementChild;
      if (bar) bar.style.width = value + "%";
    });
  }, 2600);

  $("systemState").textContent = "SISTEMA ONLINE";
  $("mainStatus").textContent = "TODOS OS SISTEMAS OPERACIONAIS";
})();