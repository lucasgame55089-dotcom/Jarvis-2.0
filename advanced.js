const $m=id=>document.getElementById(id);
const groups=[
["Sistema",["Painel de status","Relógio mundial","Calendário","Agenda diária","Temporizador","Alarme local","Cronômetro avançado","Contagem regressiva","Lembretes locais","Modo foco"]],
["Cálculos",["Calculadora científica","Porcentagem","Regra de três","Média","Mediana","Conversor de temperatura","Conversor de distância","Conversor de massa","Conversor de volume","Conversor de tempo"]],
["Produtividade",["Bloco de notas salvo","Lista de tarefas","Checklist","Rascunho rápido","Contador de palavras","Contador de caracteres","Organizador de ideias","Plano de estudos","Pomodoro","Histórico de comandos"]],
["Pesquisa",["Pesquisa na web","Pesquisa de imagens","Pesquisa de vídeos","Pesquisa na Wikipédia","Resumo de texto","Dicionário","Sinônimos","Tradução via web","Pesquisa acadêmica","Pesquisa de notícias"]],
["Internet",["Abrir YouTube","Abrir Google Maps","Abrir Gmail","Abrir Drive","Abrir GitHub","Abrir Spotify Web","Abrir Wikipedia","Abrir Reddit","Abrir notícias","Teste de conexão"]],
["Visual",["Modo VR","Ativar câmera","Rastreamento de mãos","Reconhecimento de objetos","Central holográfica","Tela cheia","Modo paisagem","Painel de imagens","Galeria de resultados","Modo apresentação"]],
["Dispositivo",["Bateria do aparelho","Informações do navegador","Resolução da tela","Idioma do sistema","Fuso horário","Status de rede","Compartilhar página","Copiar texto","Vibração compatível","Instalar como aplicativo"]],
["Organização",["Metas","Rotina diária","Lista de compras","Planejador semanal","Controle de hábitos","Diário de bordo","Prioridades","Matriz urgente/importante","Registro de sessões","Exportar notas"]],
["Entretenimento",["Sorteador","Número aleatório","Dado virtual","Cara ou coroa","Gerador de ideias","Quiz rápido","Perguntas de conhecimento","Curiosidades","Abrir jogos web","Modo gamer"]],
["Segurança",["Central de privacidade","Permissões do site","Verificar HTTPS","Gerador de senha local","Dica de senha segura","Bloqueio visual","Pausa de privacidade","Status da câmera","Status do microfone","Guia de segurança"]],
["Desenvolvimento",["Editor de texto","Formatador JSON","Validador JSON","Codificador Base64","Decodificador Base64","Gerador UUID","Visualizador de JSON","Teste de expressão","Documentação web","Atalhos de teclado"]],
["Assistente",["Comandos por voz","Resposta falada","Perguntar sobre imagem","Mostrar imagens","Explicar assunto","Criar resumo","Plano passo a passo","Modo pergunta e resposta","Comandos personalizados","Ajuda do JARVIS"]],
["Oficina Stark",["Laboratório holográfico 3D","Projetista de armadura (conceitual)","Simulador de engenharia","Análise de materiais","Análise física e química","Painel HUD de demonstração","Mapa tático fictício","Monitor de energia simulado","Diagnóstico de danos simulado","Simulador de voo","Identificação visual consentida","Analisador de cenário seguro","Central de aliados (rascunhos)","Controle de robôs em sandbox","Auditoria defensiva de rede","Análise de criptografia didática","Reconstrução de cena fictícia","Gestão Stark simulada","Esquadrão de drones virtual","Protocolo Ficha Limpa (simulação)","Coordenação Legião de Ferro (simulação)","Verônica / Hulkbuster (simulação)","Monitor biométrico demonstrativo","Laboratório de novos materiais"]],
["Laboratório de software",["Arquitetura de aplicativos","Planejador de interfaces","Mapa de navegação","Checklist de lançamento","Analisador de requisitos","Gerador de casos de teste","Matriz de compatibilidade","Diário de versões","Planejador de sprints","Quadro de tarefas técnicas","Documentador de APIs","Catálogo de componentes","Revisor de acessibilidade","Auditoria de desempenho","Planejador de manutenção","Mapa de dependências","Registro de bugs","Prioridade de correções","Plano de recuperação","Relatório de qualidade"]],
["Ciência e pesquisa",["Caderno de hipóteses","Explorador de astronomia","Catálogo de planetas","Simulador de órbitas didático","Tabela periódica interativa","Comparador de elementos","Laboratório de óptica","Estudo de ondas","Estudo de eletricidade","Estudo de magnetismo","Explorador de biologia","Atlas de ecossistemas","Ciclo da água","Clima e atmosfera","Geologia básica","Linha do tempo científica","Glossário científico","Gerador de perguntas científicas","Matriz de variáveis","Relatório experimental"]],
["Engenharia e oficina",["Desenho de componentes","Prancheta de montagem","Lista de materiais","Comparador de ligas","Estudo de tolerâncias","Planejador de protótipos","Diagrama de blocos","Mapa de sensores","Catálogo de atuadores","Estudo de mecanismos","Análise de ergonomia","Checklist de bancada","Plano de manutenção preventiva","Registro de calibração","Inspeção visual guiada","Matriz de falhas","Árvore de problemas","Plano de validação","Caderno de laboratório","Ficha técnica de projeto"]],
["Robótica virtual",["Mapa de robô virtual","Painel de telemetria fictícia","Simulador de sensores","Simulador de rodas","Simulador de esteiras","Braço robótico conceitual","Planejador de movimentos virtual","Grade de navegação virtual","Editor de estados","Diagrama de controle","Painel de missão fictícia","Inventário de peças virtuais","Simulador de bateria","Simulador de distância","Simulador de obstáculos","Laboratório de visão artificial","Painel de comandos sandbox","Registro de eventos robóticos","Teste de lógica robótica","Central de robôs virtuais"]],
["HUD e visualização",["HUD de exploração","HUD de laboratório","HUD de navegação","HUD de telemetria fictícia","Painel de bússola","Painel de coordenadas demonstrativas","Radar cenográfico","Mapa estelar","Mapa topográfico ilustrativo","Visualizador de trajetória","Painel de altitude fictícia","Painel de velocidade simulada","Painel de temperatura simulada","Painel de pressão simulada","Painel de sensores fictícios","Grade holográfica","Anel de seleção 3D","Visualizador de camadas","Modo visor noturno ilustrativo","Painel de diagnóstico visual"]],
["Produtividade avançada",["Central de projetos","Planejador de objetivos","Quadro Kanban local","Linha do tempo de projeto","Gerador de pauta","Organizador de reuniões","Ata de reunião","Matriz de decisão","Mapa mental textual","Planejador de entregas","Controle de versões pessoal","Registro de aprendizados","Revisão semanal","Planejador mensal","Agenda de eventos","Gerador de checklist","Central de documentos","Organizador de referências","Painel de progresso","Relatório de produtividade"]],
["Comunicação",["Rascunho de e-mail","Rascunho de mensagem","Gerador de pauta de conversa","Lista de contatos local","Cartão de contato","Planejador de chamada","Registro de recados","Resumo de conversa","Tradutor de mensagens via web","Revisor de clareza","Revisor de tom","Gerador de perguntas","Modelo de apresentação","Roteiro de explicação","Comunicado de equipe","Convite de reunião","Lista de acompanhamento","Central de avisos","Diário de comunicação","Modelos de resposta"]],
["Conhecimento e estudo",["Flashcards locais","Criador de flashcards","Revisão espaçada","Plano de leitura","Fichamento de texto","Mapa de conceitos","Glossário pessoal","Treino de vocabulário","Prática de inglês","Prática de pronúncia","Perguntas de revisão","Simulado de estudo","Organizador de matérias","Tabela de fórmulas","Linha do tempo histórica","Atlas geográfico de estudo","Guia de leitura","Registro de dúvidas","Explicador por etapas","Painel de revisão"]],
["Criação e mídia",["Roteiro de vídeo","Storyboard textual","Planejador de cenas","Gerador de títulos","Gerador de legendas","Calendário editorial","Banco de ideias de conteúdo","Planejador de canal","Ficha de personagem","Construtor de mundos","Gerador de nomes fictícios","Paleta de cores","Guia de identidade visual","Briefing criativo","Roteiro de podcast","Estrutura de artigo","Planejador de thumbnails","Organizador de referências visuais","Ficha de projeto artístico","Revisor de texto criativo"]],
["Dados e análise",["Tabela de dados manual","Calculadora de proporções","Análise de tendências simples","Comparador de valores","Organizador de métricas","Painel de indicadores","Gerador de relatório","Diagrama de dispersão conceitual","Planejador de coleta de dados","Dicionário de dados","Validador de campos","Matriz de correlação conceitual","Análise SWOT","Matriz de risco geral","Árvore de decisão","Estimador de cenários","Conversor de unidades avançado","Analisador de listas","Resumo estatístico","Catálogo de conjuntos de dados"]],
["Casa e rotina",["Planejador de tarefas domésticas","Agenda de manutenção","Lista de organização","Inventário doméstico","Planejador de refeições","Lista de mercado inteligente","Organizador de espaços","Calendário de limpeza","Checklist de viagem","Planejador de mochila","Agenda de compromissos","Controle de garantias","Registro de equipamentos","Lista de cuidados com plantas","Planejador de estudos em casa","Rotina matinal","Rotina noturna","Planejador de lazer","Organizador de arquivos","Painel de hábitos"]],
["Bem-estar digital",["Pausa de tela","Lembrete de descanso","Diário de humor neutro","Registro de sono pessoal","Planejador de pausas","Checklist de ergonomia","Guia de postura no computador","Temporizador de alongamento leve","Modo leitura","Filtro de distrações","Organizador de notificações","Auditoria de permissões","Checklist de privacidade","Guia de atualização segura","Gerenciador de sessões locais","Lembrete de água","Planejador de equilíbrio digital","Registro de tempo de tela","Guia de segurança online","Central de bem-estar digital"]],
["Segurança defensiva",["Checklist de conta segura","Verificador de links por domínio","Guia contra phishing","Inventário de dispositivos próprios","Plano de backup","Checklist de atualização","Mapa de dados pessoais","Guia de autenticação em duas etapas","Registro de incidentes fictícios","Plano de resposta defensiva","Auditoria de configurações","Verificador de permissões locais","Guia de Wi-Fi seguro","Checklist de navegador","Plano de recuperação de conta","Organizador de cópias de segurança","Glossário de cibersegurança","Treino de identificação de golpes","Matriz de proteção de dados","Relatório de segurança pessoal"]],
["Exploração e mapas",["Planejador de rota de passeio","Lista de locais favoritos","Diário de viagem","Checklist de viagem","Conversor de coordenadas didático","Explorador de fusos horários","Mapa de constelações","Planejador de observação do céu","Bússola visual demonstrativa","Guia de mapas","Organizador de pontos de interesse","Registro de trilhas","Planejador de deslocamento","Mapa mental de cidade","Catálogo de lugares","Linha do tempo de viagem","Planejador de roteiro","Checklist de bagagem","Diário de exploração","Painel de localização manual"]],
["Simulações e cenários",["Simulador de orçamento fictício","Simulador de energia doméstica","Simulador de painel solar didático","Simulador de circuito simples","Simulador de ponte conceitual","Simulador de elevador conceitual","Simulador de tráfego fictício","Simulador de clima didático","Simulador de ecossistema","Simulador de órbita didático avançado","Simulador de lançamento de projeto","Simulador de fila","Simulador de estoque fictício","Simulador de logística","Simulador de cronograma","Simulador de capacidade","Simulador de fluxo de trabalho","Simulador de rede local didático","Simulador de sensores ambientais","Simulador de laboratório virtual"]]
];
const actions={
"Painel de status":()=>showInfo("Painel de status","Conexão: "+(navigator.onLine?"online":"offline")+". Navegador: "+navigator.userAgent),
"Relógio mundial":()=>showInfo("Relógio mundial",["São Paulo: "+new Date().toLocaleTimeString("pt-BR",{timeZone:"America/Sao_Paulo"}),"Londres: "+new Date().toLocaleTimeString("pt-BR",{timeZone:"Europe/London"}),"Nova York: "+new Date().toLocaleTimeString("pt-BR",{timeZone:"America/New_York"}),"Tóquio: "+new Date().toLocaleTimeString("pt-BR",{timeZone:"Asia/Tokyo"})].join("\n")),
"Calendário":()=>showInfo("Calendário",new Date().toLocaleDateString("pt-BR",{weekday:"long",year:"numeric",month:"long",day:"numeric"})),
"Agenda diária":()=>showPrompt("Agenda diária","Anote seus compromissos para hoje:"),
"Temporizador":()=>showPrompt("Temporizador","Digite a duração em segundos:",v=>{const n=Number(v);if(!Number.isFinite(n)||n<=0||n>86400)return "Informe um valor entre 1 e 86400 segundos.";setTimeout(()=>notify("Temporizador","Seu tempo terminou."),n*1000);return "Temporizador iniciado."}),
"Alarme local":()=>showPrompt("Alarme local","Em quantos minutos devo avisar?",v=>{const n=Number(v);if(!Number.isFinite(n)||n<=0||n>1440)return "Informe minutos entre 1 e 1440.";setTimeout(()=>notify("Alarme JARVIS","Hora do seu lembrete."),n*60000);return "Alarme programado enquanto esta página permanecer aberta."}),
"Contagem regressiva":()=>showPrompt("Contagem regressiva","Digite os segundos:",v=>{const n=Number(v);if(!Number.isFinite(n)||n<1||n>3600)return "Use de 1 a 3600 segundos.";let left=Math.floor(n);const id=setInterval(()=>{left--;if(left<=0){clearInterval(id);notify("Contagem finalizada","Tempo encerrado.")}},1000);return "Contagem iniciada: "+left+" segundos."}),
"Lembretes locais":()=>showPrompt("Lembrete","O que devo lembrar?",v=>{const a=JSON.parse(localStorage.getItem("jarvis-reminders")||"[]");a.push({text:v,at:new Date().toLocaleString("pt-BR")});localStorage.setItem("jarvis-reminders",JSON.stringify(a));return "Lembrete salvo neste navegador."}),
"Modo foco":()=>{document.body.classList.toggle("focus-mode");return showInfo("Modo foco",document.body.classList.contains("focus-mode")?"Modo foco ativado.":"Modo foco desativado.")},
"Calculadora científica":()=>showPrompt("Calculadora","Digite uma expressão usando números e + - * / % ( ) ^:",v=>safeMath(v)),
"Porcentagem":()=>showPrompt("Porcentagem","Digite valor e percentual separados por vírgula. Ex.: 250,15",v=>{const p=v.split(",").map(Number);return p.length===2&&p.every(Number.isFinite)?String(p[0]*p[1]/100):"Formato inválido."}),
"Regra de três":()=>showPrompt("Regra de três","Digite A,B,C separados por vírgula:",v=>{const p=v.split(",").map(Number);return p.length===3&&p.every(Number.isFinite)&&p[0]!==0?String(p[1]*p[2]/p[0]):"Formato inválido."}),
"Média":()=>showPrompt("Média","Digite números separados por vírgula:",v=>{const p=v.split(",").map(Number);return p.length&&p.every(Number.isFinite)?String(p.reduce((a,b)=>a+b,0)/p.length):"Lista inválida."}),
"Mediana":()=>showPrompt("Mediana","Digite números separados por vírgula:",v=>{const p=v.split(",").map(Number).sort((a,b)=>a-b);return p.length&&p.every(Number.isFinite)?String(p.length%2?p[(p.length-1)/2]:(p[p.length/2-1]+p[p.length/2])/2):"Lista inválida."}),
"Conversor de temperatura":()=>showPrompt("Temperatura","Digite C,valor ou F,valor. Ex.: C,25",v=>{const p=v.split(",");const n=Number(p[1]);if(!Number.isFinite(n))return "Valor inválido.";return p[0].toUpperCase()==="C"?((n*9/5)+32).toFixed(2)+" °F":p[0].toUpperCase()==="F"?((n-32)*5/9).toFixed(2)+" °C":"Use C ou F."}),
"Conversor de distância":()=>convert("Distância","km-mi ou mi-km",1.609344),
"Conversor de massa":()=>convert("Massa","kg-lb ou lb-kg",2.20462262),
"Conversor de volume":()=>convert("Volume","l-gal ou gal-l",0.264172),
"Conversor de tempo":()=>showPrompt("Tempo","Digite a quantidade de minutos:",v=>{const n=Number(v);return Number.isFinite(n)?n+" minuto(s) = "+n*60+" segundos = "+(n/60).toFixed(2)+" horas":"Valor inválido."}),
"Bloco de notas salvo":()=>showPrompt("Bloco de notas","Digite uma nota para salvar:",v=>{const a=JSON.parse(localStorage.getItem("jarvis-notes")||"[]");a.push({text:v,at:new Date().toLocaleString("pt-BR")});localStorage.setItem("jarvis-notes",JSON.stringify(a));return "Nota salva no aparelho."}),
"Lista de tarefas":()=>showPrompt("Nova tarefa","Digite a tarefa:",v=>{const a=JSON.parse(localStorage.getItem("jarvis-tasks")||"[]");a.push({text:v,done:false});localStorage.setItem("jarvis-tasks",JSON.stringify(a));return "Tarefa adicionada. Total: "+a.length}),
"Checklist":()=>showPrompt("Checklist","Digite itens separados por ponto e vírgula:",v=>{const a=v.split(";").map(x=>x.trim()).filter(Boolean);localStorage.setItem("jarvis-checklist",JSON.stringify(a.map(text=>({text,done:false}))));return a.length+" itens salvos."}),
"Rascunho rápido":()=>showPrompt("Rascunho","Digite o texto:",v=>{localStorage.setItem("jarvis-draft",v);return "Rascunho guardado."}),
"Contador de palavras":()=>showPrompt("Contador de palavras","Cole o texto:",v=>String(v.trim()?v.trim().split(/\s+/).length:0)+" palavra(s)."),
"Contador de caracteres":()=>showPrompt("Contador de caracteres","Cole o texto:",v=>v.length+" caractere(s)."),
"Organizador de ideias":()=>showPrompt("Organizador de ideias","Digite uma ideia:",v=>{const a=JSON.parse(localStorage.getItem("jarvis-ideas")||"[]");a.push(v);localStorage.setItem("jarvis-ideas",JSON.stringify(a));return "Ideia registrada."}),
"Plano de estudos":()=>showPrompt("Plano de estudos","Qual matéria deseja estudar?",v=>{localStorage.setItem("jarvis-study",v);return "Matéria registrada: "+v}),
"Pomodoro":()=>{let left=1500;showInfo("Pomodoro","Sessão de foco de 25 minutos iniciada. Mantenha esta página aberta.");const id=setInterval(()=>{left--;if(left<=0){clearInterval(id);notify("Pomodoro","Sessão concluída. Faça uma pausa.")}},1000)},
"Histórico de comandos":()=>showInfo("Histórico",JSON.parse(localStorage.getItem("jarvis-history")||"[]").slice(-30).join("\n")||"Ainda não há comandos registrados."),
"Pesquisa na web":()=>searchPrompt("https://www.google.com/search?q=","O que deseja pesquisar?"),
"Pesquisa de imagens":()=>searchPrompt("https://www.google.com/search?tbm=isch&q=","Que imagem deseja encontrar?"),
"Pesquisa de vídeos":()=>searchPrompt("https://www.youtube.com/results?search_query=","Que vídeo deseja encontrar?"),
"Pesquisa na Wikipédia":()=>searchPrompt("https://pt.wikipedia.org/w/index.php?search=","Qual assunto deseja consultar?"),
"Resumo de texto":()=>showPrompt("Resumo de texto","Cole o texto para extrair uma visão geral:",v=>{const s=v.replace(/\s+/g," ").trim();return s.length>500?s.slice(0,500)+"…":s}),
"Dicionário":()=>searchPrompt("https://www.google.com/search?q=significado+de+","Qual palavra deseja consultar?"),
"Sinônimos":()=>searchPrompt("https://www.google.com/search?q=sin%C3%B4nimos+de+","Qual palavra?"),
"Tradução via web":()=>searchPrompt("https://translate.google.com/?sl=auto&tl=pt&text=","Qual texto deseja traduzir?"),
"Pesquisa acadêmica":()=>searchPrompt("https://scholar.google.com/scholar?q=","Qual tema acadêmico?"),
"Pesquisa de notícias":()=>searchPrompt("https://news.google.com/search?q=","Qual notícia deseja procurar?"),
"Abrir YouTube":()=>openUrl("https://youtube.com"),
"Abrir Google Maps":()=>openUrl("https://maps.google.com"),
"Abrir Gmail":()=>openUrl("https://mail.google.com"),
"Abrir Drive":()=>openUrl("https://drive.google.com"),
"Abrir GitHub":()=>openUrl("https://github.com"),
"Abrir Spotify Web":()=>openUrl("https://open.spotify.com"),
"Abrir Wikipedia":()=>openUrl("https://pt.wikipedia.org"),
"Abrir Reddit":()=>openUrl("https://www.reddit.com"),
"Abrir notícias":()=>openUrl("https://news.google.com"),
"Teste de conexão":()=>showInfo("Conexão",navigator.onLine?"O navegador informa que está online.":"O navegador informa que está offline."),
"Modo VR":()=>clickIf("view-vr"),
"Ativar câmera":()=>clickIf("cameraBtn"),
"Rastreamento de mãos":()=>clickIf("handBtn"),
"Reconhecimento de objetos":()=>clickIf("objectBtn"),
"Central holográfica":()=>clickIf("view-home"),
"Tela cheia":()=>clickIf("fullBtn"),
"Modo paisagem":()=>showInfo("Modo paisagem","Gire o aparelho para a horizontal. O navegador pode não permitir travar a orientação."),
"Painel de imagens":()=>clickIf("view-vr"),
"Galeria de resultados":()=>clickIf("view-vr"),
"Modo apresentação":()=>{document.body.classList.toggle("presentation-mode");showInfo("Apresentação","Modo de apresentação alternado.")},
"Bateria do aparelho":()=>{if(navigator.getBattery)navigator.getBattery().then(b=>showInfo("Bateria",Math.round(b.level*100)+"%"+(b.charging?" • carregando":"")));else showInfo("Bateria","Este navegador não disponibiliza a leitura da bateria.")},
"Informações do navegador":()=>showInfo("Navegador",navigator.userAgent),
"Resolução da tela":()=>showInfo("Tela",screen.width+" × "+screen.height+" px; área disponível "+innerWidth+" × "+innerHeight+" px."),
"Idioma do sistema":()=>showInfo("Idioma",navigator.language),
"Fuso horário":()=>showInfo("Fuso horário",Intl.DateTimeFormat().resolvedOptions().timeZone),
"Status de rede":()=>showInfo("Rede",navigator.onLine?"Online":"Offline"),
"Compartilhar página":()=>{if(navigator.share)navigator.share({title:document.title,url:location.href}).catch(()=>{});else showInfo("Compartilhar","Compartilhamento nativo não suportado.")},
"Copiar texto":()=>showPrompt("Copiar texto","Digite o texto:",v=>{navigator.clipboard?.writeText(v);return "Pedido de cópia enviado ao navegador."}),
"Vibração compatível":()=>{if(navigator.vibrate)navigator.vibrate(150);else showInfo("Vibração","Este navegador não oferece vibração para páginas.")},
"Instalar como aplicativo":()=>showInfo("Instalação","Use o menu do navegador e escolha Adicionar à tela inicial, se disponível."),
"Metas":()=>showPrompt("Meta","Digite uma meta:",v=>{const a=JSON.parse(localStorage.getItem("jarvis-goals")||"[]");a.push(v);localStorage.setItem("jarvis-goals",JSON.stringify(a));return "Meta salva."}),
"Rotina diária":()=>showPrompt("Rotina","Descreva sua rotina:",v=>{localStorage.setItem("jarvis-routine",v);return "Rotina salva neste navegador."}),
"Lista de compras":()=>showPrompt("Compras","Digite os itens separados por vírgula:",v=>{localStorage.setItem("jarvis-shopping",v);return "Lista guardada."}),
"Planejador semanal":()=>showPrompt("Planejador","Digite seu plano para a semana:",v=>{localStorage.setItem("jarvis-week",v);return "Plano semanal salvo."}),
"Controle de hábitos":()=>showPrompt("Hábito","Qual hábito deseja acompanhar?",v=>{const a=JSON.parse(localStorage.getItem("jarvis-habits")||"[]");a.push({name:v,created:new Date().toLocaleDateString("pt-BR")});localStorage.setItem("jarvis-habits",JSON.stringify(a));return "Hábito adicionado."}),
"Diário de bordo":()=>showPrompt("Diário","Escreva uma entrada:",v=>{const a=JSON.parse(localStorage.getItem("jarvis-diary")||"[]");a.push({date:new Date().toLocaleString("pt-BR"),text:v});localStorage.setItem("jarvis-diary",JSON.stringify(a));return "Entrada salva."}),
"Prioridades":()=>showPrompt("Prioridades","Liste suas prioridades:",v=>{localStorage.setItem("jarvis-priorities",v);return "Prioridades salvas."}),
"Matriz urgente/importante":()=>showInfo("Matriz de prioridades","Divida tarefas em urgente e importante; importante não urgente; urgente não importante; nem urgente nem importante."),
"Registro de sessões":()=>showInfo("Sessão","Aberto desde "+new Date(performance.timeOrigin).toLocaleTimeString("pt-BR")),
"Exportar notas":()=>{downloadText("jarvis-notas.json",localStorage.getItem("jarvis-notes")||"[]");showInfo("Exportação","Arquivo de notas preparado para baixar.")},
"Sorteador":()=>showPrompt("Sorteador","Digite opções separadas por vírgula:",v=>{const a=v.split(",").map(x=>x.trim()).filter(Boolean);return a.length?"Escolhido: "+a[Math.floor(Math.random()*a.length)]:"Nenhuma opção."}),
"Número aleatório":()=>showPrompt("Número aleatório","Digite mínimo e máximo separados por vírgula:",v=>{const p=v.split(",").map(Number);return p.length===2&&p.every(Number.isFinite)&&p[0]<=p[1]?String(Math.floor(Math.random()*(p[1]-p[0]+1))+p[0]):"Intervalo inválido."}),
"Dado virtual":()=>showInfo("Dado virtual","Resultado: "+(1+Math.floor(Math.random()*6))),
"Cara ou coroa":()=>showInfo("Cara ou coroa",Math.random()<.5?"Cara":"Coroa"),
"Gerador de ideias":()=>showInfo("Ideia","Experimente aprender algo novo e transformar em um pequeno projeto."),
"Quiz rápido":()=>showInfo("Quiz","Qual é o maior planeta do Sistema Solar? Júpiter."),
"Perguntas de conhecimento":()=>searchPrompt("https://www.google.com/search?q=","Qual pergunta deseja pesquisar?"),
"Curiosidades":()=>searchPrompt("https://www.google.com/search?q=curiosidades+","Sobre qual tema?"),
"Abrir jogos web":()=>openUrl("https://www.crazygames.com"),
"Modo gamer":()=>{document.body.classList.toggle("gamer-mode");showInfo("Modo gamer","Interface gamer alternada.")},
"Central de privacidade":()=>showInfo("Privacidade","A câmera e o microfone só devem ser ativados após sua ação. Dados locais ficam no armazenamento deste navegador."),
"Permissões do site":()=>showInfo("Permissões","Gerencie câmera e microfone nas configurações do site no navegador."),
"Verificar HTTPS":()=>showInfo("Conexão segura",location.protocol==="https:"?"Esta página está usando HTTPS.":"Esta página não está usando HTTPS."),
"Gerador de senha local":()=>showPrompt("Senha","Quantidade de caracteres (8 a 40):",v=>{const n=Number(v);if(!Number.isInteger(n)||n<8||n>40)return "Use um tamanho de 8 a 40.";const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";const a=new Uint32Array(n);crypto.getRandomValues(a);return Array.from(a,x=>chars[x%chars.length]).join("")}),
"Dica de senha segura":()=>showInfo("Segurança","Use senhas longas e únicas. Não compartilhe códigos de acesso."),
"Bloqueio visual":()=>{document.body.classList.toggle("privacy-screen");showInfo("Tela de privacidade","Filtro visual alternado.")},
"Pausa de privacidade":()=>{if(window.speechSynthesis)window.speechSynthesis.cancel();clickIf("stopCameraBtn");showInfo("Privacidade","Áudio interrompido e câmera desligada, se estava ativa.")},
"Status da câmera":()=>showInfo("Câmera",document.getElementById("cameraVideo")?.srcObject?"Câmera ativa":"Câmera desligada"),
"Status do microfone":()=>showInfo("Microfone","O microfone só é solicitado quando você inicia o comando de voz."),
"Guia de segurança":()=>showInfo("Segurança","Revise permissões do navegador e mantenha o sistema atualizado."),
"Editor de texto":()=>showPrompt("Editor","Digite um texto:",v=>{downloadText("jarvis-texto.txt",v);return "Texto preparado para baixar."}),
"Formatador JSON":()=>showPrompt("Formatador JSON","Cole um JSON:",v=>{try{return JSON.stringify(JSON.parse(v),null,2)}catch{return "JSON inválido."}}),
"Validador JSON":()=>showPrompt("Validador JSON","Cole um JSON:",v=>{try{JSON.parse(v);return "JSON válido."}catch(e){return "JSON inválido: "+e.message}}),
"Codificador Base64":()=>showPrompt("Base64","Texto para codificar:",v=>btoa(unescape(encodeURIComponent(v)))),
"Decodificador Base64":()=>showPrompt("Base64","Texto Base64:",v=>{try{return decodeURIComponent(escape(atob(v)))}catch{return "Base64 inválido."}}),
"Gerador UUID":()=>showInfo("UUID",crypto.randomUUID?crypto.randomUUID():"UUID não suportado neste navegador."),
"Visualizador de JSON":()=>clickFeature("Formatador JSON"),
"Teste de expressão":()=>clickFeature("Calculadora científica"),
"Documentação web":()=>openUrl("https://developer.mozilla.org/pt-BR/"),
"Atalhos de teclado":()=>showInfo("Atalhos","Ctrl/Cmd + K: busca de módulos. Esc: fecha esta janela."),
"Comandos por voz":()=>clickIf("voiceBtn"),
"Resposta falada":()=>showPrompt("Resposta falada","Digite o que deseja ouvir:",v=>{if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(v);u.lang="pt-BR";speechSynthesis.speak(u);return "Leitura iniciada."}return "Leitura indisponível."}),
"Perguntar sobre imagem":()=>clickIf("cameraBtn"),
"Mostrar imagens":()=>searchPrompt("https://www.google.com/search?tbm=isch&q=","Que imagens deseja ver?"),
"Explicar assunto":()=>searchPrompt("https://www.google.com/search?q=explica%C3%A7%C3%A3o+","Qual assunto deseja entender?"),
"Criar resumo":()=>clickFeature("Resumo de texto"),
"Plano passo a passo":()=>showPrompt("Plano","Qual objetivo deseja dividir em etapas?",v=>{localStorage.setItem("jarvis-plan",v);return "Objetivo salvo. Use a lista de tarefas para registrar etapas."}),
"Modo pergunta e resposta":()=>showInfo("Perguntas e respostas","Respostas geradas por IA exigem um provedor conectado."),
"Comandos personalizados":()=>showPrompt("Comando personalizado","Digite nome e ação separados por dois pontos:",v=>{const i=v.indexOf(":");if(i<1)return "Formato inválido.";const a=JSON.parse(localStorage.getItem("jarvis-custom")||"[]");a.push({name:v.slice(0,i).trim(),action:v.slice(i+1).trim()});localStorage.setItem("jarvis-custom",JSON.stringify(a));return "Comando salvo."}),
"Laboratório holográfico 3D":()=>openHoloLab(),
"Projetista de armadura (conceitual)":()=>showPrompt("Projetista conceitual","Descreva a aparência e o objetivo não funcional da armadura:",v=>"Conceito registrado: "+v+". Posso ajudar com estética, ergonomia e materiais seguros; não projeto armas ou sistemas de combate."),
"Simulador de engenharia":()=>showPrompt("Simulador de engenharia","Informe uma hipótese ou componente para análise conceitual:",v=>"Hipótese registrada: "+v+". Resultado real exige dados, modelos validados e supervisão técnica."),
"Análise de materiais":()=>showPrompt("Análise de materiais","Informe o material e a propriedade que deseja estudar:",v=>"Consulta preparada para: "+v+". Posso comparar propriedades publicadas, sem certificar segurança estrutural."),
"Análise física e química":()=>showPrompt("Análise científica","Qual fenômeno ou material deseja estudar?",v=>"Tema registrado: "+v+". A análise será educativa; não substitui laboratório ou profissional."),
"Painel HUD de demonstração":()=>showInfo("HUD de demonstração","HUD fictício ativo: mapa ilustrativo, bússola visual, telemetria cenográfica e indicadores sem conexão com equipamento real."),
"Mapa tático fictício":()=>showInfo("Mapa de cenário","Mapa cenográfico aberto. Não contém rastreamento real nem recomenda ações contra pessoas."),
"Monitor de energia simulado":()=>showInfo("Energia simulada","NÚCLEO: 98% • CARGA: ESTÁVEL • FONTE: DADOS FICTÍCIOS. Nenhum reator ou bateria real está conectado."),
"Diagnóstico de danos simulado":()=>showInfo("Diagnóstico simulado","Integridade visual: 100% • Sensores: demonstração • Nenhum dano físico foi medido."),
"Simulador de voo":()=>showInfo("Simulador de voo","Ambiente virtual demonstrativo. Não envia comandos a drones, veículos ou aeronaves."),
"Identificação visual consentida":()=>showInfo("Identificação visual","Posso ajudar a classificar objetos não sensíveis na câmera. Não identifico pessoas nem faço reconhecimento facial."),
"Analisador de cenário seguro":()=>showPrompt("Analisador de cenário","Descreva um cenário fictício para avaliar riscos gerais:",v=>"Riscos gerais a revisar: ambiente, distância, obstáculos, comunicação e plano de emergência. Cenário: "+v),
"Central de aliados (rascunhos)":()=>showPrompt("Central de aliados","Escreva uma mensagem para preparar um rascunho:",v=>"Rascunho preparado (não enviado): "+v),
"Controle de robôs em sandbox":()=>showInfo("Robôs em sandbox","Painel virtual disponível para comandos fictícios. Não controla motores, ferramentas ou máquinas reais."),
"Auditoria defensiva de rede":()=>showInfo("Auditoria defensiva","Modo educativo: inventário de ativos próprios, atualização, autenticação forte e revisão de logs. Sem invasão ou acesso não autorizado."),
"Análise de criptografia didática":()=>showPrompt("Criptografia didática","Digite um conceito ou cifra clássica para estudar:",v=>"Roteiro didático preparado para: "+v+". Não quebra contas, senhas ou criptografia de terceiros."),
"Reconstrução de cena fictícia":()=>showPrompt("Reconstrução de cena","Descreva uma cena fictícia e as evidências inventadas:",v=>"Quadro de reconstrução conceitual criado para: "+v+". Evidências reais exigem cadeia de custódia e análise especializada."),
"Gestão Stark simulada":()=>showInfo("Gestão Stark","Painel empresarial fictício: projetos 4 • orçamento demonstrativo • alertas 0. Sem conexão com empresas ou contas reais."),
"Esquadrão de drones virtual":()=>showInfo("Esquadrão virtual","Unidades virtuais: 3 • status: simulação • controle físico desativado."),
"Protocolo Ficha Limpa (simulação)":()=>showInfo("Ficha Limpa — simulação","Protocolo demonstrativo: sistemas virtuais encerrados. Nenhuma máquina, armadura ou dispositivo real foi afetado."),
"Coordenação Legião de Ferro (simulação)":()=>showInfo("Legião de Ferro","Unidades cenográficas: 5 • coordenação virtual. Não controla robôs reais nem executa missões."),
"Verônica / Hulkbuster (simulação)":()=>showInfo("Verônica / Hulkbuster","Interface conceitual de montagem e diagnóstico visual. Sem controle de atuadores, armamentos ou equipamento real."),
"Monitor biométrico demonstrativo":()=>showInfo("Monitor biométrico","Sem sensor conectado. Não há leitura de sinais vitais nem avaliação médica."),
"Laboratório de novos materiais":()=>showPrompt("Novos materiais","Qual propriedade deseja investigar (resistência, condutividade, densidade etc.)?",v=>"Plano de pesquisa bibliográfica criado para: "+v+". Não é possível criar ou validar um elemento químico pelo navegador."),
"Ajuda do JARVIS":()=>showInfo("Ajuda","Pesquise um módulo pelo nome ou escolha uma categoria. Alguns recursos dependem do navegador, permissões ou serviços externos.")
};
const descriptions={
"Laboratório de software":"Planejamento, documentação e qualidade de projetos digitais.",
"Ciência e pesquisa":"Exploração científica educativa, hipóteses e organização de experiências.",
"Engenharia e oficina":"Desenho conceitual, materiais, protótipos e validação segura.",
"Robótica virtual":"Ambiente sandbox para estudar lógica e componentes robóticos.",
"HUD e visualização":"Painéis cenográficos, mapas e visualizações demonstrativas.",
"Produtividade avançada":"Projetos, tarefas, decisões e acompanhamento pessoal.",
"Comunicação":"Rascunhos e organização de mensagens; nada é enviado automaticamente.",
"Conhecimento e estudo":"Ferramentas para organizar conteúdos e praticar aprendizagem.",
"Criação e mídia":"Planejamento de conteúdo, roteiros e projetos criativos.",
"Dados e análise":"Organização e análise básica de informações fornecidas por você.",
"Casa e rotina":"Planejamento de tarefas e organização cotidiana.",
"Bem-estar digital":"Pausas, ergonomia e hábitos digitais equilibrados.",
"Segurança defensiva":"Privacidade e proteção de contas e dispositivos próprios.",
"Exploração e mapas":"Planejamento e organização de passeios e mapas de estudo.",
"Simulações e cenários":"Modelos didáticos fictícios, sem controle de equipamentos reais."
};
for(const [category,names] of groups){for(const name of names){if(!actions[name])actions[name]=()=>showPrompt(name,"Painel "+category+". Descreva o que deseja planejar, estudar ou registrar:",v=>{const key="jarvis-module-"+name.toLowerCase().replace(/[^a-z0-9]+/g,"-");const old=JSON.parse(localStorage.getItem(key)||"[]");old.push({text:v,at:new Date().toLocaleString("pt-BR")});localStorage.setItem(key,JSON.stringify(old));return "Registro salvo neste aparelho. Este painel organiza informações; não executa operações físicas nem substitui ferramentas especializadas."})}}

function openHoloLab(){
let panel=document.getElementById("holoLab");if(panel){panel.remove();return}
panel=document.createElement("section");panel.id="holoLab";panel.style.cssText="position:fixed;z-index:9999;inset:5vh 4vw;background:#041426f5;border:1px solid #39dfff;border-radius:16px;box-shadow:0 0 40px #00bfff55;padding:16px;color:#dffaff;display:flex;flex-direction:column;align-items:center;gap:12px;overflow:auto";
const head=document.createElement("header");head.style.cssText="width:100%;display:flex;justify-content:space-between;align-items:center;font:14px Orbitron,Arial";head.textContent="LABORATÓRIO HOLOGRÁFICO 3D";
const close=document.createElement("button");close.textContent="Fechar";close.className="btn";close.onclick=()=>panel.remove();head.append(close);
const stage=document.createElement("div");stage.style.cssText="width:min(72vw,340px);height:min(48vh,300px);display:grid;place-items:center;perspective:700px;touch-action:none;border:1px solid #1d6486;border-radius:12px;background:radial-gradient(ellipse,#0a3550,#03101e)";
const cube=document.createElement("div");cube.style.cssText="width:110px;height:110px;position:relative;transform-style:preserve-3d;transform:rotateX(-22deg) rotateY(30deg);transition:transform .05s linear";
for(let i=0;i<6;i++){const face=document.createElement("div");face.style.cssText="position:absolute;inset:0;border:2px solid #75efff;background:#0ba8d522;box-shadow:inset 0 0 24px #27dfff55,0 0 12px #23cfff66;";const transforms=["translateZ(55px)","rotateY(180deg) translateZ(55px)","rotateY(90deg) translateZ(55px)","rotateY(-90deg) translateZ(55px)","rotateX(90deg) translateZ(55px)","rotateX(-90deg) translateZ(55px)"];face.style.transform=transforms[i];cube.append(face)}
stage.append(cube);let rx=-22,ry=30,drag=false,lastX=0,lastY=0;
stage.addEventListener("pointerdown",e=>{drag=true;lastX=e.clientX;lastY=e.clientY;stage.setPointerCapture(e.pointerId)});
stage.addEventListener("pointermove",e=>{if(!drag)return;ry+=(e.clientX-lastX)*.8;rx-=(e.clientY-lastY)*.8;lastX=e.clientX;lastY=e.clientY;cube.style.transform="rotateX("+rx+"deg) rotateY("+ry+"deg)"});
stage.addEventListener("pointerup",()=>drag=false);stage.addEventListener("pointercancel",()=>drag=false);
const hint=document.createElement("p");hint.textContent="Arraste com o dedo ou mouse para girar o holograma. Modelo geométrico demonstrativo, sem física ou peças reais.";hint.style.cssText="text-align:center;color:#8bc9dc;font:12px Rajdhani,Arial";
const reset=document.createElement("button");reset.className="btn";reset.textContent="Centralizar modelo";reset.onclick=()=>{rx=-22;ry=30;cube.style.transform="rotateX(-22deg) rotateY(30deg)"};
panel.append(head,stage,hint,reset);document.body.append(panel)
}

function showInfo(t,msg){const d=$m("moduleModal");d.querySelector("h3").textContent=t;d.querySelector("p").textContent=String(msg);d.querySelector("input").hidden=true;d.querySelector(".modal-actions").hidden=false;d.showModal?.();if(!d.open)d.setAttribute("open","")}
function showPrompt(t,h,fn){const d=$m("moduleModal");d.querySelector("h3").textContent=t;d.querySelector("p").textContent=h;const i=d.querySelector("input");i.hidden=false;i.value="";d.querySelector(".modal-actions").hidden=false;d._run=fn;d.showModal?.();if(!d.open)d.setAttribute("open","");i.focus()}
function notify(t,b){if("Notification"in window&&Notification.permission==="granted")new Notification(t,{body:b});else showInfo(t,b)}
function openUrl(u){window.open(u,"_blank","noopener,noreferrer");return "Abrindo página."}
function searchPrompt(base,label){showPrompt("Pesquisa",label,v=>{openUrl(base+encodeURIComponent(v));return "Pesquisa aberta em outra aba."})}
function clickIf(id){if(id.startsWith("view-")){const nav=document.querySelector('.nav[data-view="'+id.slice(5)+'"]');if(nav){nav.click();return "Módulo aberto."}}const e=$m(id);if(e&&!e.disabled){e.click();return "Comando enviado."}return showInfo("Recurso","Este recurso não está disponível nesta tela ou depende de permissão.")}
function clickFeature(n){return actions[n]?.()||showInfo(n,"Módulo não disponível.")}
function safeMath(s){if(!/^[0-9+\-*/().%\s^]+$/.test(s))return "Expressão inválida.";try{const r=Function('"use strict";return ('+s.replace(/\^/g,"**")+')')();return Number.isFinite(r)?String(r):"Resultado inválido."}catch{return "Não consegui calcular."}}
function convert(t,h,f){return showPrompt(t,"Digite valor e direção: "+h+". Ex.: 10,km-mi",v=>{const p=v.split(",");const n=Number(p[0]);if(!Number.isFinite(n))return "Valor inválido.";return /-/.test(p[1]||"")?(n*f).toFixed(3):(n/f).toFixed(3)})}
function downloadText(n,c){const a=document.createElement("a");const u=URL.createObjectURL(new Blob([c],{type:"text/plain;charset=utf-8"}));a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}

groups.push(["Garagem holográfica",["Montagem e desmontagem — Tesla Model S"]]);
function moduleWorkspace(item){
 let root=document.getElementById("moduleWorkspace");
 if(!root){root=document.createElement("section");root.id="moduleWorkspace";root.className="module-workspace";document.body.append(root)}
 root.replaceChildren();root.hidden=false;
 const head=document.createElement("header");head.className="workspace-head";
 const brand=document.createElement("div");brand.innerHTML='<small>J.A.R.V.I.S. • ESTAÇÃO DE TRABALHO</small><h2></h2>';brand.querySelector("h2").textContent=item.name;
 const close=document.createElement("button");close.className="btn";close.textContent="Voltar aos módulos";close.onclick=()=>{root.hidden=true};
 head.append(brand,close);root.append(head);
 const meta=document.createElement("div");meta.className="workspace-meta";meta.textContent=item.category+" • PAINEL INDIVIDUAL";root.append(meta);
 if(item.name==="Montagem e desmontagem — Tesla Model S"){buildTeslaWorkspace(root);return}
 const grid=document.createElement("div");grid.className="workspace-grid";
 const left=document.createElement("section");left.className="workspace-panel";
 const intro=document.createElement("p");intro.textContent=descriptions[item.category]||"Ferramenta dedicada para esta função.";
 const label=document.createElement("label");label.textContent=item.category==="Cálculos"?"Valores ou expressão":item.category==="Pesquisa"?"Tema da pesquisa":item.category==="Produtividade"?"Informação para organizar":"Entrada deste módulo";
 const field=document.createElement("textarea");field.placeholder="Digite ou cole as informações que deseja trabalhar neste módulo...";
 const actionsRow=document.createElement("div");actionsRow.className="workspace-actions";
 const save=document.createElement("button");save.className="primary";save.textContent="Salvar neste módulo";
 const clear=document.createElement("button");clear.className="btn";clear.textContent="Limpar";
 actionsRow.append(save,clear);left.append(intro,label,field,actionsRow);
 const right=document.createElement("section");right.className="workspace-panel";
 const outputTitle=document.createElement("h3");outputTitle.textContent="RESULTADO / REGISTROS";
 const output=document.createElement("div");output.className="workspace-output";output.textContent="Este espaço mostra o resultado ou os registros salvos por este módulo.";
 const original=document.createElement("button");original.className="btn";original.textContent="Abrir ferramenta específica";
 right.append(outputTitle,output,original);grid.append(left,right);root.append(grid);
 const key="jarvis-workspace-"+item.name.toLowerCase().replace(/[^a-z0-9]+/g,"-");
 const read=()=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}};
 const render=()=>{const entries=read();output.replaceChildren();if(!entries.length){output.textContent="Nenhum registro salvo ainda.";return}entries.slice().reverse().forEach(entry=>{const card=document.createElement("article");card.className="workspace-entry";const p=document.createElement("p");p.textContent=entry.text;const small=document.createElement("small");small.textContent=entry.date;card.append(p,small);output.append(card)})};
 save.onclick=()=>{const value=field.value.trim();if(!value){output.textContent="Digite alguma informação antes de salvar.";return}const entries=read();entries.push({text:value,date:new Date().toLocaleString("pt-BR")});localStorage.setItem(key,JSON.stringify(entries));field.value="";render()};
 clear.onclick=()=>{field.value=""};
 original.onclick=()=>{if(actions[item.name]){actions[item.name]();}else{output.textContent="Este módulo ainda não possui integração externa. O painel local permite registrar e organizar dados."}};
 render();
}
function buildTeslaWorkspace(root){
 const note=document.createElement("p");note.className="tesla-note";note.textContent="Visualizador 3D por arquivo: carregue um modelo GLB/GLTF do Tesla Model S que você tenha direito de usar. A fidelidade visual e a separação das peças dependem do arquivo conter as peças reais separadas.";
 const controls=document.createElement("div");controls.className="tesla-controls";
 const file=document.createElement("input");file.type="file";file.accept=".glb,.gltf,model/gltf-binary,model/gltf+json";file.setAttribute("aria-label","Carregar modelo 3D GLB ou GLTF");
 const explode=document.createElement("button");explode.className="primary";explode.textContent="Separar peças";
 const assemble=document.createElement("button");assemble.className="btn";assemble.textContent="Montar peças";
 const reset=document.createElement("button");reset.className="btn";reset.textContent="Centralizar";
 const status=document.createElement("span");status.textContent="AGUARDANDO MODELO 3D";
 controls.append(file,explode,assemble,reset,status);
 const stage=document.createElement("div");stage.className="tesla-stage";stage.innerHTML='<div class="tesla-empty"><b>TESLA MODEL S • HOLOGRAMA</b><span>Carregue um arquivo 3D para iniciar</span><small>Gestos: pinça = separar/selecionar • mão aberta = montar</small></div>';
 const footer=document.createElement("p");footer.className="tesla-note";footer.textContent="Dica: ative a câmera e o rastreamento de mãos no Modo VR. A detecção de gestos depende de a câmera estar ativa e do modelo ter peças separáveis.";
 root.append(note,controls,stage,footer);
 let scene,renderer,camera,model,parts=[],initial=[],raf=0,threeReady=null,drag=false,lastX=0,lastY=0,rx=-.12,ry=.5,exploded=false;
 async function initThree(){
  if(threeReady)return threeReady;
  threeReady=(async()=>{
   const THREE=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
   const {GLTFLoader}=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js");
   const {OrbitControls}=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js");
   return {THREE,GLTFLoader,OrbitControls};
  })();return threeReady;
 }
 function animate(){if(!renderer)return;raf=requestAnimationFrame(animate);renderer.render(scene,camera)}
 function setExploded(on){
  exploded=on;parts.forEach((p,i)=>{const base=initial[i];const dir=base.clone().sub(model.position);if(dir.length()<.001)dir.set((i%3)-1,1,((i+1)%3)-1);dir.normalize();const amount=on?(.35+(i%4)*.08):0;p.position.copy(base).addScaledVector(dir,amount)});status.textContent=on?"PEÇAS SEPARADAS":"MODELO MONTADO";
 }
 async function loadFile(f){
  if(!f)return;status.textContent="CARREGANDO MODELO...";
  try{
   const {THREE,GLTFLoader,OrbitControls}=await initThree();
   if(renderer){cancelAnimationFrame(raf);renderer.dispose();stage.replaceChildren()}
   scene=new THREE.Scene();scene.background=new THREE.Color(0x031321);
   camera=new THREE.PerspectiveCamera(40,Math.max(1,stage.clientWidth)/Math.max(1,stage.clientHeight),.01,1000);camera.position.set(4,2.7,5);
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(stage.clientWidth,stage.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;stage.append(renderer.domElement);
   scene.add(new THREE.HemisphereLight(0x9beaff,0x07111d,2));const light=new THREE.DirectionalLight(0xffffff,2.5);light.position.set(4,7,5);scene.add(light);
   const url=URL.createObjectURL(f);const gltf=await new GLTFLoader().loadAsync(url);URL.revokeObjectURL(url);model=gltf.scene;scene.add(model);
   const box=new THREE.Box3().setFromObject(model),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());model.position.sub(center);const scale=3/Math.max(size.x,size.y,size.z);model.scale.setScalar(scale);
   parts=[];initial=[];model.traverse(o=>{if(o.isMesh){parts.push(o);initial.push(o.position.clone())}});
   const orbit=new OrbitControls(camera,renderer.domElement);orbit.enableDamping=true;orbit.target.set(0,0,0);orbit.update();
   const floor=new THREE.GridHelper(8,24,0x168dbb,0x10344b);floor.position.y=-size.y*scale/2;scene.add(floor);
   status.textContent="MODELO CARREGADO • "+parts.length+" PEÇAS/MALHAS";
   stage.onpointerdown=e=>{drag=true;lastX=e.clientX;lastY=e.clientY;stage.setPointerCapture(e.pointerId)};
   stage.onpointermove=e=>{if(!drag)return;ry+=(e.clientX-lastX)*.008;rx+=(e.clientY-lastY)*.008;lastX=e.clientX;lastY=e.clientY;model.rotation.set(rx,ry,0)};
   stage.onpointerup=()=>drag=false;stage.onpointercancel=()=>drag=false;
   animate();
  }catch(e){status.textContent="FALHA AO ABRIR • USE GLB/GLTF COMPATÍVEL";stage.textContent="Não foi possível carregar este arquivo. Tente um GLB/GLTF válido e leve."}
 }
 file.addEventListener("change",()=>loadFile(file.files?.[0]));
 explode.onclick=()=>{if(!model){status.textContent="CARREGUE UM MODELO PRIMEIRO";return}setExploded(true)};
 assemble.onclick=()=>{if(!model){status.textContent="CARREGUE UM MODELO PRIMEIRO";return}setExploded(false)};
 reset.onclick=()=>{if(model){rx=-.12;ry=.5;model.rotation.set(rx,ry,0);camera.position.set(4,2.7,5)}};
 document.addEventListener("jarvis-hand-gesture",e=>{if(!root.isConnected||!model)return;if(e.detail?.gesture==="pinch")setExploded(!exploded);if(e.detail?.gesture==="open")setExploded(false)});
}
function renderModules(){
 const root=$m("moduleGrid");if(!root)return;
 const all=groups.flatMap(([category,names])=>names.map(name=>({category,name,active:!!actions[name]||name==="Montagem e desmontagem — Tesla Model S"})));
 const q=($m("moduleSearch").value||"").toLowerCase(),cat=$m("moduleCategory").value;root.replaceChildren();
 all.filter(x=>(cat==="all"||x.category===cat)&&x.name.toLowerCase().includes(q)).forEach((x,i)=>{
  const b=document.createElement("button");b.className="module-tile ready";const top=document.createElement("div");top.className="module-tile-top";
  const symbol=document.createElement("span");symbol.className="module-symbol";symbol.textContent=x.name.includes("Tesla")?"◇":"✧";
  const number=document.createElement("small");number.className="module-number";number.textContent=String(i+1).padStart(3,"0");top.append(symbol,number);
  const title=document.createElement("b");title.textContent=x.name;const category=document.createElement("small");category.className="module-category";category.textContent=x.category;
  const desc=document.createElement("p");desc.textContent=x.name.includes("Tesla")?"Visualizador 3D com montagem, desmontagem e controle por gestos usando um modelo GLB/GLTF carregado por você.":(descriptions[x.category]||"Interface individual para esta função.");
  const status=document.createElement("em");status.textContent="ABRIR PAINEL INDIVIDUAL";b.append(top,title,category,desc,status);b.addEventListener("click",()=>moduleWorkspace(x));root.append(b)
 });
 $m("moduleCount").textContent=all.length+" MÓDULOS • "+all.length+" INTERFACES";
}
document.addEventListener("DOMContentLoaded",()=>{
 renderModules();$m("moduleSearch")?.addEventListener("input",renderModules);$m("moduleCategory")?.addEventListener("change",renderModules);
 $m("moduleClose")?.addEventListener("click",()=>{$m("moduleModal").close?.();$m("moduleModal").removeAttribute("open")});
 document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){$m("moduleSearch")?.focus();e.preventDefault()}if(e.key==="Escape"){$m("moduleWorkspace")?.setAttribute("hidden","")}})
});
