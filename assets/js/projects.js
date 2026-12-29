/* Projetos da seção "Trabalho selecionado", na ordem em que aparecem.
   title, status   título e selo do card
   statusKind      cor do selo: omitido = verde, "dev" = laranja, "acad" = azul
   filter          aba da lista: "produto" (Produtos), "empresa" (Empresas e clientes), "estudo" (Estudos e pessoais)
   brand           cor do projeto (hex): pontos, número e detalhes do card
   tagline         frase curta que aparece na lista e no destaque
   featured        posição entre os projetos em destaque (1 a 4); sem ela, o projeto vai para a lista
   facts           três destaques curtos, só nos projetos em destaque
   color           variável de cor do card: node, accent, c-data, c-infra, c-ai
   wide            ocupa duas colunas na grade
   destaque        mostra o selo "Destaque" na imagem do card
   link            {text} vira rótulo; {text, href} vira link externo
   image           (opcional) captura da tela, mostrada no lugar do shot
   demo            (opcional) caminho da demonstração navegável, com dados fictícios
   en              versão em inglês: só os campos que mudam (title, status, desc, chips, link.text)
   shot            miniatura decorativa (HTML com blocos .sk) mostrada no topo do card */
window.PROJECTS=[
  {
    title: "Vekra",
    status: "Em uso",
    filter: "produto",
    brand: "#F5B83D",
    tagline: "Do vídeo bruto ao post no ar",
    featured: 1,
    facts: ["Edição e legenda no estilo de cada criador", "Aprovação pelo WhatsApp", "Publicação e métricas do Instagram"],
    image: "assets/img/projetos/vekra.webp",
    color: "accent",
    wide: true,
    destaque: true,
    desc: "Produção de conteúdo para criadores, do vídeo bruto ao post no ar. Transcreve com Whisper, edita e legenda com ffmpeg no estilo de cada criador, envia para aprovação pelo WhatsApp, agenda e publica pela API do Instagram, coleta métricas diárias e gera roteiros semanais com agentes de IA. Nasceu como o pipeline de um criador e virou um app multicliente com planos.",
    chips: ["Python", "Whisper", "ffmpeg", "Supabase", "pg_cron", "Instagram Graph API", "Claude"],
    link: {text: "vekra-nine.vercel.app", href: "https://vekra-nine.vercel.app/"},
    en: {
      tagline: "From raw footage to a published post",
      facts: ["Editing and captions in each creator's style", "Approval on WhatsApp", "Instagram publishing and metrics"],
      status: "In use",
      desc: "Content production for creators, from raw video to a published post. Transcribes with Whisper, edits and captions with ffmpeg in each creator's style, sends drafts for approval on WhatsApp, schedules and publishes through the Instagram API, collects daily metrics and writes weekly scripts with AI agents. It started as one creator's pipeline and became a multi-client app with plans.",
    },
  },
  {
    title: "Compila",
    status: "MVP",
    statusKind: "dev",
    filter: "produto",
    brand: "#6EA8FE",
    tagline: "Prática de programação com correção na hora",
    image: "assets/img/projetos/compila.webp",
    color: "node",
    desc: "Plataforma de prática de programação com trilhas de SQL, Python, Java, C e C++ e mais de 460 exercícios com correção automática na hora. SQL e Python rodam no navegador; Java, C e C++ são compilados num servidor isolado. A IA roda pela conta de cada usuário, sem custo de API para a plataforma.",
    chips: ["SQL", "Python", "Java", "C / C++", "JavaScript", "Supabase", "IA"],
    link: {text: "compila.vercel.app", href: "https://compila.vercel.app/"},
    en: {
      tagline: "Coding practice with instant grading",
      status: "MVP",
      desc: "Coding practice platform with SQL, Python, Java, C and C++ tracks and over 460 exercises with instant automatic grading. SQL and Python run in the browser; Java, C and C++ are compiled on an isolated server. AI runs on each user's own account, with no API cost for the platform.",
      chips: ["SQL", "Python", "Java", "C / C++", "JavaScript", "Supabase", "AI"],
    },
    shot: `
      <div class="win">
        <div class="row"><div class="col" style="flex:.9"><div class="sk" style="height:8px;width:80%"></div><div class="sk" style="height:8px"></div><div class="sk" style="height:8px;width:65%"></div><div class="sk c" style="height:20px;width:45%;opacity:.6;margin-top:6px"></div></div>
        <div class="col" style="flex:1.1;background:var(--surface);border-radius:6px;padding:8px"><div class="sk" style="height:6px;width:50%"></div><div class="sk" style="height:6px;width:80%"></div><div class="sk" style="height:6px;width:40%"></div><div class="sk" style="height:6px;width:70%"></div></div></div>
      </div>`,
  },
  {
    title: "Rota D'Biagy",
    status: "Em produção",
    filter: "empresa",
    brand: "#D9B86C",
    tagline: "O guia da estadia no celular do hóspede",
    featured: 2,
    facts: ["Português e inglês, aberto pelo QR code", "Roteiros no mapa e previsão do tempo", "177 testes automatizados"],
    image: "assets/img/projetos/rota-dbiagy.webp",
    color: "node",
    wide: true,
    destaque: true,
    desc: "Guia digital da estadia nas pousadas da Família D'Biagy, em Campos do Jordão, que substituiu um app alugado e o PDF de dicas. Aberto pelo QR code do quarto, em português e inglês: tudo o que a casa oferece, o cardápio da Forneria, 55 lugares da cidade, roteiros no mapa com o caminho mais curto, previsão do tempo para os dias da viagem e atalho para o check-in online. PWA com 177 testes automatizados.",
    chips: ["Next.js", "React", "TypeScript", "Tailwind", "Leaflet", "PWA", "Vitest"],
    link: {text: "app.familiadbiagy.com.br", href: "https://app.familiadbiagy.com.br/"},
    en: {
      tagline: "The stay guide on the guest's phone",
      facts: ["Portuguese and English, opened from a QR code", "Routes on a map and weather forecast", "177 automated tests"],
      status: "In production",
      desc: "Digital stay guide for the Família D'Biagy inns in Campos do Jordão, replacing a rented app and the tips PDF. Opened from the room's QR code, in Portuguese and English: everything the inn offers, the Forneria menu, 55 places around town, routes on a map ordered by the shortest path, the weather forecast for the trip days and a shortcut to online check-in. A PWA with 177 automated tests.",
    },
  },
  {
    title: "Restaurante Milá",
    status: "Em uso",
    filter: "empresa",
    brand: "#A3C48E",
    tagline: "Estoque, compras e caixa de um restaurante",
    image: "assets/img/projetos/restaurante-mila.webp",
    color: "c-data",
    desc: "O site do restaurante e dois sistemas internos. No estoque, a compra nasce da contagem e passa por crítica, cotação entre fornecedores e pedidos separados por fornecedor. No logbook dos turnos, a IA lê as notas de fechamento por foto, o caixa é conferido às cegas e o bot avisa no WhatsApp quando não bate.",
    chips: ["JavaScript", "Supabase", "Edge Functions", "Gemini", "Vercel"],
    link: {text: "milarestaurante.com.br", href: "https://www.milarestaurante.com.br/"},
    en: {
      tagline: "Inventory, purchasing and cash for a restaurant",
      status: "In use",
      desc: "The restaurant's website and two internal systems. In inventory, purchases start from the stock count and go through review, supplier quotes and orders split by supplier. In the shift logbook, AI reads closing receipts from photos, the cash count is blind-checked and a bot warns on WhatsApp when it doesn't match.",
    },
  },
  {
    title: "Zapedix",
    status: "Em produção",
    filter: "produto",
    brand: "#EE6A52",
    tagline: "O pedido chega pronto no WhatsApp da loja",
    featured: 3,
    facts: ["Multi-tenant com isolamento por cliente", "Crediário, faturamento e catálogo", "Em produção com cliente"],
    image: "assets/img/projetos/zapedix.webp",
    color: "accent",
    wide: true,
    destaque: true,
    desc: "SaaS multi-tenant de cardápio digital: o pedido chega pronto no WhatsApp da loja. Painel com crediário, faturamento e catálogo, com isolamento de dados por cliente e suíte de testes de permissão.",
    chips: ["PostgreSQL", "Supabase", "Node.js", "Chart.js"],
    link: {text: "zapedix.com.br", href: "https://www.zapedix.com.br/"},
    en: {
      tagline: "Orders arrive ready in the store's WhatsApp",
      facts: ["Multi-tenant with per-client isolation", "Store credit, billing and catalog", "In production with a client"],
      status: "In production",
      desc: "Multi-tenant SaaS digital menu: orders arrive ready in the store's WhatsApp. Dashboard with store credit, billing and catalog, per-tenant data isolation and a permission test suite.",
    },
    shot: `
      <div class="win">
        <div class="row" style="flex-wrap:wrap;gap:8px">
          <div class="col" style="flex:1 1 40%"><div class="sk" style="height:40px"></div><div class="sk" style="height:7px;width:70%"></div></div>
          <div class="col" style="flex:1 1 40%"><div class="sk" style="height:40px"></div><div class="sk" style="height:7px;width:55%"></div></div>
          <div class="sk c" style="height:18px;flex:1 1 100%;opacity:.7"></div>
        </div>
      </div>`,
  },
  {
    title: "Mídia kit Lucas Pugliessa",
    status: "Entregue",
    filter: "empresa",
    brand: "#DDA455",
    tagline: "Mídia kit com storytelling por rolagem",
    image: "assets/img/projetos/lucas-pugliessa.webp",
    color: "c-ai",
    desc: "Landing page de mídia kit para um criador de conteúdo, com storytelling por rolagem: atos fixos na tela, frames desenhados em canvas, tipografia gigante em camadas e transições contínuas.",
    chips: ["Vite", "JavaScript", "GSAP", "ScrollTrigger", "Lenis"],
    link: {text: "Projeto para cliente"},
    en: {
      tagline: "Media kit with scroll storytelling",
      title: "Lucas Pugliessa media kit",
      status: "Delivered",
      desc: "Media kit landing page for a content creator, with scroll-driven storytelling: pinned acts, frames drawn on canvas, layered giant typography and continuous transitions.",
      link: {text: "Client project"},
    },
  },
  {
    title: "Sistema de Gestão Hoteleira",
    status: "Em produção",
    filter: "empresa",
    brand: "#3FB28F",
    tagline: "A operação de uma rede de pousadas em um só lugar",
    featured: 4,
    facts: ["Governança, manutenção, compras e estoque", "Acesso por cargo e trilha de auditoria", "Demo interativa com dados fictícios"],
    image: "assets/img/projetos/gestao-hoteleira.webp",
    demo: "demos/gestao-hoteleira/index.html",
    color: "node",
    wide: true,
    desc: "Sistema de gestão operacional de uma rede de pousadas, usado diariamente pelos setores de governança, manutenção, compras e estoque. Inclui autenticação com acesso por cargo, trilha de auditoria, upload de documentos e testes automatizados da API.",
    chips: ["PHP", "JavaScript", "PostgreSQL", "Supabase", "Tailwind"],
    link: {text: "Uso interno"},
    en: {
      tagline: "A chain of inns' operations in one place",
      facts: ["Housekeeping, maintenance, purchasing and inventory", "Role-based access and audit trail", "Interactive demo with fictional data"],
      title: "Hotel Management System",
      status: "In production",
      desc: "Operations management system for a chain of inns, used daily by housekeeping, maintenance, purchasing and inventory teams. Includes role-based access, audit trail, document uploads and automated API tests.",
      link: {text: "Internal use"},
    },
    shot: `
      <div class="win">
        <div class="row" style="height:100%">
          <div class="col" style="flex:.28"><div class="sk c" style="height:10px;width:70%"></div><div class="sk" style="height:8px"></div><div class="sk" style="height:8px;width:80%"></div><div class="sk" style="height:8px;width:60%"></div><div class="sk" style="height:8px;width:75%"></div></div>
          <div class="col"><div class="sk" style="height:10px;width:40%"></div><div class="sk" style="height:34px"></div><div class="sk c" style="height:34px;opacity:.6"></div><div class="sk" style="height:34px"></div></div>
          <div class="col"><div class="sk" style="height:10px;width:40%"></div><div class="sk" style="height:34px"></div><div class="sk" style="height:34px"></div></div>
          <div class="col"><div class="sk" style="height:10px;width:40%"></div><div class="sk c" style="height:34px;opacity:.35"></div></div>
        </div>
      </div>`,
  },
  {
    title: "Automação WhatsApp",
    status: "Em produção",
    filter: "empresa",
    brand: "#34D17A",
    tagline: "Tarefas e alertas das equipes pelo WhatsApp",
    color: "c-ai",
    desc: "Serviço em Node.js integrado ao sistema de gestão que envia tarefas, alertas e relatórios às equipes, com painel web para agendar e controlar os envios.",
    chips: ["Node.js", "Baileys", "Cron"],
    link: {text: "Uso interno"},
    en: {
      tagline: "Team tasks and alerts on WhatsApp",
      title: "WhatsApp Automation",
      status: "In production",
      desc: "Node.js service integrated with the management system that sends tasks, alerts and reports to the teams, with a web dashboard to schedule and control deliveries.",
      link: {text: "Internal use"},
    },
    shot: `
      <div class="win">
        <div class="col">
          <div class="sk" style="height:22px;width:62%;border-radius:10px 10px 10px 2px"></div>
          <div class="sk c" style="height:22px;width:54%;align-self:flex-end;border-radius:10px 10px 2px 10px;opacity:.55"></div>
          <div class="sk" style="height:22px;width:70%;border-radius:10px 10px 10px 2px"></div>
          <div class="sk c" style="height:22px;width:40%;align-self:flex-end;border-radius:10px 10px 2px 10px;opacity:.55"></div>
        </div>
      </div>`,
  },
  {
    title: "Prospekta",
    status: "Em desenvolvimento",
    statusKind: "dev",
    filter: "produto",
    brand: "#A08FFF",
    tagline: "Prospecção pelo WhatsApp com IA",
    color: "c-ai",
    wide: true,
    destaque: true,
    desc: "SaaS de prospecção pelo WhatsApp para quem vende a empresas: busca empresas no Google Maps e um assistente de IA aborda os donos com a oferta do usuário, passando a conversa para ele quando alguém se interessa. Regras fixas barram promessas e links, dados sensíveis são mascarados antes de ir à IA e cada chamada registra tokens e custo por usuário.",
    chips: ["Next.js", "TypeScript", "Supabase", "RLS", "Claude API", "Google Places API"],
    link: {text: "Acesso por convite"},
    en: {
      tagline: "AI-powered prospecting on WhatsApp",
      status: "In development",
      desc: "WhatsApp prospecting SaaS for people who sell to businesses: it finds companies on Google Maps and an AI assistant reaches out to the owners with the user's offer, handing the conversation over when someone is interested. Fixed rules block promises and links, sensitive data is masked before it reaches the AI and every call logs tokens and cost per user.",
      link: {text: "Invite only"},
    },
    shot: `
      <div class="win">
        <div class="row" style="height:100%">
          <div class="col" style="flex:.9"><div class="sk" style="height:9px;width:60%"></div><div class="sk" style="height:26px"></div><div class="sk" style="height:26px"></div><div class="sk c" style="height:26px;opacity:.45"></div><div class="sk" style="height:26px"></div></div>
          <div class="col" style="flex:1.1;background:var(--surface);border-radius:8px;padding:10px">
            <div class="sk" style="height:20px;width:70%;border-radius:10px 10px 10px 2px"></div>
            <div class="sk c" style="height:20px;width:58%;align-self:flex-end;border-radius:10px 10px 2px 10px;opacity:.55"></div>
            <div class="sk" style="height:20px;width:46%;border-radius:10px 10px 10px 2px"></div>
            <div class="sk c" style="height:8px;width:38%;align-self:center;opacity:.8;margin-top:4px"></div>
          </div>
        </div>
      </div>`,
  },
  {
    title: "trilha",
    status: "Em desenvolvimento",
    statusKind: "dev",
    filter: "produto",
    brand: "#5EE08F",
    tagline: "Aulas de inglês no estilo Duolingo",
    color: "node",
    desc: "Plataforma de aulas de inglês no estilo Notion com Duolingo: o professor monta leituras e 13 tipos de exercício com a ajuda de um coprofessor de IA, e cada aluno entra por um link exclusivo, com XP, sequência de dias e trilha de missões.",
    chips: ["React", "Vite", "Supabase", "Tailwind", "IA"],
    link: {text: "Projeto pessoal"},
    en: {
      tagline: "English lessons, Duolingo style",
      status: "In development",
      desc: "English lessons platform in a Notion-meets-Duolingo style: teachers build readings and 13 exercise types with an AI co-teacher, and each student joins through a private link, with XP, streaks and a mission path.",
      chips: ["React", "Vite", "Supabase", "Tailwind", "AI"],
      link: {text: "Personal project"},
    },
    shot: `
      <div class="win" style="display:flex;flex-direction:column;align-items:center;gap:9px">
        <div class="sk" style="height:8px;width:55%"></div>
        <div class="row" style="justify-content:center;gap:16px;margin-top:4px"><div class="sk c" style="width:34px;height:34px;border-radius:50%;opacity:.8"></div></div>
        <div class="row" style="justify-content:center;gap:16px;padding-left:46px"><div class="sk c" style="width:34px;height:34px;border-radius:50%;opacity:.55"></div></div>
        <div class="row" style="justify-content:center;gap:16px;padding-right:46px"><div class="sk" style="width:34px;height:34px;border-radius:50%"></div></div>
      </div>`,
  },
  {
    title: "Infraestrutura em nuvem",
    status: "Em produção",
    filter: "empresa",
    brand: "#E792C3",
    tagline: "O servidor onde os sistemas rodam",
    color: "c-infra",
    wide: true,
    desc: "Montei e administro o servidor Linux na Oracle Cloud que hospeda os sistemas web, o serviço de WhatsApp, a plataforma Zapedix e automações em Python. Configurei Nginx e PHP-FPM, processos Node com PM2, deploy via Git com chaves SSH dedicadas, rotina de manutenção agendada com alerta automático e recuperação de incidentes em produção.",
    chips: ["Linux (Ubuntu)", "Oracle Cloud", "Nginx", "PM2", "Bash", "Git"],
    link: {text: "Infraestrutura própria"},
    en: {
      tagline: "The server the systems run on",
      title: "Cloud infrastructure",
      status: "In production",
      desc: "I set up and manage the Linux server on Oracle Cloud that hosts the web systems, the WhatsApp service, the Zapedix platform and Python automations. Configured Nginx and PHP-FPM, Node processes with PM2, Git deploys with dedicated SSH keys, scheduled maintenance with automatic alerts and production incident recovery.",
      chips: ["Linux (Ubuntu)", "Oracle Cloud", "Nginx", "PM2", "Bash", "Git"],
      link: {text: "Self-managed infrastructure"},
    },
    shot: `
      <div class="win" style="font:11px/1.9 var(--mono);color:var(--dim)">
        <div class="row" style="align-items:center"><span style="color:var(--node)">●</span><div class="sk" style="height:7px;width:22%"></div><div class="sk" style="height:7px;width:12%"></div><span style="margin-left:auto;color:var(--node)">online</span></div>
        <div class="row" style="align-items:center"><span style="color:var(--node)">●</span><div class="sk" style="height:7px;width:30%"></div><div class="sk" style="height:7px;width:10%"></div><span style="margin-left:auto;color:var(--node)">online</span></div>
        <div class="row" style="align-items:center"><span style="color:var(--node)">●</span><div class="sk" style="height:7px;width:18%"></div><div class="sk" style="height:7px;width:14%"></div><span style="margin-left:auto;color:var(--node)">online</span></div>
        <div class="row" style="align-items:center"><span style="color:var(--accent)">●</span><div class="sk c" style="height:7px;width:26%;opacity:.6"></div><span style="margin-left:auto">cron 03:00</span></div>
      </div>`,
  },
  {
    title: "Cardápio Forneria D'Biagy",
    status: "Entregue",
    filter: "empresa",
    brand: "#CF9466",
    tagline: "Cardápio digital da pizzaria",
    image: "assets/img/projetos/forneria.webp",
    color: "c-infra",
    desc: "Cardápio digital da pizzaria das pousadas: entradas, pizzas salgadas e doces, bebidas e carta de vinhos, com pedido pelo WhatsApp. O conteúdo depois passou a fazer parte do Rota D'Biagy.",
    chips: ["HTML", "CSS", "JavaScript"],
    link: {text: "GitHub", href: "https://github.com/zdANSZ/cardapio-web"},
    en: {
      tagline: "The pizzeria's digital menu",
      title: "Forneria D'Biagy menu",
      status: "Delivered",
      desc: "Digital menu for the inns' pizzeria: starters, savory and sweet pizzas, drinks and wine list, with ordering on WhatsApp. Its content later became part of Rota D'Biagy.",
    },
  },
  {
    title: "Cluster de servidores",
    status: "IFSP",
    statusKind: "acad",
    filter: "estudo",
    brand: "#6BCBF2",
    tagline: "Cluster Docker Swarm com três PCs",
    color: "c-data",
    desc: "Servidor da faculdade montado a partir de três PCs: instalei Debian 13 em cada nó, formei um cluster Docker Swarm com um manager e dois workers, configurei armazenamento compartilhado via NFS, firewall com UFW, rede privada entre os nós com Tailscale e acesso remoto com serviços systemd que sobem sozinhos no boot.",
    chips: ["Debian", "Docker", "Docker Swarm", "NFS", "Tailscale", "systemd"],
    link: {text: "Projeto da faculdade"},
    en: {
      tagline: "Docker Swarm cluster on three PCs",
      title: "Server cluster",
      status: "IFSP",
      desc: "College server built from three PCs: installed Debian 13 on each node, formed a Docker Swarm cluster with one manager and two workers, set up shared storage over NFS, UFW firewall, a private network between nodes with Tailscale and remote access via systemd services that start on boot.",
      link: {text: "College project"},
    },
    shot: `
      <div class="win" style="display:flex;align-items:center;justify-content:center;gap:10px;padding-top:24px">
        <div class="col" style="flex:0 0 auto;align-items:center;gap:6px"><div class="sk c" style="width:46px;height:38px;opacity:.6"></div><span style="font:11px var(--mono);color:var(--fg)">manager</span></div>
        <div class="sk" style="height:2px;width:14px"></div>
        <div class="col" style="flex:0 0 auto;align-items:center;gap:6px"><div class="sk" style="width:46px;height:38px"></div><span style="font:11px var(--mono);color:var(--dim)">worker</span></div>
        <div class="sk" style="height:2px;width:14px"></div>
        <div class="col" style="flex:0 0 auto;align-items:center;gap:6px"><div class="sk" style="width:46px;height:38px"></div><span style="font:11px var(--mono);color:var(--dim)">worker</span></div>
      </div>`,
  },
  {
    title: "API Proteção Animal",
    status: "Acadêmico",
    statusKind: "acad",
    filter: "estudo",
    brand: "#F5A524",
    tagline: "API REST com JWT para uma ONG",
    color: "node",
    desc: "API REST para uma ONG de proteção animal, com autenticação JWT, perfis de usuário e administrador, senhas com BCrypt e versionamento do banco com migrations.",
    chips: ["Java 17", "Spring Boot 3", "JWT", "JPA", "MySQL", "Flyway"],
    link: {text: "IFSP"},
    en: {
      tagline: "REST API with JWT for an NGO",
      title: "Animal Welfare API",
      status: "Academic",
      desc: "REST API for an animal welfare NGO, with JWT authentication, user and admin roles, BCrypt password hashing and database versioning with migrations.",
    },
    shot: `
      <div class="win" style="font:11px/1.8 var(--mono);color:var(--dim)">
        <div><span style="color:var(--accent)">POST</span> /auth/login</div>
        <div><span style="color:var(--node)">GET</span>&nbsp; /animais</div>
        <div><span style="color:var(--c-data)">PUT</span>&nbsp; /animais/{id}</div>
        <div><span style="color:var(--c-infra)">DEL</span>&nbsp; /animais/{id}</div>
      </div>`,
  },
  {
    title: "Plano de Voo EMCA",
    status: "Em uso",
    filter: "estudo",
    brand: "#F2566F",
    tagline: "App de estudos com 561 questões",
    image: "assets/img/projetos/emca.webp",
    color: "c-data",
    desc: "App de estudos para a prova da EMCA 2027: 561 questões de provas anteriores (2014 a 2024) em Português, Matemática, Física e Inglês, teoria por assunto, treino inteligente pelos pontos fracos, simulados e meta semanal. Funciona sem servidor e guarda o progresso no aparelho.",
    chips: ["HTML", "CSS", "JavaScript"],
    link: {text: "Projeto pessoal"},
    en: {
      tagline: "Study app with 561 questions",
      status: "In use",
      desc: "Study app for the EMCA 2027 exam: 561 past-exam questions (2014 to 2024) in Portuguese, Math, Physics and English, theory by topic, smart practice focused on weak spots, mock exams and a weekly goal. Runs without a server and keeps progress on the device.",
      link: {text: "Personal project"},
    },
  },
  {
    title: "Mentor",
    status: "Em desenvolvimento",
    statusKind: "dev",
    filter: "estudo",
    brand: "#D8D46F",
    tagline: "Agentes de IA para estudo contínuo",
    color: "c-ai",
    desc: "Sistema de agentes no Claude Code para estudo contínuo: um mentor que orienta sem escrever código, com bloqueio técnico de edição, e subagentes especializados por tema que geram exercícios e acompanham a evolução. Os exercícios são publicados direto no Compila.",
    chips: ["Claude Code", "Subagentes", "Skills", "Hooks", "Plugins"],
    link: {text: "Projeto pessoal"},
    en: {
      tagline: "AI agents for continuous learning",
      status: "In development",
      desc: "Claude Code agent system for continuous learning: a mentor that guides without writing code, with a technical edit lock, and topic-specific subagents that generate exercises and track progress. Exercises are published straight to Compila.",
      chips: ["Claude Code", "Subagents", "Skills", "Hooks", "Plugins"],
      link: {text: "Personal project"},
    },
    shot: `
      <div class="win" style="font:11px/1.9 var(--mono);color:var(--dim)">
        <div class="row" style="align-items:center;gap:10px"><span style="color:var(--c-ai)">◆</span><span style="color:var(--fg)">mentor</span><div class="sk" style="height:7px;flex:1;max-width:40%"></div></div>
        <div class="row" style="align-items:center;gap:10px;padding-left:22px"><span>├─</span><span style="color:var(--fg)">java</span><div class="sk" style="height:7px;width:22%"></div></div>
        <div class="row" style="align-items:center;gap:10px;padding-left:22px"><span>├─</span><span style="color:var(--fg)">t-sql</span><div class="sk" style="height:7px;width:28%"></div></div>
        <div class="row" style="align-items:center;gap:10px;padding-left:22px"><span>└─</span><span style="color:var(--fg)">exercícios</span><div class="sk c" style="height:7px;width:18%;opacity:.6"></div></div>
      </div>`,
  },
  {
    title: "Lume Studio",
    status: "Em desenvolvimento",
    statusKind: "dev",
    filter: "estudo",
    brand: "#EE9BF5",
    tagline: "Estúdio de IA no navegador",
    color: "c-ai",
    desc: "Estúdio de IA que roda inteiro no navegador, com cada pessoa usando a própria conta e nenhuma chave exposta.",
    chips: ["JavaScript", "IA"],
    link: {text: "GitHub", href: "https://github.com/zdANSZ/nexa-ai"},
    en: {
      tagline: "AI studio in the browser",
      status: "In development",
      desc: "AI studio that runs entirely in the browser, with each person using their own account and no exposed keys.",
      chips: ["JavaScript", "AI"],
    },
    shot: `
      <div class="win">
        <div class="sk c" style="height:56px;opacity:.35;margin-bottom:8px;border-radius:8px"></div>
        <div class="sk" style="height:26px;border-radius:13px"></div>
      </div>`,
  },
  {
    title: "MOBA DS",
    status: "Projeto pessoal",
    statusKind: "acad",
    filter: "estudo",
    brand: "#B09BFC",
    tagline: "MOBA por turnos para Nintendo DS",
    color: "c-infra",
    desc: "Jogo homebrew para Nintendo DS: um MOBA por turnos com draft de personagens, sistema de experiência e bots com três níveis de dificuldade.",
    chips: ["C++", "devkitPro", "libnds"],
    link: {text: "Projeto pessoal"},
    en: {
      tagline: "Turn-based MOBA for Nintendo DS",
      status: "Personal project",
      desc: "Homebrew game for Nintendo DS: a turn-based MOBA with character draft, experience system and bots with three difficulty levels.",
      link: {text: "Personal project"},
    },
    shot: `
      <div class="win" style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;align-content:start">
        <div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk c" style="height:14px;opacity:.7"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div>
        <div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk c" style="height:14px;opacity:.4"></div><div class="sk" style="height:14px"></div>
        <div class="sk" style="height:14px"></div><div class="sk c" style="height:14px;opacity:.4"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div><div class="sk" style="height:14px"></div>
      </div>`,
  },
];
