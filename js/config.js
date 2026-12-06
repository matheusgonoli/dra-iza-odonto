/**
 * Configuração centralizada da clínica Odontologia Dra. Iza Rodriguez.
 * Edite os dados abaixo para atualizar textos, contatos, tratamentos,
 * galeria real e depoimentos em toda a landing page.
 */
const CLINIC_CONFIG = {
  clinicName: "Odontologia Dra. Iza Rodriguez",
  brandTitle: "Dra. Iza Rodriguez",
  brandSubtitle: "Odontologia & Estética",
  doctorName: "Dra. Iza Rodriguez",
  specialtyTitle: "Odontologia Estética Avançada & Harmonização Orofacial",
  cro: "CRO-SP",
  responsibleNotice:
    "Responsável Técnica: Dra. Iza Rodriguez • Cirurgiã-Dentista (CRO-SP). As informações e imagens exibidas têm caráter informativo e não substituem a avaliação clínica presencial individualizada.",

  contact: {
    whatsappNumber: "5511980902525",
    whatsappFormatted: "(11) 98090-2525",
    instagramHandle: "@dra.izarodriguez",
    instagramUrl: "https://www.instagram.com/dra.izarodriguez/",
    addressFull: "Praça Sílvio Romero, 37 — Tatuapé, São Paulo - SP",
    addressShort: "Praça Sílvio Romero, 37 — Tatuapé, São Paulo/SP",
    neighborhoodNote:
      "Localização privilegiada no coração do Tatuapé, a poucos minutos do Metrô Tatuapé, Shopping Metrô Tatuapé e principais vias da Zona Leste.",
    hours: "Segunda a Sexta: 09h às 19h • Sábado: sob agendamento",
    mapsQuery: "Praça Sílvio Romero, 37 - Tatuapé, São Paulo - SP",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+S%C3%ADlvio+Romero,+37+-+Tatuap%C3%A9,+S%C3%A3o+Paulo+-+SP",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Pra%C3%A7a%20S%C3%ADlvio%20Romero%2C%2037%20-%20Tatuap%C3%A9%2C%20S%C3%A3o%20Paulo%20-%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },

  messages: {
    defaultEvaluation:
      "Olá! Gostaria de agendar uma avaliação na Odontologia Dra. Iza Rodriguez no Tatuapé.",
    treatmentPrefix:
      "Olá! Gostaria de saber mais e agendar uma avaliação para o tratamento de",
    beforeAfterEvaluation:
      "Olá! Vi o resultado de transformação estética no site e gostaria de agendar uma avaliação do meu sorriso com a Dra. Iza Rodriguez.",
  },

  images: {
    logo: "assets/img/logo-dra-iza.webp",
    doctorProfile: "assets/img/dra-iza.webp",
    doctorCare: "assets/img/atendimento-odontologia.webp",
    doctorHarmonization: "assets/img/atendimento-harmonizacao.webp",
    doctorWelcome: "assets/img/dra-iza-acolhimento.webp",
    doctorOffice: "assets/img/dra-iza-consultorio.webp",
    beforeSmile: "assets/img/resultado-antes.webp",
    afterSmile: "assets/img/resultado-depois.webp",
  },

  treatments: [
    {
      id: "estetica-lentes",
      title: "Estética Dental & Lentes de Contato",
      shortTag: "Mais procurado",
      description:
        "Harmonização do sorriso com naturalidade, proporção e translucidez sob medida, utilizando planejamento estético detalhado.",
      highlights: [
        "Lentes em porcelana ultrafinas",
        "Facetas em resina estratificada",
        "Acabamento natural sob magnificação",
      ],
      icon: "sparkles",
      whatsappMessage:
        "Olá! Tenho interesse em Estética Dental & Lentes de Contato e gostaria de agendar uma avaliação com a Dra. Iza Rodriguez.",
    },
    {
      id: "clareamento-dental",
      title: "Clareamento Dental",
      shortTag: "Sorriso iluminado",
      description:
        "Técnicas seguras e supervisionadas para devolver luminosidade ao sorriso, preservando o esmalte e controlando a sensibilidade.",
      highlights: [
        "Protocolo de consultório ou combinado",
        "Controle rigoroso de sensibilidade",
        "Tom harmônico e natural",
      ],
      icon: "sun",
      whatsappMessage:
        "Olá! Gostaria de agendar uma avaliação para Clareamento Dental na clínica da Dra. Iza Rodriguez.",
    },
    {
      id: "implantes-dentarios",
      title: "Implantes Dentários",
      shortTag: "Reabilitação oral",
      description:
        "Reabilitação funcional e estética com planejamento preciso para devolver segurança ao mastigar, falar e sorrir com tranquilidade.",
      highlights: [
        "Planejamento cirúrgico detalhado",
        "Próteses estéticas personalizadas",
        "Acompanhamento próximo em cada fase",
      ],
      icon: "shield",
      whatsappMessage:
        "Olá! Gostaria de saber mais sobre Implantes Dentários e agendar uma avaliação no Tatuapé.",
    },
    {
      id: "ortodontia-alinhadores",
      title: "Ortodontia & Alinhadores",
      shortTag: "Alinhamento discreto",
      description:
        "Correção do posicionamento dental de forma discreta, confortável e previsível para equilibrar estética, mordida e saúde gengival.",
      highlights: [
        "Alinhadores transparentes removíveis",
        "Acompanhamento periódico dedicado",
        "Conforto no dia a dia",
      ],
      icon: "smile",
      whatsappMessage:
        "Olá! Tenho interesse em Ortodontia & Alinhadores e gostaria de agendar minha avaliação com a Dra. Iza Rodriguez.",
    },
    {
      id: "prevencao-profilaxia",
      title: "Prevenção & Profilaxia",
      shortTag: "Saúde contínua",
      description:
        "Limpeza profunda, remoção de biofilme e check-up preventivo para manter gengivas saudáveis e preservar seus tratamentos por muito mais tempo.",
      highlights: [
        "Profilaxia completa e polimento",
        "Avaliação preventiva minuciosa",
        "Orientação personalizada de cuidados",
      ],
      icon: "heart",
      whatsappMessage:
        "Olá! Gostaria de agendar uma consulta de Prevenção & Profilaxia com a Dra. Iza Rodriguez.",
    },
    {
      id: "harmonizacao-orofacial",
      title: "Harmonização Orofacial",
      shortTag: "Equilíbrio facial",
      description:
        "Equilíbrio e rejuvenescimento facial integrados ao sorriso, valorizando seus traços naturais com leveza, segurança e elegância.",
      highlights: [
        "Visão integrada entre face e sorriso",
        "Procedimentos minimamente invasivos",
        "Naturalidade sem excessos",
      ],
      icon: "feather",
      whatsappMessage:
        "Olá! Gostaria de agendar uma avaliação para Harmonização Orofacial na clínica da Dra. Iza Rodriguez.",
    },
  ],

  gallery: [
    {
      src: "assets/img/atendimento-odontologia.webp",
      title: "Precisão no Atendimento Odontológico",
      category: "Estética Dental",
      caption:
        "Cuidado artesanal e atenção absoluta aos detalhes durante procedimentos de estética e acabamento do sorriso.",
    },
    {
      src: "assets/img/atendimento-harmonizacao.webp",
      title: "Harmonização Orofacial com Delicadeza",
      category: "Harmonização",
      caption:
        "Procedimentos faciais executados com planejamento anatômico preciso para valorizar a expressão natural.",
    },
    {
      src: "assets/img/dra-iza-acolhimento.webp",
      title: "Atendimento Humanizado & Próximo",
      category: "Acolhimento",
      caption:
        "Uma experiência leve, transparente e acolhedora para que você se sinta seguro(a) em cada consulta.",
    },
    {
      src: "assets/img/dra-iza-consultorio.webp",
      title: "Consultório no Coração do Tatuapé",
      category: "Estrutura Clínica",
      caption:
        "Ambiente preparado com rigor de biossegurança e iluminação clínica moderna na Praça Sílvio Romero, 37.",
    },
  ],

  testimonials: [
    {
      name: "Camila Ferreira",
      treatment: "Estética Dental & Lentes",
      location: "Tatuapé, SP",
      quote:
        "Atendimento impecável do início ao fim. A Dra. Iza explica cada detalhe com calma e o resultado do meu sorriso ficou extremamente natural.",
    },
    {
      name: "Ricardo Almeida",
      treatment: "Clareamento & Profilaxia",
      location: "Anália Franco, SP",
      quote:
        "Clínica muito bem localizada na Praça Sílvio Romero, ambiente super limpo e acolhedor. Zero pressa no atendimento e muito profissionalismo.",
    },
    {
      name: "Juliana Martins",
      treatment: "Harmonização Orofacial",
      location: "Tatuapé, SP",
      quote:
        "Senti total segurança desde a primeira avaliação. A delicadeza na execução e o respeito à naturalidade fazem toda a diferença.",
    },
  ],
};
