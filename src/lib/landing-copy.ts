import type { AppLocale } from "./i18n";

export interface LandingFaqItem {
  q: string;
  a: string;
}

export interface PainPointCopy {
  tag: string;
  title: string;
  pain: string;
  fix: string;
  statBefore: string;
  statAfter: string;
  statLabel: string;
}

export interface LandingCopy {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    visualCaption: string;
  };
  proofStrip: Array<{
    value: number;
    prefix?: string;
    suffix: string;
    label: string;
  }>;
  selector: {
    heading: string;
    subtext: string;
    stepNetwork: string;
    stepGoal: string;
    stepTier: string;
    stepQuantity: string;
    popularBadge: string;
    per1kLabel: string;
    startTimeLabel: string;
    refillLabel: string;
    noPasswordNote: string;
    orderBtnPrefix: string;
    allServicesLink: string;
    goals: {
      followers: string;
      subscribers: string;
      likes: string;
      views: string;
      comments: string;
    };
    emptyState: string;
  };
  pains: {
    eyebrow: string;
    heading: string;
    subtext: string;
    beforeLabel: string;
    afterLabel: string;
    items: [PainPointCopy, PainPointCopy, PainPointCopy];
  };
  directory: {
    heading: string;
    subtext: string;
    fromLabel: string;
    per1k: string;
    viewAllNetwork: string;
    orderNow: string;
  };
  howItWorks: {
    heading: string;
    subtext: string;
    paymentNote: string;
    steps: Array<{
      num: string;
      title: string;
      desc: string;
    }>;
  };
  faq: {
    heading: string;
    subtext: string;
    items: LandingFaqItem[];
  };
  agencyBanner: {
    heading: string;
    subtext: string;
    ctaApi: string;
    ctaPartners: string;
  };
  footer: {
    tagline: string;
    platformTitle: string;
    networksTitle: string;
    helpTitle: string;
    servicesCatalog: string;
    apiDocs: string;
    partners: string;
    signIn: string;
    createAccount: string;
    faq: string;
    terms: string;
    resetPassword: string;
    supportTicket: string;
    rights: string;
    paymentsBadge: string;
  };
}

export const LANDING_COPY: Record<AppLocale, LandingCopy> = {
  en: {
    metaTitle: "FollowMe | Instagram, TikTok & YouTube services",
    metaDescription:
      "Explore Instagram, TikTok & YouTube services by metric. Followers belong to a profile or channel, while likes and plays belong to individual publications.",
    hero: {
      eyebrow: "LIVE SERVICE CATALOG · ZERO PASSWORDS REQUIRED",
      headlineStart: "Great content shouldn't ",
      headlineAccent: "look empty.",
      subtext:
        "Compare followers, likes and views on Instagram, TikTok and YouTube. Review the quantity, price and terms before placing an order.",
      primaryCta: "Choose Your Package",
      secondaryCta: "View All Prices",
      visualCaption: "Automated delivery · Stripe checkout",
    },
    proofStrip: [
      { value: 0, suffix: "", label: "Passwords ever asked" },
    ],
    selector: {
      heading: "Pick your network. See the exact price.",
      subtext:
        "Select a platform, choose followers, likes, views, or comments, and lock your exact package in one click.",
      stepNetwork: "1. Network",
      stepGoal: "2. What you want",
      stepTier: "3. Delivery tier",
      stepQuantity: "4. Select package",
      popularBadge: "Most Popular",
      per1kLabel: "per 1,000",
      startTimeLabel: "Avg. start",
      refillLabel: "day refill",
      noPasswordNote: "Only your public @username or post link. Never your password.",
      orderBtnPrefix: "Continue with",
      allServicesLink: "Compare full catalog",
      goals: {
        followers: "Followers",
        subscribers: "Subscribers",
        likes: "Likes",
        views: "Views",
        comments: "Comments",
      },
      emptyState: "Select another metric or view our full catalog.",
    },
    pains: {
      eyebrow: "WHY GREAT PROFILES STAY INVISIBLE",
      heading: "People check your numbers before they trust your offer.",
      subtext:
        "You already put hours into filming, writing, and building. Low social proof quietly kills clicks before anyone reads your bio.",
      beforeLabel: "Without momentum",
      afterLabel: "With FollowMe",
      items: [
        {
          tag: "Public destination",
          title: "Check the profile",
          pain: "A private destination can prevent a service from identifying the content.",
          fix: "Open the destination while signed out and check the username.",
          statBefore: "Profile",
          statAfter: "Public link",
          statLabel: "Destination",
        },
        {
          tag: "Video format",
          title: "Identify the publication",
          pain: "Stories and Reels have different links and publication windows.",
          fix: "Choose the service that matches the published format.",
          statBefore: "Content",
          statAfter: "Format",
          statLabel: "Selection",
        },
        {
          tag: "Order terms",
          title: "Read the catalog entry",
          pain: "A rate per thousand and a fixed package use different units.",
          fix: "Review the minimum, maximum and refill conditions for the chosen entry.",
          statBefore: "Quantity",
          statAfter: "Unit",
          statLabel: "Budget",
        },
      ],
    },
    directory: {
      heading: "Clear pricing across every major network.",
      subtext:
        "No hidden subscriptions, no confusing reseller codes. Every rate below is transparent US market pricing per 1,000.",
      fromLabel: "From",
      per1k: "/ 1,000",
      viewAllNetwork: "See all packages",
      orderNow: "Order",
    },
    howItWorks: {
      heading: "Live in three steps. Zero friction.",
      subtext: "Choose a service and review the public destination before confirming.",
      paymentNote: "Secure Stripe checkout in USD (credit or debit card).",
      steps: [
        {
          num: "01",
          title: "Choose your exact package",
          desc: "Pick Instagram, TikTok, or YouTube and select the exact count of followers, likes, views, or comments with upfront pricing.",
        },
        {
          num: "02",
          title: "Paste your public link",
          desc: "Enter only your public @username or video URL. We never ask for your password or account access.",
        },
        {
          num: "03",
          title: "Pay via Stripe and watch it grow",
          desc: "Checkout securely in USD. Check delivery status and any refill options in your account.",
        },
      ],
    },
    faq: {
      heading: "Direct answers before you order.",
      subtext: "Everything creators, brands, and agencies ask about safety, speed, refills, and payments.",
      items: [
        {
          q: "Do I ever need to share my Instagram, TikTok, or YouTube password?",
          a: "Never. FollowMe only needs your public username or post URL.",
        },
        {
          q: "How fast does delivery start after checkout?",
          a: "Delivery estimates vary by service. Check the average time in the active catalog before placing an order.",
        },
        {
          q: "What happens if followers drop after delivery?",
          a: "Check whether the chosen service offers refill and read the window shown in its listing.",
        },
        {
          q: "Are US prices one-time or recurring subscriptions?",
          a: "All standard follower, like, view, and comment packages are one-time orders funded from your account balance via Stripe in USD. Optional Auto-Likes subscriptions are available separately only if you turn them on.",
        },
        {
          q: "Can agencies and resellers automate orders with an API?",
          a: "Yes. Every account includes a personal API v2 key compatible with standard SMM workflows, plus Mass Orders and white-label Child Panels for agencies.",
        },
      ],
    },
    agencyBanner: {
      heading: "Running an agency or reselling growth?",
      subtext:
        "Connect directly to our SMM Panel API v2, submit up to 500 mass orders at once, or launch your own white-label Child Panel.",
      ctaApi: "Read API v2 Docs",
      ctaPartners: "Agency Partnerships",
    },
    footer: {
      tagline:
        "Fast, transparent social growth for Instagram, TikTok, and YouTube. Secure Stripe checkout, refill protection, and API v2 automation.",
      platformTitle: "Platform",
      networksTitle: "Popular Services",
      helpTitle: "Support & Legal",
      servicesCatalog: "Full Service Catalog",
      apiDocs: "API v2 Documentation",
      partners: "Agency & Reseller Program",
      signIn: "Sign in to Dashboard",
      createAccount: "Create Free Account",
      faq: "Frequently Asked Questions",
      terms: "Terms & Refund Policy",
      resetPassword: "Reset Password",
      supportTicket: "Open Support Ticket",
      rights: "All rights reserved.",
      paymentsBadge: "STRIPE USD & BRL · NO PASSWORD REQUIRED · 24/7 AUTOMATED",
    },
  },
  pt: {
    metaTitle: "FollowMe | Serviços para Instagram, TikTok e YouTube",
    metaDescription:
      "Consulte os serviços de Instagram, TikTok & YouTube por métrica. Seguidores pertencem ao perfil ou canal, enquanto curtidas e reproduções ficam nas publicações.",
    hero: {
      eyebrow: "CATÁLOGO DE SERVIÇOS · SEM PEDIR SENHA",
      headlineStart: "Conteúdo bom não pode ",
      headlineAccent: "parecer abandonado.",
      subtext:
        "Compare seguidores, curtidas, visualizações e comentários por rede. Confira a quantidade, o preço e as condições antes de fazer o pedido.",
      primaryCta: "Escolher Meu Pacote",
      secondaryCta: "Ver Tabela Completa",
      visualCaption: "Entrega automática · Pix e Cartão via Stripe",
    },
    proofStrip: [
      { value: 0, suffix: "", label: "Senhas solicitadas" },
    ],
    selector: {
      heading: "Escolha a rede. Veja o preço exato na hora.",
      subtext:
        "Selecione Instagram, TikTok ou YouTube, escolha o que precisa (seguidores, curtidas, views ou comentários) e contrate em 1 clique.",
      stepNetwork: "1. Rede social",
      stepGoal: "2. O que você quer",
      stepTier: "3. Nível de entrega",
      stepQuantity: "4. Escolha o pacote",
      popularBadge: "Mais Pedido",
      per1kLabel: "por 1.000",
      startTimeLabel: "Início médio",
      refillLabel: "dias de reposição",
      noPasswordNote: "Só precisamos do @usuário ou link público. Nunca pedimos sua senha.",
      orderBtnPrefix: "Continuar com",
      allServicesLink: "Comparar catálogo completo",
      goals: {
        followers: "Seguidores",
        subscribers: "Inscritos",
        likes: "Curtidas",
        views: "Visualizações",
        comments: "Comentários",
      },
      emptyState: "Escolha outra métrica ou explore o catálogo completo.",
    },
    pains: {
      eyebrow: "POR QUE PERFIS BONS SÃO IGNORADOS",
      heading: "As pessoas olham seus números antes de confiar no seu trabalho.",
      subtext:
        "Você investe horas gravando, editando e anunciando. Um perfil com números baixos derruba sua conversão antes mesmo do visitante ler sua bio.",
      beforeLabel: "Sem prova social",
      afterLabel: "Com a FollowMe",
      items: [
        {
          tag: "Destino público",
          title: "Confira o perfil",
          pain: "Um destino privado pode impedir a identificação do conteúdo.",
          fix: "Abra o perfil fora da conta e confira o arroba.",
          statBefore: "Perfil",
          statAfter: "Link público",
          statLabel: "Destino",
        },
        {
          tag: "Formato do vídeo",
          title: "Identifique a publicação",
          pain: "Stories e Reels têm links e janelas de publicação diferentes.",
          fix: "Escolha o serviço correspondente ao formato publicado.",
          statBefore: "Conteúdo",
          statAfter: "Formato",
          statLabel: "Seleção",
        },
        {
          tag: "Condições",
          title: "Leia a ficha do serviço",
          pain: "Uma tarifa por mil e um pacote fechado têm unidades diferentes.",
          fix: "Confira mínimo, máximo e condição de reposição do serviço escolhido.",
          statBefore: "Quantidade",
          statAfter: "Unidade",
          statLabel: "Orçamento",
        },
      ],
    },
    directory: {
      heading: "Serviços organizados por rede, sem confusão.",
      subtext:
        "Sem assinatura escondida e sem linguagem complicada. Veja exatamente quanto custa cada serviço em Reais por 1.000 unidades.",
      fromLabel: "A partir de",
      per1k: "/ 1.000",
      viewAllNetwork: "Ver todos os pacotes",
      orderNow: "Pedir",
    },
    howItWorks: {
      heading: "Do clique à entrega em 3 passos simples.",
      subtext: "Feito para criadores comprarem em 60 segundos e agências escalarem centenas de perfis.",
      paymentNote: "Checkout oficial Stripe em Reais: Pix com crédito imediato 24/7 ou Cartão de Crédito.",
      steps: [
        {
          num: "01",
          title: "Escolha rede, serviço e quantidade",
          desc: "Veja o preço exato na tela para seguidores, curtidas, visualizações ou comentários no Instagram, TikTok ou YouTube.",
        },
        {
          num: "02",
          title: "Cole apenas o @perfil ou link público",
          desc: "Nenhuma senha é pedida. Basta o link público do perfil, post, Reel ou vídeo que vai receber a entrega.",
        },
        {
          num: "03",
          title: "Pague no Pix ou Cartão e acompanhe",
          desc: "Saldo creditado automaticamente pela Stripe. Consulte o andamento e as opções de reposição na área de pedidos.",
        },
      ],
    },
    faq: {
      heading: "Respostas diretas antes de pedir.",
      subtext: "Tudo o que criadores, lojas e agências perguntam sobre segurança, velocidade, reposição e Pix.",
      items: [
        {
          q: "Preciso informar a senha do meu Instagram, TikTok ou YouTube?",
          a: "Nunca. A FollowMe precisa apenas do seu @usuário ou link público da publicação.",
        },
        {
          q: "Quanto tempo demora para começar a entrega?",
          a: "A estimativa varia por serviço. Consulte o tempo médio no catálogo ativo antes de fazer o pedido.",
        },
        {
          q: "E se cair algum seguidor depois da entrega?",
          a: "Confira se o serviço oferece reposição e consulte o prazo indicado na ficha.",
        },
        {
          q: "Como funciona o pagamento no Brasil?",
          a: "Você adiciona saldo em Reais via Checkout oficial da Stripe usando Pix instantâneo 24/7 ou Cartão de Crédito. Não há mensalidade obrigatória.",
        },
        {
          q: "Agências e revendedores podem automatizar via API?",
          a: "Sim. Toda conta inclui chave de API v2 compatível com o padrão mundial de painéis SMM, além de Pedido em Massa e Painel Filho White-Label.",
        },
      ],
    },
    agencyBanner: {
      heading: "Atende clientes ou revende crescimento social?",
      subtext:
        "Integre direto na API v2 padrão SMM, dispare pedidos em massa em segundos ou crie seu próprio Painel Filho com sua marca.",
      ctaApi: "Documentação API v2",
      ctaPartners: "Programa de Parcerias",
    },
    footer: {
      tagline:
        "Crescimento social rápido e transparente para Instagram, TikTok e YouTube. Pagamento Stripe Pix e Cartão 24/7, garantia de reposição e API v2.",
      platformTitle: "Plataforma",
      networksTitle: "Redes Populares",
      helpTitle: "Suporte e Políticas",
      servicesCatalog: "Catálogo Completo",
      apiDocs: "Documentação API v2",
      partners: "Parcerias e Revenda",
      signIn: "Acessar Painel",
      createAccount: "Criar Conta Grátis",
      faq: "Perguntas Frequentes",
      terms: "Termos e Reembolso",
      resetPassword: "Recuperar Senha",
      supportTicket: "Abrir Ticket de Suporte",
      rights: "Todos os direitos reservados.",
      paymentsBadge: "STRIPE PIX E CARTÃO 24/7 · SEM SENHA · API v2",
    },
  },
  es: {
    metaTitle: "FollowMe | Panel SMM para Instagram, TikTok y YouTube",
    metaDescription:
      "Consulta los servicios de Instagram, TikTok & YouTube por métrica. El catálogo de servicios activos indica las tarifas y condiciones de cada modalidad.",
    hero: {
      eyebrow: "CATÁLOGO DE SERVICIOS · SIN CONTRASEÑA",
      headlineStart: "Tu buen contenido no puede ",
      headlineAccent: "parecer vacío.",
      subtext:
        "Compara seguidores, likes y vistas en Instagram, TikTok y YouTube. Revisa la cantidad, el precio y las condiciones antes de pedir.",
      primaryCta: "Elegir Mi Paquete",
      secondaryCta: "Ver Todos los Precios",
      visualCaption: "Entrega automatizada · Pago Stripe",
    },
    proofStrip: [
      { value: 0, suffix: "", label: "Contraseñas pedidas" },
    ],
    selector: {
      heading: "Elige la red. Ve el precio exacto al instante.",
      subtext:
        "Selecciona Instagram, TikTok o YouTube, elige seguidores, likes, vistas o comentarios y ordena en un clic.",
      stepNetwork: "1. Red social",
      stepGoal: "2. Qué necesitas",
      stepTier: "3. Nivel de entrega",
      stepQuantity: "4. Selecciona paquete",
      popularBadge: "Más Popular",
      per1kLabel: "por 1,000",
      startTimeLabel: "Inicio prom.",
      refillLabel: "días reposición",
      noPasswordNote: "Solo tu @usuario o enlace público. Nunca tu contraseña.",
      orderBtnPrefix: "Continuar con",
      allServicesLink: "Ver catálogo completo",
      goals: {
        followers: "Seguidores",
        subscribers: "Suscriptores",
        likes: "Likes",
        views: "Vistas",
        comments: "Comentarios",
      },
      emptyState: "Selecciona otra métrica o explora el catálogo completo.",
    },
    pains: {
      eyebrow: "POR QUÉ BUENOS PERFILES PASAN DESAPERCIBIDOS",
      heading: "La gente mira tus números antes de confiar en tu oferta.",
      subtext:
        "Inviertes horas creando contenido. Sin prueba social inicial, los visitantes se van antes de leer tu biografía.",
      beforeLabel: "Sin impulso",
      afterLabel: "Con FollowMe",
      items: [
        {
          tag: "Destino público",
          title: "Comprueba el perfil",
          pain: "Un destino privado puede impedir que se identifique el contenido.",
          fix: "Abre el perfil sin iniciar sesión y comprueba el usuario.",
          statBefore: "Perfil",
          statAfter: "Enlace público",
          statLabel: "Destino",
        },
        {
          tag: "Formato del vídeo",
          title: "Identifica la publicación",
          pain: "Las historias y los Reels tienen enlaces y ventanas de publicación diferentes.",
          fix: "Elige el servicio que corresponde al formato publicado.",
          statBefore: "Contenido",
          statAfter: "Formato",
          statLabel: "Selección",
        },
        {
          tag: "Condiciones",
          title: "Lee la ficha del servicio",
          pain: "Una tarifa por mil y un paquete cerrado tienen unidades distintas.",
          fix: "Comprueba el mínimo, el máximo y la reposición de la opción elegida.",
          statBefore: "Cantidad",
          statAfter: "Unidad",
          statLabel: "Presupuesto",
        },
      ],
    },
    directory: {
      heading: "Precios claros organizados por red.",
      subtext: "Sin suscripciones ocultas. Cada tarifa corresponde a 1,000 unidades.",
      fromLabel: "Desde",
      per1k: "/ 1,000",
      viewAllNetwork: "Ver todos los paquetes",
      orderNow: "Pedir",
    },
    howItWorks: {
      heading: "En marcha en tres pasos simples.",
      subtext: "Diseñado para creadores rápidos y agencias con alto volumen.",
      paymentNote: "Pago seguro con Stripe (tarjeta).",
      steps: [
        {
          num: "01",
          title: "Elige tu paquete exacto",
          desc: "Selecciona red, métrica y cantidad con el precio final visible desde el inicio.",
        },
        {
          num: "02",
          title: "Pega tu enlace público",
          desc: "Solo necesitamos tu @usuario o enlace del video. Jamás pedimos contraseñas.",
        },
        {
          num: "03",
          title: "Paga con Stripe y mira el avance",
          desc: "Consulta el estado y las opciones de reposición en el panel.",
        },
      ],
    },
    faq: {
      heading: "Respuestas claras antes de ordenar.",
      subtext: "Todo sobre seguridad, tiempos de entrega, reposición y pagos.",
      items: [
        {
          q: "¿Necesito compartir mi contraseña?",
          a: "Nunca. FollowMe solo necesita tu nombre de usuario o enlace público.",
        },
        {
          q: "¿Qué tan rápido empieza la entrega?",
          a: "La estimación varía por servicio. Consulta el tiempo medio en el catálogo activo antes de pedir.",
        },
        {
          q: "¿Qué pasa si bajan algunos seguidores?",
          a: "Revisa si el servicio ofrece reposición y el plazo que indica su ficha.",
        },
        {
          q: "¿Son pagos únicos o suscripciones?",
          a: "Todos los paquetes estándar son pagos únicos desde tu saldo recargado vía Stripe.",
        },
        {
          q: "¿Tienen API para agencias y revendedores?",
          a: "Sí, incluimos API v2 estándar SMM, pedidos masivos y Panel Hijo marca blanca.",
        },
      ],
    },
    agencyBanner: {
      heading: "¿Tienes agencia o revendes crecimiento social?",
      subtext:
        "Conéctate a nuestra API v2 estándar SMM, envía pedidos masivos o lanza tu propio Panel Hijo.",
      ctaApi: "Ver Docs API v2",
      ctaPartners: "Alianzas para Agencias",
    },
    footer: {
      tagline:
        "Crecimiento social transparente para Instagram, TikTok y YouTube con pagos Stripe, garantía de reposición y API v2.",
      platformTitle: "Plataforma",
      networksTitle: "Redes Populares",
      helpTitle: "Soporte y Legal",
      servicesCatalog: "Catálogo Completo",
      apiDocs: "Documentación API v2",
      partners: "Alianzas y Revendedores",
      signIn: "Entrar al Panel",
      createAccount: "Crear Cuenta Gratis",
      faq: "Preguntas Frecuentes",
      terms: "Términos y Reembolsos",
      resetPassword: "Restablecer Contraseña",
      supportTicket: "Abrir Ticket",
      rights: "Todos los derechos reservados.",
      paymentsBadge: "STRIPE USD & BRL · SIN CONTRASEÑA · AUTOMATIZADO 24/7",
    },
  },
};

export function getLandingCopy(locale: AppLocale): LandingCopy {
  return LANDING_COPY[locale] || LANDING_COPY.en;
}
