/**
 * CANONICAL SITE CONTENT SEED SNAPSHOT — Xperience Climb
 *
 * Representa 100% do conteúdo editorial atual do site (Pedra Bela, Fazenda Ipanema,
 * Pacotes, Calendário, Comunidade, FAQ, Navegação, Footer e SEO) em formato
 * pronto para importação idempotente no Sanity CMS (ADR 0004).
 *
 * Este arquivo é intencionalmente autocontido (zero imports de src/themes/configs
 * ou src/lib/constants) para permanecer válido como baseline/seed mesmo após a
 * remoção futura dos arquivos legados na Fase 6.
 */

import type { SanitySeedSnapshot } from './seed.schema';

export const SITE_CONTENT_SEED: SanitySeedSnapshot = {
  schemaVersion: '1.0.0',
  snapshotDate: '2026-12-14',
  sourceCommitNote:
    'Canonical snapshot of Xperience Climb content extracted from main (pedra-bela, fazenda-ipanema, constants, community-data).',
  siteSettings: {
    _id: 'siteSettings',
    _type: 'siteSettings',
    activeDestination: {
      _type: 'reference',
      _ref: 'destination-pedra-bela',
    },
    baseTripDate: '2026-11-28',
    isBaseTripSoldOut: false,
    contactInfo: {
      address: 'Padaria São João, Rua Bernardino de Lima Paes, 07 - Centro',
      distance: '119km de São Paulo',
      phone: '(11) 99541-3539',
      email: 'marcosishino@gmail.com',
      instagram: '@xperiencehubs',
    },
    navigationItems: [
      {
        id: 'hero',
        label: 'Início',
        icon: '🏔️',
        group: 'main',
      },
      {
        id: 'sobre',
        label: 'Sobre',
        icon: '🌿',
        group: 'main',
      },
      {
        id: 'iniciante',
        label: 'Iniciantes',
        icon: '🧗',
        group: 'main',
      },
      {
        id: 'calendario',
        label: 'Calendário',
        icon: '📅',
        group: 'main',
      },
      {
        id: 'pacotes',
        label: 'Pacotes',
        icon: '💎',
        group: 'main',
      },
      {
        id: 'programacao',
        label: 'Programação',
        icon: '⏰',
        group: 'services',
      },
      {
        id: 'timeline',
        label: 'O Dia',
        icon: '📅',
        group: 'services',
      },
      {
        id: 'seguranca',
        label: 'Segurança',
        icon: '🛡️',
        group: 'services',
      },
      {
        id: 'galeria',
        label: 'Galeria',
        icon: '📸',
        group: 'content',
      },
      {
        id: 'comunidade',
        label: 'Comunidade',
        icon: '🤝',
        group: 'content',
      },
      {
        id: 'localizacao',
        label: 'Local',
        icon: '📍',
        group: 'location',
      },
    ],
    navigationGroups: {
      main: {
        label: 'Principal',
        items: ['hero', 'sobre', 'iniciante', 'calendario', 'pacotes'],
      },
      services: {
        label: 'Serviços',
        items: ['programacao', 'timeline', 'seguranca'],
      },
      content: {
        label: 'Conteúdo',
        items: ['galeria', 'comunidade'],
      },
      location: {
        label: 'Localização',
        items: ['localizacao'],
      },
    },
    nextEvents: [
      {
        date: 'Janeiro 2027',
        location: 'A definir',
        isSecret: true,
      },
      {
        date: 'Março 2027',
        location: 'A definir',
        isSecret: true,
      },
      {
        date: 'Maio 2027',
        location: 'A definir',
        isSecret: true,
      },
    ],
    featuredPackages: [
      {
        _type: 'reference',
        _ref: 'package-basico',
      },
      {
        _type: 'reference',
        _ref: 'package-intermediario',
      },
      {
        _type: 'reference',
        _ref: 'package-avancado',
      },
      {
        _type: 'reference',
        _ref: 'package-corporativo',
      },
      {
        _type: 'reference',
        _ref: 'package-anual',
      },
    ],
    communityInstructors: [
      {
        _type: 'reference',
        _ref: 'instructor-celso-ossamu',
      },
    ],
    communityPartners: [
      {
        _type: 'reference',
        _ref: 'partner-flona-ipanema',
      },
      {
        _type: 'reference',
        _ref: 'partner-equipamentos-verticais',
      },
      {
        _type: 'reference',
        _ref: 'partner-pousada-aventura',
      },
    ],
    globalSafetyProcedures: [
      {
        _type: 'reference',
        _ref: 'safety-pre-climb-check',
      },
    ],
    visitedLocations: [
      {
        _type: 'reference',
        _ref: 'visited-fazenda-ipanema',
      },
      {
        _type: 'reference',
        _ref: 'visited-pedra-bela',
      },
    ],
    defaultSeo: {
      title: 'Vivência de Escalada em Pedra Bela - SP | Xperience Climb',
      description:
        'Vivência de escalada em rocha natural em Pedra Bela - SP. Guias certificados, equipamentos homologados UIAA/CE, seguro aventura e almoço incluso. Reserve já!',
      canonicalUrl: 'https://climb.xperiencehubs.com',
      ogImage: '/images/site-og.jpg',
    },
  },
  destinations: [
    {
      _id: 'destination-pedra-bela',
      _type: 'destination',
      slug: {
        _type: 'slug',
        current: 'pedra-bela',
      },
      name: 'Pedra Bela',
      isPublished: true,
      visual: {
        primaryColor: '#1B4332',
        primaryColorHover: '#153628',
        primaryColorActive: '#0E241B',
        accentColor: '#C85A32',
        backgroundColor: '#FAF8F5',
        surfaceColor: '#FFFFFF',
        textColor: '#1A202C',
        textSecondaryColor: '#4A5568',
        borderColor: '#E8E3D7',
        gradientFrom: '#1B4332',
        gradientTo: '#2D6A4F',
        heroOverlay: 'rgba(27, 67, 50, 0.7)',
        cardBackground: '#FFFFFF',
      },
      brand: {
        name: 'XPERIENCE',
        accent: 'climb',
        tagline: 'Pedra Bela · SP',
        icon: '/assets/logo.svg',
        navLinks: [
          {
            label: 'O Lugar',
            href: '#lugar',
          },
          {
            label: 'Batismo',
            href: '#batismo',
          },
          {
            label: 'Próximas Saídas',
            href: '#calendario',
          },
          {
            label: 'Pacotes',
            href: '#pacotes',
          },
          {
            label: 'Galeria',
            href: '#galeria',
          },
          {
            label: 'FAQ',
            href: '#faq',
          },
        ],
        cta: {
          label: 'Agendar Ida ↗',
          href: '#pacotes',
        },
      },
      heroSection: {
        badge: 'VIVÊNCIA · 01 | ESCALADA EM ROCHA',
        title: {
          line1: 'VIVÊNCIA DE',
          line2: 'ESCALADA EM',
          line3Highlight: 'ROCHA',
          line4Prefix: 'em conexão com a',
          line4Italic: 'natureza.',
        },
        description:
          'Viva a experiência autêntica de subir a rocha natural de Pedra Bela. Guias credenciados, equipamentos UIAA/CE, seguro de aventura e almoço caipira completo no mirante.',
        primaryCta: {
          label: 'AGENDAR ADVENTURA ›',
          href: '#pacotes',
        },
        secondaryCta: {
          label: 'Como Funciona',
          href: '#batismo',
        },
        photo: {
          src: '/images/themes/pedra-bela/hero.jpg',
          alt: 'Vivência de Escalada na Rocha em Pedra Bela - SP',
          topMetaBadge: "GPS: 22°42'S 46°26'W · ALT 1.120M",
          bottomMetaBadge: 'PEDRA DO SANTUÁRIO · 119 KM DE SP',
          sideBadges: ['Setor Escola', 'Granito Natural'],
          authorQuote: {
            author: 'Vivência de Batismo',
            quote: '"Minha primeira vez na rocha natural!"',
            icon: '🧗',
          },
          botanicalLeavesSvg: '/assets/icons/botanical-leaves.svg',
        },
      },
      destinationSection: {
        badge: 'CAP · 01 · O LUGAR',
        title: 'ESCALADA EM',
        titleAccent: 'Pedra Bela',
        subtitle:
          'Paredões monumentais da Serra da Mantiqueira com setor escola perfeito para iniciantes.',
        cards: [
          {
            id: 'pedra-do-santuario',
            badgeNumber: '01',
            badgeColor: 'forest',
            title: 'Pedra do Santuário',
            description:
              'Monólito monumental com vias de escalada em granito bem protegidas e vista panorâmica de 360° no topo.',
            tag: '📍 Campo Escola de Escalada',
            image: '/images/themes/pedra-bela/escalada-1.png',
            alt: 'Monólito da Pedra do Santuário com vias de escalada em rocha em Pedra Bela - SP',
          },
          {
            id: 'almoco-no-mirante',
            badgeNumber: '03',
            badgeColor: 'sun',
            title: 'Almoço no Mirante',
            description:
              'Almoço caipira completo à vontade no fogão a lenha após a rocha, finalizado com café no mirante ao pôr do sol.',
            tag: '☕ Fogão a lenha & Mirante',
            image: '/images/themes/pedra-bela/restaurante-1.jpg',
            alt: 'Almoço caipira no fogão a lenha no restaurante do mirante em Pedra Bela - SP',
          },
        ],
      },
      beginnerSection: {
        badge: 'CAP · 02 · BATISMO INICIANTE',
        title: 'NUNCA ESCALOU?',
        titleAccent: 'ótimo, você é quem buscamos.',
        description:
          'Você não precisa de força muscular nem de equipamento próprio. O batismo foi feito para você vivenciar a rocha pela primeira vez com acolhimento, instrução paciente e segurança total.',
        polaroid: {
          badge: 'SETOR · ESCOLA',
          illustrationSvg: '/assets/icons/badge-iniciantes.svg',
          alt: 'Iniciantes na Rocha',
          title: 'Zero Experiência? Perfeito!',
          description:
            'Você sobe no seu próprio ritmo com a corda sempre tensionada. Se quiser subir 3 metros ou chegar ao topo, a decisão é sua!',
          footerNote: '⭐ Vagas exclusivas e limitadas por saída',
        },
        benefitCards: [
          {
            tag: 'BENEFÍCIO',
            tagColor: 'terracotta',
            title: 'Instrutor ao Seu Lado',
            description:
              'Cada pisada e movimento é guiado com técnica e incentivo para você superar seus limites.',
          },
          {
            tag: 'SEGURANÇA',
            tagColor: 'forest',
            title: '100% Equipamento Seguro',
            description:
              'Equipamentos homologados internacionais UIAA/CE colocados e ajustados pelo guia.',
          },
        ],
      },
      calendarSection: {
        badge: 'AGENDA · EXPEDIÇÕES · BIMESTRAL',
        title: 'PRÓXIMAS SAÍDAS',
        titleAccent: 'confirmadas',
        subtitle:
          'Turmas limitadas a no máximo 8 pessoas por saída para garantir segurança máxima e ritmo personalizado na rocha.',
        items: [
          {
            day: '28',
            monthYear: 'NOV / 2026',
            status: 'Vagas Abertas',
            statusColor: 'forest',
            durationType: '1 Dia · Sábado',
            title: 'Pedra Bela · Pedra do Santuário',
            location: 'Pedra Bela · Pedra do Santuário',
            distance: '📍 119 km de São Paulo',
            features: [
              'Setor Escola (vias fáceis de granito)',
              'Equipamentos UIAA/CE inclusos',
              'Almoço Caipira no Mirante',
            ],
            spots: '6 vagas disponíveis',
            spotsColor: 'forest',
            ctaText: 'Selecionar Esta Data',
            ctaHref: '#pacotes',
          },
          {
            day: '19',
            monthYear: 'DEZ / 2026',
            status: 'Confirmado',
            statusColor: 'terracotta',
            ribbon: 'Fim de Ano',
            durationType: '1 Dia · Sábado',
            title: 'Pedra Bela · Especial de Natal',
            location: 'Pedra Bela · Especial de Natal',
            distance: '📍 119 km de São Paulo',
            features: [
              'Batismo e Vias Avançadas',
              'Opção de Mega Tirolesa 1.950m',
              'Brinde Especial de Encerramento',
            ],
            spots: '4 vagas restantes!',
            spotsColor: 'terracotta',
            ctaText: 'Selecionar Esta Data',
            ctaHref: '#pacotes',
          },
          {
            day: '23',
            monthYear: 'JAN / 2027',
            status: 'Pré-Reserva',
            statusColor: 'sun',
            durationType: 'Temporada 2027',
            title: 'Pedra Bela · Temporada Verão',
            location: 'Pedra Bela · Temporada Verão',
            distance: '📍 119 km de São Paulo',
            features: [
              'Horário matutino com rocha na sombra',
              'Banho nas cachoeiras no pós-escalada',
              'Almoço Caipira no Mirante',
            ],
            spots: '8 vagas abertas',
            spotsColor: 'sun',
            ctaText: 'Lista de Espera WhatsApp',
            ctaHref:
              'https://wa.me/5511995413539?text=Olá!%20Gostaria%20de%20entrar%20na%20lista%20de%20espera%20para%2023%20de%20Janeiro%20em%20Pedra%20Bela',
            isExternal: true,
          },
        ],
      },
      packagesSection: {
        badge: 'CAP · 03 · PACOTES & VIAS',
        title: 'ESCOLHA SUA',
        titleAccent: 'via de aventura',
        nextConfirmedDate: {
          prefix: 'Próxima Saída Confirmada:',
          date: '28 de Novembro de 2026',
          otherDateCta: {
            label: 'Solicitar Outra Data',
            href: 'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20outra%20data%20para%20a%20viv%C3%AAncia%20em%20Pedra%20Bela.',
          },
        },
        items: [
          {
            id: 'agarrao',
            badge: 'VIA · BATISMO',
            badgeColor: 'forest',
            statusBadge: 'MAIS PROCURADO',
            headerColor: 'forest',
            prefix: 'PACOTE',
            name: 'AGARRÃO',
            duration: '1 dia',
            level: 'Campo Escola',
            levelColor: 'text-forest-700',
            description: 'Curta uma vivência de escalada na natureza.',
            originalPrice: 330,
            originalPriceFormatted: 'R$ 330,00',
            price: 277,
            priceFormatted: 'R$ 277,00',
            priceUnit: '/ pessoa',
            installment: 'Parcelamento em até 3x sem juros',
            features: [
              'Escalada em rocha natural',
              'Equipamento de segurança',
              'Instrutor experiente',
              'Seguro Aventura',
              'Saboroso Almoço (restaurante à vontade)',
              'Pôr do Sol Mirante com café',
            ],
            bonusTitle: 'BÔNUS EXCLUSIVOS:',
            bonus: ['Coach de vida'],
            disabled: false,
            ctaText: 'Adicionar ao Carrinho',
            ctaHref: '#checkout',
            buttonStyle: 'terracotta',
          },
          {
            id: 'crux',
            badge: 'CRUX · INTERMEDIÁRIO',
            badgeColor: 'terracotta',
            statusBadge: 'INDISPONÍVEL',
            headerColor: 'terracotta',
            prefix: 'PACOTE',
            name: 'CRUX',
            duration: '1 dia',
            level: 'Intermediário',
            levelColor: 'text-terracotta-500',
            description: 'Aproveite seu dia de escalada e um descanso merecido.',
            originalPrice: 510,
            originalPriceFormatted: 'R$ 510,00',
            price: 447,
            priceFormatted: 'R$ 447,00',
            priceUnit: '/ pessoa',
            installment: 'Opção com pernoite em pousada acolhedora',
            features: [
              'Escalada em rocha natural',
              'Equipamento de segurança',
              'Instrutor experiente',
              'Seguro Aventura',
              'Hospedagem',
              'Saboroso Almoço (restaurante à vontade)',
              'Pôr do Sol Mirante com café',
            ],
            bonusTitle: 'BÔNUS EXCLUSIVOS:',
            bonus: ['Coach de vida'],
            statusText: 'Indisponível',
            statusSubtext: 'Temporariamente sem vagas',
            disabled: true,
            ctaText: 'Entrar na Lista de Espera',
            ctaHref:
              'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20entrar%20na%20lista%20de%20espera%20para%20o%20Pacote%20CRUX%20em%20Pedra%20Bela.',
            buttonStyle: 'disabled',
          },
          {
            id: 'alma-vertical',
            badge: 'CUME · AVANÇADO',
            badgeColor: 'forest-dark',
            statusBadge: 'INDISPONÍVEL',
            headerColor: 'forest-dark',
            prefix: 'PACOTE',
            name: 'ALMA VERTICAL',
            duration: '2 dias',
            level: 'Avançado / 2 Dias',
            levelColor: 'text-forest-700',
            description: 'Seu fim de semana intenso de escalada e aventura.',
            originalPrice: 750,
            originalPriceFormatted: 'R$ 750,00',
            price: 667,
            priceFormatted: 'R$ 667,00',
            priceUnit: '/ pessoa',
            installment: 'Fim de semana completo de imersão na rocha',
            features: [
              'Escalada em rocha natural',
              'Equipamento de segurança',
              'Instrutor experiente',
              'Seguro Aventura',
              'Hospedagem + Café da manhã completo',
              'Saboroso Almoço (restaurante à vontade)',
              'Pôr do Sol Mirante com café',
              'Mais um super dia extra de escalada',
            ],
            bonusTitle: 'BÔNUS EXCLUSIVOS:',
            bonus: ['Coach de vida'],
            statusText: 'Indisponível',
            statusSubtext: 'Temporariamente sem vagas',
            disabled: true,
            ctaText: 'Entrar na Lista de Espera',
            ctaHref:
              'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20entrar%20na%20lista%20de%20espera%20para%20o%20Pacote%20ALMA%20VERTICAL%20em%20Pedra%20Bela.',
            buttonStyle: 'disabled',
          },
        ],
        corporateCard: {
          badge: '🏢 EXPEDIÇÕES CORPORATIVAS & TEAM BUILDING',
          title: 'XPERIENCE CORPORATIVO',
          description:
            'Leve sua equipe e liderança para fora do escritório: uma vivência na rocha natural desenhada para desenvolver confiança mútua, comunicação clara, superação e coesão de time.',
          duration: '1 ou 2 Dias · Formato Sob Medida',
          features: [
            'Dinâmicas práticas de Team Building, liderança e confiança',
            'Transporte executivo ida e volta (a partir de São Paulo capital)',
            'Gastronomia completa inclusa (café, almoço regional e pôr do sol)',
            'Acessível para todos os perfis (sem necessidade de experiência prévia)',
            'Guias certificados, equipamentos UIAA/CE e Seguro Aventura individual',
            'Formato flexível: Day-use (1 dia) ou Imersão com pousada (2 dias)',
          ],
          bonusTitle: 'BÔNUS EXCLUSIVOS:',
          bonus: [
            'Facilitador de Team Building & Coach Executivo + Registro fotográfico da equipe',
          ],
          rightTag: 'Grupos & Empresas',
          rightHighlight: 'SOB CONSULTA',
          ctaText: 'Solicitar Orçamento WhatsApp',
          ctaHref:
            'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20Pacote%20Xperience%20Corporativo%20(Empresas).',
        },
        annualCard: {
          badge: '👑 PROGRAMA ANUAL DE AVENTURA',
          title: 'XPERIENCE ANUAL',
          description:
            'A jornada definitiva: uma saída a cada 2 meses para lugares surpreendentes com transporte executivo de SP e suporte VIP.',
          duration: '12 Meses · 6 Saídas Exclusivas',
          features: [
            '6 Saídas exclusivas por ano',
            'Transporte ida e volta incluso (a partir de São Paulo capital)',
            'Almoço completo em cada destino',
            'Roteiros variados e inéditos',
            'Todo equipamento e instrução inclusos',
            'Comunidade exclusiva de aventureiros',
          ],
          bonusTitle: 'BÔNUS EXCLUSIVOS:',
          bonus: ['Kit Xperience exclusivo (Mochila técnica, camiseta e cantil)'],
          rightTag: 'Passaporte Exclusivo',
          rightHighlight: '12 VAGAS / ANO',
          ctaText: 'Entrar na Lista VIP WhatsApp',
          ctaHref:
            'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20entrar%20na%20lista%20VIP%20do%20Programa%20Xperience%20Anual.',
        },
      },
      scheduleSection: {
        badge: 'CAP · 04 · LOGÍSTICA & OPERAÇÃO',
        title: 'PROGRAMAÇÃO &',
        titleAccent: 'o que levar',
        hoursCard: {
          icon: '⏰',
          tag: 'JANELA OPERACIONAL',
          time: '08:30h às 18:00h',
          description:
            'Início com recepção e café na Padaria São João (08:30h). Término previsto no Mirante com o pôr do sol (18:00h).',
        },
        checklistCard: {
          icon: '🎒',
          title: 'O que levar na mochila',
          items: [
            'Roupas confortáveis (calça flexível de ginástica ou bermuda e camiseta leve)',
            'Tênis fechado esportivo com solado aderente (não usar chinelos ou sandálias)',
            'Garrafa de água (mínimo 1,5L por pessoa para hidratação)',
            'Protetor solar, repelente e óculos escuros',
            'Agasalho corta-vento ou moletom leve para o fim de tarde no mirante',
          ],
        },
        corporateCard: {
          badge: '🏢 EXPEDIÇÕES CORPORATIVAS',
          title: 'Team Building na Rocha',
          description:
            'Leve sua liderança e time para vivenciar confiança, comunicação e superação mútua no ambiente natural da rocha.',
          ctaText: 'Solicitar Proposta Corporativa',
          ctaHref:
            'https://wa.me/5511995413539?text=Olá!%20Gostaria%20de%20uma%20proposta%20de%20Team%20Building%20corporativo',
        },
        guideSupportCard: {
          badge: '💬 CANAL DIRETO',
          title: 'Dúvidas com um Guia?',
          description:
            'Fale diretamente com os instrutores sobre nível de esforço, calçados adequados ou qualquer receio antes de reservar.',
          ctaText: 'Falar com Guia Certificado',
          ctaHref:
            'https://wa.me/5511995413539?text=Olá!%20Gostaria%20de%20tirar%20uma%20dúvida%20técnica%20com%20um%20guia%20sobre%20a%20escalada',
        },
      },
      safetySection: {
        badge: 'CAP · 05 · SEGURANÇA & PROTOCOLO',
        title: 'SUA INTEGRIDADE É',
        titleAccent: 'inegociável',
        equipmentIcons: [
          {
            src: '/assets/icons/icon-camping-chair.svg',
            alt: 'Cadeira Camping',
          },
          {
            src: '/assets/icons/icon-corda.svg',
            alt: 'Corda Nó 8',
          },
          {
            src: '/assets/icons/icon-mosquetao.svg',
            alt: 'Mosquetão UIAA',
          },
          {
            src: '/assets/icons/selo-uiaa.svg',
            alt: 'Selo UIAA CE',
          },
          {
            src: '/assets/icons/icon-capacete.svg',
            alt: 'Capacete UIAA',
          },
        ],
        protocols: [
          {
            icon: '🛡️',
            title: 'Escudo e profissionais',
            description:
              'Instrutores certificados com anos de experiência em montanha acompanhando cada centímetro da subida com ancoragem em redundância.',
          },
          {
            icon: '📋',
            title: 'Profissionalismo',
            description:
              'Seguro Aventura individual emitido antes de cada saída e equipamentos inspecionados rigorosamente sob padrão UIAA e CE.',
          },
        ],
      },
      timelineSection: {
        badge: 'ITINERÁRIO DE CAMPO',
        title: 'COMO SERÁ O SEU DIA',
        titleAccent: 'na rocha',
        subtitle:
          'Uma jornada meticulosamente planejada do primeiro contato com a rocha até a celebração do pôr do sol.',
        events: [
          {
            time: '09:00 - 15:30',
            activity: 'Escalada na rocha',
            icon: '🧗',
            color: 'forest',
          },
          {
            time: '16:00 - 17:00',
            activity: 'Saboroso almoço',
            icon: '🍽️',
            color: 'terracotta',
          },
          {
            time: '18:00',
            activity: 'Curtindo o Pôr do Sol',
            icon: '🌅',
            color: 'sun',
          },
        ],
      },
      gallerySection: {
        badge: 'REGISTROS · EXPERIÊNCIAS · AUTÊNTICAS',
        title: 'GALERIA DE',
        titleAccent: 'momentos reais',
        subtitle:
          'Sem atores nem poses forçadas. Fotos e gravações autênticas das nossas saídas na rocha de Pedra Bela.',
        categories: [
          {
            id: 'all',
            label: 'Todas',
          },
          {
            id: 'escalada',
            label: 'Escalada',
          },
          {
            id: 'paisagem',
            label: 'Cume & Paisagem',
          },
          {
            id: 'videos',
            label: 'Vídeos',
          },
        ],
        images: [
          {
            src: '/images/themes/pedra-bela/escalada-2.jpg',
            alt: 'Instrutor orientando participante no batismo de escalada em rocha em Pedra Bela SP',
            tag: 'Instrução',
            tagColor: 'forest',
            title: 'Batismo de Escalada em Rocha',
            category: 'escalada',
          },
          {
            src: '/images/themes/pedra-bela/escalada-3.jpg',
            alt: 'Aventureiros equipados com capacetes e baudriers homologados na base das vias',
            tag: 'Equipamentos',
            tagColor: 'terracotta',
            title: 'Preparação Técnica e Equipamentos',
            category: 'escalada',
          },
          {
            src: '/images/themes/pedra-bela/escalada-4.jpg',
            alt: 'Vista aberta e panorâmica da cordilheira da Mantiqueira a partir de Pedra Bela',
            tag: 'Mantiqueira',
            tagColor: 'forest',
            title: 'Mar de Montanhas da Mantiqueira',
            category: 'escalada',
          },
          {
            src: '/images/themes/pedra-bela/paisagem-3.jpg',
            alt: 'Escalador superando via escola na rocha natural com acompanhamento e segurança total',
            tag: 'Superação',
            tagColor: 'forest',
            title: 'Conquista da Primeira Via',
            category: 'paisagem',
          },
          {
            src: '/images/themes/pedra-bela/paisagem-4.jpg',
            alt: 'Aventureiros comemorando a conquista do topo durante o entardecer no mirante',
            tag: 'Pôr do Sol',
            tagColor: 'sun',
            title: 'Celebração no Cume',
            category: 'paisagem',
          },
          {
            src: '/images/themes/pedra-bela/paisagem-5.jpg',
            alt: 'Foto ampla monumental da Pedra do Santuário destacando-se no relevo',
            tag: 'Monólito',
            tagColor: 'forest',
            title: 'O Gigante Monólito de Pedra Bela',
            category: 'paisagem',
          },
          {
            src: '/images/themes/pedra-bela/paisagem-1.jpg',
            alt: 'Ângulo panorâmico dos vales e montanhas da Serra da Mantiqueira em Pedra Bela SP',
            tag: 'Mirante 360°',
            tagColor: 'terracotta',
            title: 'Mirante Panorâmico da Região',
            category: 'paisagem',
            isExternal: false,
          },
          {
            src: '/images/themes/pedra-bela/paisagem-2.jpg',
            alt: 'Entardecer no cume da Pedra do Santuário em Pedra Bela SP',
            tag: 'Cume Histórico',
            tagColor: 'sun',
            title: 'Vista do Cume ao Entardecer',
            category: 'paisagem',
            isExternal: false,
          },
        ],
        videos: [
          {
            src: '/images/themes/pedra-bela/video-1.mp4',
            tag: 'VÍDEO REAL · GASTRONOMIA',
            tagColor: 'terracotta',
            title: 'Almoço no Restaurante Muvuca Caipira',
            icon: '🍲',
            category: 'videos',
          },
          {
            src: '/images/themes/pedra-bela/video-2.mp4',
            tag: 'VÍDEO REAL · ESCALADA',
            tagColor: 'forest',
            title: 'A Emoção do Batismo na Rocha',
            icon: '🧗',
            category: 'videos',
          },
        ],
      },
      communitySection: {
        title: 'NOSSA',
        titleAccent: 'COMUNIDADE',
        description:
          'Conheça os instrutores e locais que fazem parte da família XperienceClimb. Juntos, construímos experiências seguras e inesquecíveis.',
        stats: {
          instructorsCount: 1,
          locationsCount: 10,
        },
        instructors: [
          {
            name: 'Celso Ossamu',
            photo: '/images/themes/pedra-bela/escalada-1.png',
            rating: '⭐ 4.9/5',
            location: '📍 São Paulo, São Paulo',
            experience: '⛰️ 15 anos',
            clients: '👥 500 clientes',
            bio: 'Instrutor principal da XperienceClimb com mais de 15 anos de experiência em escalada. Especialista em escalada esportiva e tradicional, com foco em segurança e desenvolvimento técnico.',
            specialties: [
              'Escalada Esportiva',
              'Escalada Tradicional',
              'Resgate',
              'Escalada Infantil',
            ],
            certifications: [
              '• Instrutor de Escalada - CBME - Confederação Brasileira de Montanhismo e Escalada',
              '• Wilderness First Aid - NOLS Wilderness Medicine',
            ],
            priceRange: 'R$ 150 - R$ 350',
            whatsapp:
              'https://wa.me/5519997259691?text=Olá%20Celso!%20Vim%20pelo%20site%20da%20XperienceClimb',
            instagram: 'https://instagram.com/celsoossamu',
          },
        ],
        locations: [
          {
            name: 'Pedra do Santuário',
            location: '📍 Pedra Bela, São Paulo',
            difficulty: 'Fácil / Escola',
            description:
              'Monólito monumental de granito com vias de aderência perfeitas para quem está começando na escalada em rocha natural.',
            highlights: '✓ Setor Escola · 1.100m altitude · Mega Tirolesa',
            image: '/images/themes/pedra-bela/hero.jpg',
          },
          {
            name: 'Fazenda Ipanema - Morro Araçoiaba',
            location: '📍 Iperó, São Paulo',
            difficulty: 'Moderado',
            description:
              'Localizado na Floresta Nacional de Ipanema, Unidade de Conservação Federal com vias esportivas em rocha granítica e trilhas históricas.',
            highlights: '✓ Conservação Federal · Vias esportivas · Trilha histórica',
            image: '/images/themes/fazenda-ipanema/hero.jpg',
          },
        ],
      },
      locationSection: {
        badge: 'ACESSO · ROTA · COORDENADAS GPS',
        title: 'COMO CHEGAR',
        titleAccent: 'a Pedra Bela',
        subtitle:
          'Localizada a apenas 119 km da capital paulista (aprox. 1h45 pela Rodovia Fernão Dias). Asfalto até o pé da rocha.',
        points: [
          {
            badge: 'Ponto 01 · Recepção (08:30h)',
            badgeColor: 'terracotta',
            subtitle: 'Centro da Cidade',
            title: 'Padaria São João',
            address: 'Rua Bernardino de Lima Paes, 07 - Centro, Pedra Bela - SP',
            notes: [
              {
                icon: '☕',
                text: 'Ponto oficial para tomar café da manhã juntos e tirar dúvidas com os guias.',
              },
              {
                icon: '🚗',
                text: 'Estacionamento público fácil ao redor da praça central da matriz.',
              },
            ],
            mapsUrl: 'https://maps.app.goo.gl/gpa6CQXj9JNVKGLe9',
            buttonText: 'Abrir Ponto 01 no Google Maps',
            buttonColor: 'forest',
          },
          {
            badge: 'Ponto 02 · Aventura (09:30h)',
            badgeColor: 'forest',
            subtitle: 'Campo Escola',
            title: 'Pedra do Santuário',
            address: 'Alto da Pedra do Santuário, Pedra Bela - SP',
            notes: [
              {
                icon: '📍',
                text: 'Coordenadas GPS: -22.7849482, -46.4549474',
              },
              {
                icon: '🅿️',
                text: 'Estacionamento gratuito aos pés da pedra, ao lado da base das vias de escalada.',
              },
            ],
            mapsUrl: 'https://maps.app.goo.gl/suSVQHwMHzgYfNsN8',
            buttonText: 'Abrir Campo Escola no Google Maps',
            buttonColor: 'terracotta',
          },
        ],
      },
      faqSection: {
        badge: 'FAQ · TIRE SUAS DÚVIDAS',
        title: 'PERGUNTAS',
        titleAccent: 'frequentes',
        subtitle: 'Tudo o que você precisa saber para subir na rocha com tranquilidade absoluta.',
        items: [
          {
            question: 'Preciso ter experiência prévia para participar?',
            answer:
              'Não! Mais de 85% das pessoas que sobem com a gente nunca calçaram uma sapatilha de escalada antes. As vias do Setor Escola da Pedra do Santuário foram escolhidas exatamente por oferecerem agarras generosas e inclinação amigável para o batismo.',
            isOpenByDefault: true,
          },
          {
            question: 'Tenho muito medo de altura. Eu consigo subir?',
            answer:
              'Com certeza. O medo de altura é um reflexo natural do ser humano. Na escalada top-rope, a corda fica ancorada no topo e presa à sua cadeirinha, sendo mantida permanentemente esticada pelo instrutor. Se você soltar as mãos, não cai: fica sentado confortavelmente no arnês. Você sobe até onde se sentir confortável.',
          },
          {
            question: 'O que está incluso no pacote de 1 dia?',
            answer:
              'Está incluso: instrução contínua com guias certificados, todos os equipamentos de segurança homologados UIAA/CE (capacete, baudrier, cordas, mosquetões), Seguro Aventura individual com cobertura médica e o almoço caipira completo no fogão a lenha no restaurante no mirante.',
          },
          {
            question: 'O que devo vestir e levar na mochila?',
            answer:
              'Vista roupas confortáveis e flexíveis (calça de ginástica/legging ou bermuda tactel, camiseta leve) e tênis esportivo com bom solado. Leve na mochila: garrafa de água (1,5L), protetor solar, repelente, óculos escuros, um agasalho leve para o fim do dia e documento original com foto.',
          },
          {
            question: 'E se chover no dia da atividade?',
            answer:
              'Nossa prioridade número um é a sua segurança. Caso haja previsão de chuva forte ou vento que comprometa a aderência no granito, a atividade é remarcada com até 24h de antecedência para uma nova data de sua escolha, sem qualquer taxa adicional.',
          },
        ],
      },
      footerSection: {
        brand: {
          name: 'XPERIENCE',
          accent: 'climb',
          tagline: 'Pedra Bela · SP',
          description:
            'Vivências transformadoras de escalada em rocha natural, ecoturismo e aventura.',
          seal: '🛡️ Homologado UIAA & CE',
          logo: '/assets/logo.svg',
        },
        navLinks: [
          {
            label: '01 · Natureza de Pedra Bela',
            href: '#lugar',
          },
          {
            label: '02 · Batismo de Escalada',
            href: '#batismo',
          },
          {
            label: '03 · Calendário de Saídas',
            href: '#calendario',
          },
          {
            label: '04 · Pacotes & Investimento',
            href: '#pacotes',
          },
          {
            label: '05 · Logística & Checklist',
            href: '#programacao',
          },
          {
            label: '06 · Itinerário do Dia',
            href: '#timeline',
          },
        ],
        experienceLinks: [
          {
            label: '07 · Galeria de Fotos e Vídeos',
            href: '#galeria',
          },
          {
            label: '08 · Protocolos de Segurança',
            href: '#seguranca',
          },
          {
            label: '09 · Guias & Instrutores',
            href: '#comunidade',
          },
          {
            label: '10 · Como Chegar',
            href: '#localizacao',
          },
          {
            label: '11 · Dúvidas Frequentes',
            href: '#faq',
          },
          {
            label: '12 · Guia do Iniciante em SP',
            href: '/guia-escalada-iniciantes-sp',
          },
          {
            label: '13 · Destino: Fazenda Ipanema',
            href: '/destinos/fazenda-ipanema',
          },
        ],
        contact: {
          whatsapp: 'https://wa.me/5511995413539',
          whatsappFormatted: '(11) 99541-3539',
          instagram: 'https://instagram.com/xperiencehubs',
          instagramHandle: '@xperiencehubs',
          email: 'marcosishino@gmail.com',
          ctaText: 'Agendar Minha Ida ↗',
          ctaHref: '#pacotes',
        },
        legal: {
          copyright: '© 2026 Xperience Climb. Feito para inspirar a vida ao ar livre.',
          privacyHref: '/politica-de-privacidade',
          termsHref: '/termos-de-uso',
          backToTopHref: '#hero',
        },
      },
      floatingCta: {
        icon: '🧗',
        tag: 'Reserva Rápida',
        title: 'Agendar Vaga ↗',
        href: '#pacotes',
      },
      location: {
        name: 'Pedra Bela - SP',
        address: 'Pedra do Santuário (Campo Escola)',
        city: 'Pedra Bela',
        state: 'São Paulo',
        distance: '119km de São Paulo',
        coordinates: {
          lat: -22.7849482,
          lng: -46.4549474,
        },
        mapsUrl: 'https://maps.app.goo.gl/suSVQHwMHzgYfNsN8',
        meetingPointName: 'Padaria São João',
        meetingPointAddress: 'Rua Bernardino de Lima Paes, 07 - Centro',
        meetingPointMapsUrl: 'https://maps.app.goo.gl/gpa6CQXj9JNVKGLe9',
        meetingPointNotes:
          'Ponto de encontro às 08:30h para café da manhã, recepção e briefing inicial.',
        directions: [
          {
            step: 1,
            title: 'Saída de São Paulo',
            description: 'Siga pela Rodovia Fernão Dias (BR 381) até Bragança Paulista',
          },
          {
            step: 2,
            title: 'Rodovia Capitão Bardoino',
            description: 'Continue pela Rodovia Capitão Bardoino (BR 146)',
          },
          {
            step: 3,
            title: 'Chegada',
            description: 'Siga pela Rodovia José Bueno de Miranda até Pedra Bela',
          },
        ],
      },
      content: {
        hero: {
          title: 'XPERIENCE CLIMB',
          subtitle: 'Viva a aventura de escalada em Pedra Bela',
          description: 'Tirolesa gigante, escalada, cachoeiras e muito mais!',
        },
        about: {
          title: 'Bem-vindo a Pedra Bela!',
          description:
            'Pedra Bela oferece uma experiência única combinando escalada, tirolesa e contato com a natureza exuberante das montanhas paulistas.',
          highlights: [
            {
              icon: '🚁',
              title: 'Tirolesa Recorde Mundial',
              description:
                'A maior tirolesa da América Latina com 1.950m de extensão e velocidade de até 80km/h.',
            },
            {
              icon: '🏔️',
              title: 'Montanhas Místicas',
              description: 'Pedra do Santuário com vista de 360° no cume.',
            },
          ],
          infoBox: {
            title: 'Sobre Pedra Bela',
            content:
              'Pedra Bela é uma pequena cidade do interior de São Paulo conhecida por sua natureza exuberante e atividades de aventura.',
          },
          image: '/images/themes/pedra-bela/hero.jpg',
        },
      },
      gallery: {
        images: [
          {
            src: '/images/themes/pedra-bela/escalada-1.png',
            alt: 'Instrutor técnico orientando aluno no batismo de escalada em rocha na Pedra do Santuário em Pedra Bela SP',
            title: 'Batismo de Escalada em Rocha',
            category: 'adventure',
            isExternal: false,
          },
          {
            src: '/images/themes/pedra-bela/hero.jpg',
            alt: 'Monólito da Pedra do Santuário',
            title: 'Pedra do Santuário',
            category: 'adventure',
            isExternal: false,
          },
          {
            src: '/images/themes/pedra-bela/tirolesa-1.jpg',
            alt: 'Tirolesa de quase 2km em Pedra Bela',
            title: 'Mega Tirolesa',
            category: 'adventure',
            isExternal: false,
          },
          {
            src: '/images/themes/pedra-bela/restaurante-1.jpg',
            alt: 'Almoço caipira no mirante',
            title: 'Almoço Caipira',
            category: 'adventure',
            isExternal: false,
          },
          {
            src: '/images/themes/pedra-bela/paisagem-1.jpg',
            alt: 'Serra da Mantiqueira',
            title: 'Paisagem da Mantiqueira',
            category: 'adventure',
            isExternal: false,
          },
          {
            src: '/images/themes/pedra-bela/paisagem-2.jpg',
            alt: 'Pôr do sol no mirante',
            title: 'Pôr do Sol no Mirante',
            category: 'adventure',
            isExternal: false,
          },
        ],
        categories: {
          all: 'Todas',
          climb: 'Escalada',
          adventure: 'Aventura',
          nature: 'Natureza',
        },
        videos: [
          {
            src: '/images/themes/pedra-bela/video-1.mp4',
            tag: 'VÍDEO REAL · GASTRONOMIA',
            tagColor: 'terracotta',
            title: 'Almoço no Restaurante Muvuca Caipira',
            icon: '🍲',
            category: 'videos',
          },
          {
            src: '/images/themes/pedra-bela/video-2.mp4',
            tag: 'VÍDEO REAL · ESCALADA',
            tagColor: 'forest',
            title: 'A Emoção do Batismo na Rocha',
            icon: '🧗',
            category: 'videos',
          },
        ],
      },
      activities: [
        {
          id: 'rock-climbing',
          name: 'Escalada',
          description: 'Escalada na Pedra do Santuário',
          icon: '🧗',
          difficulty: 'medium',
        },
      ],
      logistics: {
        schedule: {
          openTime: '08:30h',
          closeTime: '18:00h',
          notes: '',
        },
        meetingPoint:
          'Padaria São João de Pedra Bela. Rua Bernardino de Lima Paes, n.º 07 - Centro, Pedra Bela - SP, 12990-000',
        importantNotes: [
          'Meeting Point às 08:30h na Padaria São João',
          'Atividades sujeitas às condições climáticas',
        ],
        tips: ['Use protetor solar', 'Calçados adequados para trilha', 'Leve água e lanche extra'],
      },
      beginner: {
        title: 'Nunca Escalou?',
        description:
          'Atividade desenhada para quem tem curiosidade, mas zero experiência anterior.',
        highlights: [
          {
            icon: '🧗',
            title: 'Campo Escola',
            description: 'Vias de nível fácil ideais para o primeiro contato.',
          },
        ],
        finalMessage: '',
      },
      timeline: [
        {
          time: '09:00 - 15:30',
          activity: 'Escalada na rocha',
        },
        {
          time: '16:00 - 17:00',
          activity: 'Saboroso almoço',
        },
        {
          time: '18:00',
          activity: 'Curtindo o Pôr do Sol',
        },
      ],
      community: {
        localPartners: ['equipamentos-verticais'],
        localInstructors: ['celso-ossamu', 'marcos-ishino'],
        specificSafetyProcedures: ['pre-climb-check', 'emergency-descent'],
        visitedLocationId: 'pedra-bela',
      },
      seo: {
        title: 'Xperience Climb | Batismo e Escalada em Rocha em Pedra Bela - SP',
        description:
          'Viva o batismo de escalada em rocha natural em Pedra Bela - SP. Instrutores certificados, equipamentos homologados UIAA/CE, seguro aventura e almoço incluso.',
        keywords: [
          'escalada em pedra bela',
          'batismo de escalada sp',
          'escalada em rocha sp',
          'tirolesa pedra bela',
          'pedra do santuário',
          'turismo de aventura sp',
          'ecoturismo pedra bela',
          'campo escola de escalada',
        ],
        ogImage: '/images/themes/pedra-bela/og-image.jpg',
      },
      faqRefs: [
        {
          _type: 'reference',
          _ref: 'faq-pedra-bela-01',
        },
        {
          _type: 'reference',
          _ref: 'faq-pedra-bela-02',
        },
        {
          _type: 'reference',
          _ref: 'faq-pedra-bela-03',
        },
        {
          _type: 'reference',
          _ref: 'faq-pedra-bela-04',
        },
        {
          _type: 'reference',
          _ref: 'faq-pedra-bela-05',
        },
      ],
      calendarEventRefs: [
        {
          _type: 'reference',
          _ref: 'event-pedra-bela-2026-11-28',
        },
        {
          _type: 'reference',
          _ref: 'event-pedra-bela-2026-12-19',
        },
        {
          _type: 'reference',
          _ref: 'event-pedra-bela-2027-01-23',
        },
      ],
    },
    {
      _id: 'destination-fazenda-ipanema',
      _type: 'destination',
      slug: {
        _type: 'slug',
        current: 'fazenda-ipanema',
      },
      name: 'Fazenda Ipanema',
      isPublished: true,
      visual: {
        primaryColor: '#2d5a3d',
        primaryColorHover: '#245032',
        primaryColorActive: '#1e4429',
        accentColor: '#7cb342',
        backgroundColor: '#f8fdf9',
        surfaceColor: '#ffffff',
        textColor: '#1b3b1f',
        textSecondaryColor: '#4a6b4d',
        borderColor: '#c8e6c9',
        gradientFrom: '#2d5a3d',
        gradientTo: '#4caf50',
        heroOverlay: 'rgba(45, 90, 61, 0.7)',
        cardBackground: '#ffffff',
      },
      brand: {
        name: 'XPERIENCE',
        accent: 'climb',
        tagline: 'Fazenda Ipanema · SP',
        icon: '/assets/logo.svg',
        navLinks: [
          {
            label: 'O Lugar',
            href: '#lugar',
          },
          {
            label: 'Batismo',
            href: '#batismo',
          },
          {
            label: 'Próximas Saídas',
            href: '#calendario',
          },
          {
            label: 'Pacotes',
            href: '#pacotes',
          },
          {
            label: 'Galeria',
            href: '#galeria',
          },
          {
            label: 'FAQ',
            href: '#faq',
          },
        ],
        cta: {
          label: 'Agendar Ida ↗',
          href: '#pacotes',
        },
      },
      heroSection: {
        badge: 'VIVÊNCIA · 02 | ESCALADA NA FLONA IPANEMA',
        title: {
          line1: 'VIVÊNCIA DE',
          line2: 'ESCALADA NA',
          line3Highlight: 'FAZENDA IPANEMA',
          line4Prefix: 'no coração da',
          line4Italic: 'Mata Atlântica.',
        },
        description:
          'Viva a experiência autêntica de escalar as rochas milenares de quartzito do Morro Araçoiaba, na Floresta Nacional de Ipanema (Iperó · SP). Guias credenciados, equipamentos UIAA/CE, seguro aventura e imersão histórica e ecológica.',
        primaryCta: {
          label: 'AGENDAR AVENTURA ›',
          href: '#pacotes',
        },
        secondaryCta: {
          label: 'Como Funciona',
          href: '#batismo',
        },
        photo: {
          src: '/images/themes/fazenda-ipanema/hero.jpg',
          alt: 'Vivência de Escalada na Rocha na Fazenda Ipanema (FLONA) - Iperó SP',
          topMetaBadge: "GPS: 23°25'S 47°35'W · ALT 950M",
          bottomMetaBadge: 'MORRO ARAÇOIABA · 120 KM DE SP',
          sideBadges: ['FLONA ICMBio', 'Quartzito Milenar'],
          authorQuote: {
            author: 'Vivência na FLONA',
            quote: '"Escalar cercado pela Mata Atlântica preservada!"',
            icon: '🌳',
          },
          botanicalLeavesSvg: '/assets/icons/botanical-leaves.svg',
        },
      },
      destinationSection: {
        badge: 'CAP · 01 · O LUGAR',
        title: 'ESCALADA NA',
        titleAccent: 'Fazenda Ipanema',
        subtitle:
          'Formações rochosas de 600 milhões de anos no Morro Araçoiaba, protegidas pela Floresta Nacional de Ipanema (ICMBio).',
        cards: [
          {
            id: 'morro-aracoiaba',
            badgeNumber: '01',
            badgeColor: 'forest',
            title: 'Morro Araçoiaba',
            description:
              'Paredões de quartzito e arenito milenar com setores sombreados, agarras anatômicas e vias escola perfeitas para iniciantes e esportistas.',
            tag: '📍 Setor de Escalada na FLONA',
            image: '/images/themes/fazenda-ipanema/escalada-1.jpg',
            alt: 'Escalador nas rochas do Morro Araçoiaba na Fazenda Ipanema',
          },
          {
            id: 'floresta-nacional-ipanema',
            badgeNumber: '02',
            badgeColor: 'terracotta',
            title: 'Unidade de Conservação Federal',
            description:
              'Aproximação por trilha ecológica sombreada no coração da Mata Atlântica preservada pelo ICMBio, com biodiversidade e mirantes naturais.',
            tag: '🌳 Floresta Nacional de Ipanema',
            image: '/images/themes/fazenda-ipanema/paisagem-1.jpg',
            alt: 'Mata Atlântica preservada na Floresta Nacional de Ipanema',
          },
          {
            id: 'patrimonio-historico-ipanema',
            badgeNumber: '03',
            badgeColor: 'sun',
            title: 'História & Geologia Milenar',
            description:
              'Além da escalada, conheça a histórica Real Fábrica de Ferro São João de Ipanema do século XIX e as trilhas históricas da Fazenda.',
            tag: '🏛️ Patrimônio Histórico & Natural',
            image: '/images/themes/fazenda-ipanema/paisagem-2.jpg',
            alt: 'Paisagem e patrimônio histórico da Fazenda Ipanema',
          },
        ],
      },
      beginnerSection: {
        badge: 'CAP · 02 · BATISMO NA FLONA',
        title: 'PRIMEIRA VEZ NA FLONA?',
        titleAccent: 'a Fazenda Ipanema é perfeita para começar.',
        description:
          'A Floresta Nacional de Ipanema oferece o ambiente mais acolhedor do interior paulista para sua estreia na rocha: base plana na sombra das árvores, acesso controlado e vias escola seguras.',
        polaroid: {
          badge: 'SETOR · ESCOLA FLONA',
          illustrationSvg: '/assets/icons/badge-iniciantes.svg',
          alt: 'Iniciantes na Fazenda Ipanema',
          title: 'Ambiente Controlado & Seguro',
          description:
            'Você escala no seu ritmo com sistema top-rope e acompanhamento individualizado dos nossos instrutores credenciados.',
          footerNote: '⭐ Grupos reduzidos com autorização ICMBio',
        },
        benefitCards: [
          {
            tag: 'SOMBRA & CONFORTO',
            tagColor: 'forest',
            title: 'Base Sombreada na Mata',
            description:
              'Setores protegidos pela copa da Mata Atlântica, proporcionando conforto térmico durante toda a prática.',
          },
          {
            tag: 'SEGURANÇA UIAA/CE',
            tagColor: 'terracotta',
            title: 'Vias Escola Bem Protegidas',
            description:
              'Rotas de 15 a 25 metros com proteções fixas e equipamentos homologados internacionais UIAA/CE.',
          },
        ],
      },
      calendarSection: {
        badge: 'AGENDA · EXPEDIÇÕES · FLONA IPANEMA',
        title: 'PRÓXIMAS SAÍDAS',
        titleAccent: 'Fazenda Ipanema',
        subtitle:
          'Turmas reduzidas de até 8 participantes por saída, respeitando as normas de conservação ambiental do ICMBio.',
        items: [
          {
            day: '05',
            monthYear: 'DEZ / 2026',
            status: 'Vagas Abertas',
            statusColor: 'forest',
            durationType: '1 Dia · Sábado',
            title: 'Fazenda Ipanema · Morro Araçoiaba',
            location: 'Fazenda Ipanema · Iperó - SP',
            distance: '📍 120 km de São Paulo',
            features: [
              'Setor Escola em rocha de quartzito',
              'Equipamentos UIAA/CE inclusos',
              'Trilha Ecológica na Mata Atlântica',
            ],
            spots: '6 vagas disponíveis',
            spotsColor: 'forest',
            ctaText: 'Selecionar Esta Data',
            ctaHref: '#pacotes',
          },
          {
            day: '16',
            monthYear: 'JAN / 2027',
            status: 'Confirmado',
            statusColor: 'terracotta',
            ribbon: 'Verão na Mata',
            durationType: '1 Dia · Sábado',
            title: 'Fazenda Ipanema · Especial FLONA',
            location: 'Fazenda Ipanema · Iperó - SP',
            distance: '📍 120 km de São Paulo',
            features: [
              'Setores sombreados na floresta',
              'Batismo e vias esportivas',
              'Visita opcional à Real Fábrica de Ferro',
            ],
            spots: '4 vagas restantes!',
            spotsColor: 'terracotta',
            ctaText: 'Selecionar Esta Data',
            ctaHref: '#pacotes',
          },
          {
            day: '13',
            monthYear: 'FEV / 2027',
            status: 'Pré-Reserva',
            statusColor: 'sun',
            durationType: 'Temporada 2027',
            title: 'Fazenda Ipanema · Imersão Rocha & História',
            location: 'Fazenda Ipanema · Iperó - SP',
            distance: '📍 120 km de São Paulo',
            features: [
              'Escalada técnica e batismo guiado',
              'Educação ambiental e geologia',
              'Seguro Aventura individual incluso',
            ],
            spots: '8 vagas abertas',
            spotsColor: 'sun',
            ctaText: 'Lista de Espera WhatsApp',
            ctaHref:
              'https://wa.me/5511995413539?text=Olá!%20Gostaria%20de%20entrar%20na%20lista%20de%20espera%20para%20a%20saída%20na%20Fazenda%20Ipanema',
            isExternal: true,
          },
        ],
      },
      packagesSection: {
        badge: 'CAP · 03 · PACOTES & VIAS — FAZENDA IPANEMA',
        title: 'ESCOLHA SUA',
        titleAccent: 'via na Flona',
        nextConfirmedDate: {
          prefix: 'Próxima Saída Fazenda Ipanema:',
          date: '05 de Dezembro de 2026',
          otherDateCta: {
            label: 'Solicitar Outra Data',
            href: 'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20outra%20data%20para%20a%20viv%C3%AAncia%20na%20Fazenda%20Ipanema.',
          },
        },
        items: [
          {
            id: 'agarrao',
            badge: 'VIA · BATISMO FLONA',
            badgeColor: 'forest',
            statusBadge: 'MAIS PROCURADO',
            headerColor: 'forest',
            prefix: 'PACOTE',
            name: 'AGARRÃO',
            duration: '1 dia',
            level: 'Campo Escola FLONA',
            levelColor: 'text-forest-700',
            description:
              'Vivência completa de escalada em rocha no Morro Araçoiaba (Fazenda Ipanema).',
            originalPrice: 330,
            originalPriceFormatted: 'R$ 330,00',
            price: 277,
            priceFormatted: 'R$ 277,00',
            priceUnit: '/ pessoa',
            installment: 'Parcelamento em até 3x sem juros',
            features: [
              'Escalada em rocha natural no Morro Araçoiaba',
              'Equipamento de segurança homologado UIAA/CE',
              'Instrutor certificado CBME',
              'Seguro Aventura individual',
              'Trilha ecológica guiada na Mata Atlântica',
              'Lanche de trilha e hidratação de apoio',
            ],
            bonusTitle: 'BÔNUS EXCLUSIVOS:',
            bonus: ['Coach de vida & Educação Ambiental na FLONA'],
            disabled: false,
            ctaText: 'Adicionar ao Carrinho',
            ctaHref: '#checkout',
            buttonStyle: 'terracotta',
          },
          {
            id: 'crux',
            badge: 'CRUX · INTERMEDIÁRIO',
            badgeColor: 'terracotta',
            statusBadge: 'INDISPONÍVEL',
            headerColor: 'terracotta',
            prefix: 'PACOTE',
            name: 'CRUX',
            duration: '1 dia',
            level: 'Intermediário',
            levelColor: 'text-terracotta-500',
            description:
              'Escalada técnica nas vias clássicas da Fazenda Ipanema com descanso em pousada parceira.',
            originalPrice: 510,
            originalPriceFormatted: 'R$ 510,00',
            price: 447,
            priceFormatted: 'R$ 447,00',
            priceUnit: '/ pessoa',
            installment: 'Opção com pernoite em pousada na região de Iperó',
            features: [
              'Escalada em rocha natural (vias de IV a VI grau)',
              'Equipamento de segurança homologado UIAA/CE',
              'Instrutor experiente',
              'Seguro Aventura',
              'Hospedagem em pousada parceira',
              'Trilha histórica da Real Fábrica de Ferro',
            ],
            bonusTitle: 'BÔNUS EXCLUSIVOS:',
            bonus: ['Coach de vida'],
            statusText: 'Indisponível',
            statusSubtext: 'Temporariamente sem vagas',
            disabled: true,
            ctaText: 'Entrar na Lista de Espera',
            ctaHref:
              'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20entrar%20na%20lista%20de%20espera%20para%20o%20Pacote%20CRUX%20na%20Fazenda%20Ipanema.',
            buttonStyle: 'disabled',
          },
          {
            id: 'alma-vertical',
            badge: 'CUME · AVANÇADO',
            badgeColor: 'forest-dark',
            statusBadge: 'INDISPONÍVEL',
            headerColor: 'forest-dark',
            prefix: 'PACOTE',
            name: 'ALMA VERTICAL',
            duration: '2 dias',
            level: 'Avançado / 2 Dias',
            levelColor: 'text-forest-700',
            description:
              'Fim de semana completo de imersão vertical e ecoturismo na Floresta Nacional de Ipanema.',
            originalPrice: 750,
            originalPriceFormatted: 'R$ 750,00',
            price: 667,
            priceFormatted: 'R$ 667,00',
            priceUnit: '/ pessoa',
            installment: 'Fim de semana completo de imersão na FLONA',
            features: [
              '2 dias de escalada no Morro Araçoiaba',
              'Equipamento completo UIAA/CE',
              'Instrutor certificado',
              'Seguro Aventura',
              'Hospedagem + Café da manhã reforçado',
              'Roteiro histórico completo na Fazenda Ipanema',
            ],
            bonusTitle: 'BÔNUS EXCLUSIVOS:',
            bonus: ['Coach de vida'],
            statusText: 'Indisponível',
            statusSubtext: 'Temporariamente sem vagas',
            disabled: true,
            ctaText: 'Entrar na Lista de Espera',
            ctaHref:
              'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20entrar%20na%20lista%20de%20espera%20para%20o%20Pacote%20ALMA%20VERTICAL%20na%20Fazenda%20Ipanema.',
            buttonStyle: 'disabled',
          },
        ],
        corporateCard: {
          badge: '🏢 EXPEDIÇÕES CORPORATIVAS & TEAM BUILDING NA FLONA',
          title: 'XPERIENCE CORPORATIVO',
          description:
            'Leve sua equipe para a Floresta Nacional de Ipanema: dinâmicas de liderança, confiança mútua, sustentabilidade e superação em meio à Mata Atlântica preservada.',
          duration: '1 ou 2 Dias · Formato Sob Medida',
          features: [
            'Dinâmicas práticas de Team Building, liderança e ESG na natureza',
            'Transporte executivo ida e volta (a partir de São Paulo capital)',
            'Alimentação completa e estrutura de apoio no parque',
            'Acessível para todos os perfis (sem necessidade de experiência prévia)',
            'Guias certificados, autorização ICMBio, equipamentos UIAA/CE e Seguro Aventura',
            'Formato flexível: Day-use (1 dia) ou Imersão (2 dias)',
          ],
          bonusTitle: 'BÔNUS EXCLUSIVOS:',
          bonus: [
            'Facilitador de Team Building & Coach Executivo + Registro fotográfico da equipe',
          ],
          rightTag: 'Grupos & Empresas',
          rightHighlight: 'SOB CONSULTA',
          ctaText: 'Solicitar Orçamento WhatsApp',
          ctaHref:
            'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20Pacote%20Xperience%20Corporativo%20na%20Fazenda%20Ipanema.',
        },
        annualCard: {
          badge: '👑 PROGRAMA ANUAL DE AVENTURA',
          title: 'XPERIENCE ANUAL',
          description:
            'A jornada definitiva: uma saída a cada 2 meses incluindo Fazenda Ipanema, Pedra Bela e picos clássicos com transporte executivo de SP e suporte VIP.',
          duration: '12 Meses · 6 Saídas Exclusivas',
          features: [
            '6 Saídas exclusivas por ano (incluindo Fazenda Ipanema e Pedra Bela)',
            'Transporte ida e volta incluso (a partir de São Paulo capital)',
            'Almoço completo em cada destino',
            'Roteiros variados e inéditos',
            'Todo equipamento e instrução inclusos',
            'Comunidade exclusiva de aventureiros',
          ],
          bonusTitle: 'BÔNUS EXCLUSIVOS:',
          bonus: ['Kit Xperience exclusivo (Mochila técnica, camiseta e cantil)'],
          rightTag: 'Passaporte Exclusivo',
          rightHighlight: '12 VAGAS / ANO',
          ctaText: 'Entrar na Lista VIP WhatsApp',
          ctaHref:
            'https://wa.me/5511995413539?text=Ol%C3%A1!%20Gostaria%20de%20entrar%20na%20lista%20VIP%20do%20Programa%20Xperience%20Anual.',
        },
      },
      scheduleSection: {
        badge: 'CAP · 04 · LOGÍSTICA & OPERAÇÃO FLONA',
        title: 'PROGRAMAÇÃO &',
        titleAccent: 'o que levar',
        hoursCard: {
          icon: '⏰',
          tag: 'JANELA OPERACIONAL DO PARQUE (ICMBio)',
          time: '08:00h às 17:00h',
          description:
            'Encontro às 08:00h no Centro de Visitantes da Floresta Nacional de Ipanema para credenciamento e briefing. Encerramento às 17:00h conforme horário oficial da Unidade de Conservação.',
        },
        checklistCard: {
          icon: '🎒',
          title: 'O que levar na mochila para a FLONA',
          items: [
            'Roupas leves e confortáveis para trilha e escalada (calça comprida leve ou legging recomendada na mata)',
            'Tênis fechado de trilha ou esportivo com solado aderente (obrigatório para aproximação)',
            'Garrafa de água (mínimo 2L por pessoa) e lanches leves extras',
            'Protetor solar, repelente de insetos (indispensável na floresta) e boné/óculos escuros',
            'Documento oficial com foto para acesso à Unidade de Conservação Federal',
          ],
        },
        corporateCard: {
          badge: '🏢 EXPEDIÇÕES CORPORATIVAS',
          title: 'Team Building na Fazenda Ipanema',
          description:
            'Conecte sua equipe com valores de sustentabilidade, cooperação e superação em uma Unidade de Conservação Federal.',
          ctaText: 'Solicitar Proposta Corporativa',
          ctaHref:
            'https://wa.me/5511995413539?text=Olá!%20Gostaria%20de%20uma%20proposta%20de%20Team%20Building%20corporativo%20na%20Fazenda%20Ipanema',
        },
        guideSupportCard: {
          badge: '💬 CANAL DIRETO',
          title: 'Dúvidas sobre a Fazenda Ipanema?',
          description:
            'Fale diretamente com nossos guias sobre a trilha de aproximação, regras da FLONA ou equipamentos antes de reservar.',
          ctaText: 'Falar com Guia Certificado',
          ctaHref:
            'https://wa.me/5511995413539?text=Olá!%20Gostaria%20de%20tirar%20uma%20dúvida%20sobre%20a%20escalada%20na%20Fazenda%20Ipanema',
        },
      },
      safetySection: {
        badge: 'CAP · 05 · SEGURANÇA & CONSERVAÇÃO',
        title: 'SUA INTEGRIDADE É',
        titleAccent: 'inegociável',
        equipmentIcons: [
          {
            src: '/assets/icons/icon-camping-chair.svg',
            alt: 'Cadeira de Escalada',
          },
          {
            src: '/assets/icons/icon-corda.svg',
            alt: 'Corda Dinâmica UIAA',
          },
          {
            src: '/assets/icons/icon-mosquetao.svg',
            alt: 'Mosquetão UIAA',
          },
          {
            src: '/assets/icons/selo-uiaa.svg',
            alt: 'Selo UIAA CE',
          },
          {
            src: '/assets/icons/icon-capacete.svg',
            alt: 'Capacete UIAA',
          },
        ],
        protocols: [
          {
            icon: '🛡️',
            title: 'Protocolo ICMBio & Redundância Total',
            description:
              'Operação autorizada seguindo todas as diretrizes da Floresta Nacional de Ipanema, com ancoragens duplas redundantes e instrutores certificados CBME / Wilderness First Aid.',
          },
          {
            icon: '📋',
            title: 'Equipamentos Homologados & Seguro Aventura',
            description:
              'Seguro Aventura individual incluso para todos os participantes e equipamentos rigorosamente inspecionados sob certificação internacional UIAA e CE.',
          },
        ],
      },
      timelineSection: {
        badge: 'ITINERÁRIO DE CAMPO · FLONA IPANEMA',
        title: 'COMO SERÁ O SEU DIA',
        titleAccent: 'na Fazenda Ipanema',
        subtitle:
          'Um roteiro planejado para unir escalada segura no Morro Araçoiaba, contato com a Mata Atlântica e história.',
        events: [
          {
            time: '08:00 - 08:45',
            activity: 'Encontro no Centro de Visitantes & Trilha de Aproximação',
            icon: '🌳',
            color: 'forest',
          },
          {
            time: '09:00 - 14:00',
            activity: 'Escalada e Instrução no Morro Araçoiaba',
            icon: '🧗',
            color: 'terracotta',
          },
          {
            time: '14:30 - 16:30',
            activity: 'Trilha Histórica da Fazenda Ipanema (Opcional)',
            icon: '🏛️',
            color: 'sun',
          },
        ],
      },
      gallerySection: {
        badge: 'REGISTROS · FLONA IPANEMA · MORRO ARAÇOIABA',
        title: 'GALERIA DE',
        titleAccent: 'momentos na Flona',
        subtitle:
          'Registros das formações de quartzito do Morro Araçoiaba, setores de escalada e natureza preservada da Fazenda Ipanema.',
        categories: [
          {
            id: 'all',
            label: 'Todas',
          },
          {
            id: 'escalada',
            label: 'Escalada',
          },
          {
            id: 'paisagem',
            label: 'FLONA & Paisagem',
          },
        ],
        images: [
          {
            src: '/images/themes/fazenda-ipanema/escalada-1.jpg',
            alt: 'Escalador nas rochas de quartzito do Morro Araçoiaba na Fazenda Ipanema',
            tag: 'Morro Araçoiaba',
            tagColor: 'forest',
            title: 'Escalada em Quartzito Milenar',
            category: 'escalada',
          },
          {
            src: '/images/themes/fazenda-ipanema/escalada-2.jpg',
            alt: 'Escalador em ação na face principal da Fazenda Ipanema com vista panorâmica',
            tag: 'Via Esportiva',
            tagColor: 'terracotta',
            title: 'Superação nas Vias da FLONA',
            category: 'escalada',
          },
          {
            src: '/images/themes/fazenda-ipanema/paisagem-1.jpg',
            alt: 'Floresta Nacional de Ipanema preservada em Iperó SP',
            tag: 'Mata Atlântica',
            tagColor: 'forest',
            title: 'Unidade de Conservação Federal',
            category: 'paisagem',
          },
          {
            src: '/images/themes/fazenda-ipanema/paisagem-2.jpg',
            alt: 'Trilhas e formações geológicas da Floresta Nacional de Ipanema',
            tag: 'Natureza & História',
            tagColor: 'sun',
            title: 'Biodiversidade e Sítio Histórico',
            category: 'paisagem',
          },
          {
            src: '/images/themes/fazenda-ipanema/mapa-1.jpg',
            alt: 'Mapa e setores de escalada do Morro Araçoiaba na Fazenda Ipanema',
            tag: 'Croqui & Setores',
            tagColor: 'terracotta',
            title: 'Setores de Escalada do Morro Araçoiaba',
            category: 'escalada',
          },
          {
            src: '/images/themes/fazenda-ipanema/og-image.jpg',
            alt: 'Paredão rochoso na Floresta Nacional de Ipanema',
            tag: 'FLONA Ipanema',
            tagColor: 'forest',
            title: 'Paredões da Fazenda Ipanema',
            category: 'paisagem',
          },
        ],
        videos: [],
      },
      communitySection: {
        title: 'NOSSA',
        titleAccent: 'COMUNIDADE',
        description:
          'Conheça os instrutores e locais que fazem parte da família XperienceClimb. Juntos, construímos experiências seguras e inesquecíveis.',
        stats: {
          instructorsCount: 1,
          locationsCount: 10,
        },
        instructors: [
          {
            name: 'Celso Ossamu',
            photo: '/images/themes/pedra-bela/escalada-1.png',
            rating: '⭐ 4.9/5',
            location: '📍 São Paulo, São Paulo',
            experience: '⛰️ 15 anos',
            clients: '👥 500 clientes',
            bio: 'Instrutor principal da XperienceClimb com mais de 15 anos de experiência em escalada. Especialista em escalada esportiva e tradicional, com foco em segurança e desenvolvimento técnico.',
            specialties: [
              'Escalada Esportiva',
              'Escalada Tradicional',
              'Resgate',
              'Escalada Infantil',
            ],
            certifications: [
              '• Instrutor de Escalada - CBME - Confederação Brasileira de Montanhismo e Escalada',
              '• Wilderness First Aid - NOLS Wilderness Medicine',
            ],
            priceRange: 'R$ 150 - R$ 350',
            whatsapp:
              'https://wa.me/5519997259691?text=Olá%20Celso!%20Vim%20pelo%20site%20da%20XperienceClimb%20(Fazenda%20Ipanema)',
            instagram: 'https://instagram.com/celsoossamu',
          },
        ],
        locations: [
          {
            name: 'Fazenda Ipanema - Morro Araçoiaba',
            location: '📍 Iperó, São Paulo',
            difficulty: 'Fácil a Moderado',
            description:
              'Localizado na Floresta Nacional de Ipanema, Unidade de Conservação Federal com vias esportivas em quartzito milenar e trilhas históricas.',
            highlights:
              '✓ Conservação Federal ICMBio · Vias escola e esportivas · Trilha histórica',
            image: '/images/themes/fazenda-ipanema/hero.jpg',
          },
          {
            name: 'Pedra do Santuário',
            location: '📍 Pedra Bela, São Paulo',
            difficulty: 'Fácil / Escola',
            description:
              'Monólito monumental de granito com vias de aderência perfeitas para quem está começando na escalada em rocha natural.',
            highlights: '✓ Setor Escola · 1.100m altitude · Mega Tirolesa',
            image: '/images/themes/pedra-bela/hero.jpg',
          },
        ],
      },
      locationSection: {
        badge: 'ACESSO · ROTA · COORDENADAS GPS',
        title: 'COMO CHEGAR',
        titleAccent: 'à Fazenda Ipanema',
        subtitle:
          'Localizada em Iperó - SP, a 120 km da capital paulista (acesso rápido pela Rodovia Castelo Branco ou Raposo Tavares).',
        points: [
          {
            badge: 'Ponto 01 · Recepção (08:00h)',
            badgeColor: 'forest',
            subtitle: 'Portaria & Credenciamento ICMBio',
            title: 'Centro de Visitantes da FLONA',
            address:
              'Floresta Nacional de Ipanema - Estrada Vicinal Iperó/Capela do Alto, Iperó - SP',
            notes: [
              {
                icon: '🌳',
                text: 'Ponto oficial de encontro às 08:00h para recepção do grupo, briefing de segurança e orientações ambientais.',
              },
              {
                icon: '🅿️',
                text: 'Estacionamento gratuito e seguro dentro da Floresta Nacional de Ipanema, com banheiros e bebedouros.',
              },
            ],
            mapsUrl:
              'https://www.google.com/maps/place/Centro+de+Visitantes/@-23.4255562,-47.5980568,775m/data=!3m1!1e3!4m9!1m2!2m1!1sFloresta+Nacional+de+Ipanema,+Iper%C3%B3,+SP!3m5!1s0x94c5f172812051e1:0xc9ab288d76797fad!8m2!3d-23.4254791!4d-47.5979779!16s%2Fg%2F11gj_vn973!5m1!1e1',
            buttonText: 'Abrir Centro de Visitantes no Maps',
            buttonColor: 'forest',
          },
          {
            badge: 'Ponto 02 · Aventura (08:45h)',
            badgeColor: 'terracotta',
            subtitle: 'Setor de Escalada',
            title: 'Morro Araçoiaba',
            address: 'Trilha de Acesso ao Setor de Escalada - FLONA Ipanema, Iperó - SP',
            notes: [
              {
                icon: '📍',
                text: 'Coordenadas GPS: -23.4255562, -47.5980568 · Caminhada leve de ~20 min pela Mata Atlântica.',
              },
              {
                icon: '🧗',
                text: 'Base sombreada aos pés dos paredões de quartzito, equipada pela equipe Xperience Climb.',
              },
            ],
            mapsUrl:
              'https://www.google.com/maps/dir/?api=1&destination=-23.4255562,-47.5980568&travelmode=driving',
            buttonText: 'Traçar Rota no Google Maps',
            buttonColor: 'terracotta',
          },
        ],
      },
      faqSection: {
        badge: 'FAQ · DÚVIDAS SOBRE A FAZENDA IPANEMA',
        title: 'PERGUNTAS',
        titleAccent: 'frequentes',
        subtitle:
          'Tudo o que você precisa saber para viver sua experiência de escalada na Floresta Nacional de Ipanema.',
        items: [
          {
            question: 'Preciso ter experiência prévia para escalar na Fazenda Ipanema?',
            answer:
              'Não! O setor escola do Morro Araçoiaba possui vias de III e IV grau com agarras generosas no quartzito, ideais para quem nunca escalou na vida. Nossos instrutores ensinam todos os movimentos e cuidam de 100% da segurança com corda de cima (top-rope).',
            isOpenByDefault: true,
          },
          {
            question: 'Como é a trilha de acesso até a rocha na FLONA?',
            answer:
              'A caminhada a partir do estacionamento do Centro de Visitantes dura cerca de 20 minutos (aprox. 800 metros) por trilha bem demarcada e sombreada dentro da Mata Atlântica, acessível para qualquer pessoa com condição física básica.',
          },
          {
            question: 'Tenho medo de altura. A Fazenda Ipanema é indicada para mim?',
            answer:
              'Sim! A base das vias é plana, ampla e protegida pelas árvores da floresta, trazendo uma sensação de acolhimento única. Na modalidade top-rope a corda permanece sempre esticada pelo instrutor: você escolhe até onde quer subir e pode descer quando desejar.',
          },
          {
            question: 'O que está incluso na saída da Fazenda Ipanema?',
            answer:
              'Inclui instrução completa com guias certificados CBME, todos os equipamentos individuais e coletivos homologados UIAA/CE (capacete, cadeirinha, cordas, mosquetões), Seguro Aventura individual, acompanhamento na trilha ecológica e lanche de trilha.',
          },
          {
            question: 'Quais são as regras da Unidade de Conservação (ICMBio)?',
            answer:
              'Por ser uma Floresta Nacional protegida pelo ICMBio, o parque funciona das 8h às 17h, é obrigatório o uso de calçado fechado, não é permitido levar animais domésticos e todo resíduo produzido é trazido de volta com o grupo.',
          },
        ],
      },
      footerSection: {
        brand: {
          name: 'XPERIENCE',
          accent: 'climb',
          tagline: 'Fazenda Ipanema · SP',
          description:
            'Vivências transformadoras de escalada sustentável na Floresta Nacional de Ipanema e interior de SP.',
          seal: '🛡️ Homologado UIAA & CE · ICMBio',
          logo: '/assets/logo.svg',
        },
        navLinks: [
          {
            label: '01 · Floresta Nacional de Ipanema',
            href: '#lugar',
          },
          {
            label: '02 · Batismo na FLONA',
            href: '#batismo',
          },
          {
            label: '03 · Calendário Fazenda Ipanema',
            href: '#calendario',
          },
          {
            label: '04 · Pacotes & Investimento',
            href: '#pacotes',
          },
          {
            label: '05 · Logística & Checklist FLONA',
            href: '#programacao',
          },
          {
            label: '06 · Itinerário do Dia',
            href: '#timeline',
          },
        ],
        experienceLinks: [
          {
            label: '07 · Galeria Morro Araçoiaba',
            href: '#galeria',
          },
          {
            label: '08 · Protocolos de Segurança',
            href: '#seguranca',
          },
          {
            label: '09 · Guias & Instrutores',
            href: '#comunidade',
          },
          {
            label: '10 · Como Chegar a Iperó',
            href: '#localizacao',
          },
          {
            label: '11 · Dúvidas Frequentes',
            href: '#faq',
          },
          {
            label: '12 · Guia do Iniciante em SP',
            href: '/guia-escalada-iniciantes-sp',
          },
          {
            label: '13 · Destino: Pedra Bela',
            href: '/destinos/pedra-bela',
          },
        ],
        contact: {
          whatsapp: 'https://wa.me/5511995413539',
          whatsappFormatted: '(11) 99541-3539',
          instagram: 'https://instagram.com/xperiencehubs',
          instagramHandle: '@xperiencehubs',
          email: 'marcosishino@gmail.com',
          ctaText: 'Agendar Fazenda Ipanema ↗',
          ctaHref: '#pacotes',
        },
        legal: {
          copyright: '© 2026 Xperience Climb. Feito para inspirar a vida ao ar livre.',
          privacyHref: '/politica-de-privacidade',
          termsHref: '/termos-de-uso',
          backToTopHref: '#hero',
        },
      },
      floatingCta: {
        icon: '🧗',
        tag: 'Fazenda Ipanema',
        title: 'Agendar Vaga ↗',
        href: '#pacotes',
      },
      location: {
        name: 'Morro Araçoiaba',
        address: 'Floresta Nacional de Ipanema',
        city: 'Iperó',
        state: 'São Paulo',
        distance: '120km de São Paulo',
        coordinates: {
          lat: -23.4255562,
          lng: -47.5980568,
        },
        mapsUrl:
          'https://www.google.com/maps/place/Centro+de+Visitantes/@-23.4255562,-47.5980568,775m/data=!3m1!1e3!4m9!1m2!2m1!1sFloresta+Nacional+de+Ipanema,+Iper%C3%B3,+SP!3m5!1s0x94c5f172812051e1:0xc9ab288d76797fad!8m2!3d-23.4254791!4d-47.5979779!16s%2Fg%2F11gj_vn973!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDcyOS4wIKXMDSoASAFQAw%3D%3D',
        directions: [
          {
            step: 1,
            title: 'Saída de São Paulo',
            description: 'Siga pela Rodovia Raposo Tavares (SP-270) sentido interior',
          },
          {
            step: 2,
            title: 'Saída Iperó',
            description: 'Pegue a saída 109 - Iperó/Boituva (aproximadamente 90km)',
          },
          {
            step: 3,
            title: 'Entrada da Floresta',
            description: 'Siga as placas para "Floresta Nacional de Ipanema" (8km)',
          },
          {
            step: 4,
            title: 'Chegada',
            description: 'Estacionamento gratuito, próximo ao acesso ao setor de escalada',
          },
        ],
      },
      content: {
        hero: {
          title: 'XPERIENCE CLIMB FLONA',
          subtitle: 'Escalada Sustentável na Mata Atlântica',
          description: 'Conservação, educação e aventura em harmonia',
        },
        about: {
          title: 'Escalada no Coração da Mata Atlântica',
          description:
            'O Morro Araçoiaba, localizado na Floresta Nacional de Ipanema (FLONA), oferece uma das experiências de escalada mais autênticas e seguras do interior de São Paulo.',
          highlights: [
            {
              icon: '🌳',
              title: 'Unidade de Conservação Federal',
              description:
                'Escalada responsável em área protegida pelo ICMBio, contribuindo para a conservação da Mata Atlântica e educação ambiental.',
            },
            {
              icon: '🔬',
              title: 'Geologia Milenar',
              description:
                'Formações rochosas de quartzito com mais de 600 milhões de anos, um verdadeiro laboratório natural de geologia.',
            },
            {
              icon: '🦋',
              title: 'Biodiversidade Preservada',
              description:
                'Experiência única de escalada em meio à fauna e flora nativas, com possibilidade de avistamento de espécies endêmicas.',
            },
          ],
          infoBox: {
            title: 'Sobre a Floresta Nacional de Ipanema (Flona)',
            content:
              'A Floresta Nacional de Ipanema, antes conhecida como "Fazenda Ipanema", é uma unidade de conservação da natureza, administrada pelo Instituto Chico Mendes de Conservação da Biodiversidade (ICMBio), localizada a 120 km da cidade de São Paulo e abrangendo parte dos municípios de Iperó, Araçoiaba da Serra e Capela do Alto. A missão da Flona de Ipanema é proteger, conservar e restaurar os remanescentes de vegetação nativa do domínio de Mata Atlântica, especialmente o Morro Araçoiaba, e seus ambientes associados, seus atributos naturais, históricos e culturais, promover o manejo florestal, o uso público e ser referência em integração socioambiental, pesquisa e disseminação de conhecimentos.',
          },
        },
      },
      gallery: {
        images: [
          {
            src: '/images/themes/fazenda-ipanema/escalada-1.jpg',
            alt: 'Escalador nas rochas do Morro Araçoiaba',
            title: 'Escalada Técnica',
            category: 'climb',
            isExternal: false,
          },
          {
            src: '/images/themes/fazenda-ipanema/escalada-2.jpg',
            alt: 'Vista panorâmica durante a escalada',
            title: 'Vista Panorâmica',
            category: 'climb',
            isExternal: false,
          },
          {
            src: '/images/themes/fazenda-ipanema/paisagem-1.jpg',
            alt: 'Floresta Nacional de Ipanema',
            title: 'Mata Atlântica Preservada',
            category: 'nature',
            isExternal: false,
          },
          {
            src: '/images/themes/fazenda-ipanema/paisagem-2.jpg',
            alt: 'Trilhas da Floresta Nacional',
            title: 'Trilhas Ecológicas',
            category: 'nature',
            isExternal: false,
          },
          {
            src: '/images/themes/fazenda-ipanema/mapa-1.jpg',
            alt: 'Mapa dos setores de escalada',
            title: 'Setores de Escalada',
            category: 'equipment',
            isExternal: false,
          },
        ],
        categories: {
          all: 'Todas',
          climb: 'Escalada',
          nature: 'Natureza',
          equipment: 'Equipamentos',
        },
      },
      activities: [
        {
          id: 'rock-climbing',
          name: 'Escalada em Rocha',
          description: 'Escalada técnica em formações de quartzito com mais de 600 milhões de anos',
          icon: '🧗',
          difficulty: 'medium',
        },
      ],
      logistics: {
        schedule: {
          openTime: '8h',
          closeTime: '17h',
          notes: 'Horário de funcionamento do parque',
        },
        meetingPoint: 'Centro de Visitantes da FLONA',
        importantNotes: [
          'Horário de funcionamento do parque: 8h às 17h',
          'Estacionamento gratuito disponível',
          'Enviaremos o cronograma detalhado, no final da compra, para você conferir',
        ],
        tips: [
          'Chegue com antecedência',
          'Traga protetor solar',
          'Use roupas adequadas para escalada',
          'Leve água e lanche extra',
        ],
      },
      beginner: {
        title: 'Primeira vez na FLONA?',
        description:
          'A Floresta Nacional de Ipanema é o lugar perfeito para começar sua jornada na escalada em rocha natural.',
        highlights: [
          {
            icon: '🌳',
            title: 'Ambiente Seguro',
            description: 'Setores com sombra e acesso controlado em uma unidade de conservação.',
          },
          {
            icon: '🧗',
            title: 'Vias Escola',
            description: 'Vias de escalada preparadas especialmente para instrução e iniciantes.',
          },
        ],
        finalMessage: 'A natureza espera por você!',
      },
      timeline: [
        {
          time: '08:00',
          activity: 'Encontro no Centro de Visitantes',
        },
        {
          time: '09:00 - 13:00',
          activity: 'Escalada e Instrução',
        },
        {
          time: '14:00',
          activity: 'Trilha Histórica (Opcional)',
        },
      ],
      community: {
        localPartners: ['flona-ipanema', 'equipamentos-verticais', 'pousada-aventura'],
        localInstructors: ['marcos-ishino'],
        specificSafetyProcedures: ['pre-climb-check', 'emergency-descent'],
        visitedLocationId: 'fazenda-ipanema',
      },
      seo: {
        title: 'XperienceClimb - Escalada na Fazenda Ipanema',
        description:
          'Viva a experiência definitiva de escalada no Morro Araçoiaba, localizado na Floresta Nacional de Ipanema. Escalada segura com instrutores certificados.',
        keywords: [
          'escalada',
          'fazenda ipanema',
          'morro araçoiaba',
          'flona',
          'mata atlântica',
          'escalada em rocha',
        ],
        ogImage: '/images/themes/fazenda-ipanema/og-image.jpg',
      },
      faqRefs: [
        {
          _type: 'reference',
          _ref: 'faq-fazenda-ipanema-01',
        },
        {
          _type: 'reference',
          _ref: 'faq-fazenda-ipanema-02',
        },
        {
          _type: 'reference',
          _ref: 'faq-fazenda-ipanema-03',
        },
        {
          _type: 'reference',
          _ref: 'faq-fazenda-ipanema-04',
        },
        {
          _type: 'reference',
          _ref: 'faq-fazenda-ipanema-05',
        },
      ],
      calendarEventRefs: [
        {
          _type: 'reference',
          _ref: 'event-fazenda-ipanema-2026-12-05',
        },
        {
          _type: 'reference',
          _ref: 'event-fazenda-ipanema-2027-01-16',
        },
        {
          _type: 'reference',
          _ref: 'event-fazenda-ipanema-2027-02-13',
        },
      ],
    },
  ],
  packages: [
    {
      _id: 'package-basico',
      _type: 'package',
      slug: {
        _type: 'slug',
        current: 'basico',
      },
      commerceProductId: 'basico',
      kind: 'singleTrip',
      name: 'Pacote AGARRÃO',
      priceInCents: 27700,
      originalPriceInCents: 33000,
      currency: 'BRL',
      description: 'Curta uma vivência de escalada na natureza.',
      features: [
        '🧗 Escalada em rocha natural',
        '🛡️ Equipamento de segurança',
        '👨‍🏫 Instrutor experiente',
        '📋 Seguro Aventura',
        '🍽️ Saboroso Almoço (restaurante à vontade)',
        '🌅 Pôr do Sol Mirante com café',
      ],
      bonus: ['💡 Coach de vida'],
      shape: 'hexagon',
      color: 'climb-300',
      duration: '1 dia',
      maxParticipants: 8,
      popular: true,
      requiresExperience: false,
      minAge: 12,
      cancellationPolicy: '',
      displayOrder: 1,
      singleTripDestination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
    },
    {
      _id: 'package-intermediario',
      _type: 'package',
      slug: {
        _type: 'slug',
        current: 'intermediario',
      },
      commerceProductId: 'intermediario',
      kind: 'singleTrip',
      name: 'Pacote CRUX',
      priceInCents: 44700,
      originalPriceInCents: 51000,
      currency: 'BRL',
      description: 'Aproveite seu dia de escalada e um descanso merecido.',
      features: [
        '🧗 Escalada em rocha natural',
        '🛡️ Equipamento de segurança',
        '👨‍🏫 Instrutor experiente',
        '📋 Seguro Aventura',
        '🛏️ Hospedagem',
        '🍽️ Saboroso Almoço (restaurante à vontade)',
        '🌅 Pôr do Sol Mirante com café',
      ],
      bonus: ['💡 Coach de vida'],
      shape: 'triangle',
      color: 'orange-400',
      duration: '1 dia',
      maxParticipants: 6,
      popular: false,
      requiresExperience: false,
      minAge: 14,
      cancellationPolicy: '',
      disabled: true,
      displayOrder: 2,
      singleTripDestination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
    },
    {
      _id: 'package-avancado',
      _type: 'package',
      slug: {
        _type: 'slug',
        current: 'avancado',
      },
      commerceProductId: 'avancado',
      kind: 'singleTrip',
      name: 'Pacote ALMA VERTICAL',
      priceInCents: 66700,
      originalPriceInCents: 75000,
      currency: 'BRL',
      description: 'Seu fim de semana intenso de escalada e aventura.',
      features: [
        '🧗 Escalada em rocha natural',
        '🛡️ Equipamento de segurança',
        '👨‍🏫 Instrutor experiente',
        '📋 Seguro Aventura',
        '🛏️ Hospedagem + Café da manhã completo',
        '🍽️ Saboroso Almoço (restaurante à vontade)',
        '🌅 Pôr do Sol Mirante com café',
        '🧗 Mais um super dia extra de escalada',
      ],
      bonus: ['💡 Coach de vida'],
      shape: 'circle',
      color: 'purple-500',
      duration: '2 dias',
      maxParticipants: 4,
      popular: false,
      requiresExperience: true,
      minAge: 16,
      cancellationPolicy: '',
      disabled: true,
      displayOrder: 3,
      singleTripDestination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
    },
    {
      _id: 'package-corporativo',
      _type: 'package',
      slug: {
        _type: 'slug',
        current: 'corporativo',
      },
      commerceProductId: 'corporativo',
      kind: 'corporate',
      name: 'Xperience Corporativo',
      priceInCents: 0,
      currency: 'BRL',
      description:
        'Leve sua equipe e liderança para fora do escritório: uma vivência na rocha natural desenhada para desenvolver confiança mútua, comunicação clara, superação e coesão de time.',
      features: [
        '🤝 Dinâmicas práticas de Team Building, liderança e confiança',
        '🚐 Transporte executivo ida e volta (a partir de São Paulo capital)',
        '🍽️ Gastronomia completa inclusa (café, almoço regional e pôr do sol)',
        '🧗 Acessível para todos os perfis (sem necessidade de experiência prévia)',
        '🛡️ Guias certificados, equipamentos UIAA/CE e Seguro Aventura individual',
        '🏔️ Formato flexível: Day-use (1 dia) ou Imersão com pousada (2 dias)',
      ],
      bonus: ['🎁 Facilitador de Team Building & Coach Executivo + Registro fotográfico da equipe'],
      shape: 'hexagon',
      color: 'climb-500',
      duration: '1 ou 2 dias',
      maxParticipants: 30,
      popular: false,
      requiresExperience: false,
      isQuotation: true,
      displayOrder: 4,
    },
    {
      _id: 'package-anual',
      _type: 'package',
      slug: {
        _type: 'slug',
        current: 'anual',
      },
      commerceProductId: 'anual',
      kind: 'annual',
      name: 'Xperience Anual',
      priceInCents: 0,
      currency: 'BRL',
      description: 'A jornada definitiva: uma saída a cada 2 meses para lugares surpreendentes.',
      features: [
        '🧗 6 Saídas exclusivas por ano',
        '🚐 Transporte ida e volta incluso (a partir de São Paulo capital)',
        '🍽️ Almoço completo em cada destino',
        '🏔️ Roteiros variados e inéditos',
        '🛡️ Todo equipamento e instrução inclusos',
        '🤝 Comunidade exclusiva de aventureiros',
      ],
      bonus: ['🎁 Kit Xperience exclusivo'],
      shape: 'hexagon',
      color: 'climb-500',
      duration: '12 meses',
      maxParticipants: 12,
      popular: false,
      requiresExperience: false,
      isQuotation: true,
      displayOrder: 5,
    },
  ],
  calendarEvents: [
    {
      _id: 'event-pedra-bela-2026-11-28',
      _type: 'calendarEvent',
      slug: {
        _type: 'slug',
        current: 'pedra-bela-2026-11-28',
      },
      destination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
      eventDate: '2026-11-28',
      day: '28',
      monthYear: 'NOV / 2026',
      status: 'Vagas Abertas',
      statusColor: 'forest',
      durationType: '1 Dia · Sábado',
      title: 'Pedra Bela · Pedra do Santuário',
      location: 'Pedra Bela · Pedra do Santuário',
      distance: '📍 119 km de São Paulo',
      features: [
        'Setor Escola (vias fáceis de granito)',
        'Equipamentos UIAA/CE inclusos',
        'Almoço Caipira no Mirante',
      ],
      spots: '6 vagas disponíveis',
      spotsColor: 'forest',
      ctaText: 'Selecionar Esta Data',
      ctaHref: '#pacotes',
      displayOrder: 1,
    },
    {
      _id: 'event-pedra-bela-2026-12-19',
      _type: 'calendarEvent',
      slug: {
        _type: 'slug',
        current: 'pedra-bela-2026-12-19',
      },
      destination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
      eventDate: '2026-12-19',
      day: '19',
      monthYear: 'DEZ / 2026',
      status: 'Confirmado',
      statusColor: 'terracotta',
      ribbon: 'Fim de Ano',
      durationType: '1 Dia · Sábado',
      title: 'Pedra Bela · Especial de Natal',
      location: 'Pedra Bela · Especial de Natal',
      distance: '📍 119 km de São Paulo',
      features: [
        'Batismo e Vias Avançadas',
        'Opção de Mega Tirolesa 1.950m',
        'Brinde Especial de Encerramento',
      ],
      spots: '4 vagas restantes!',
      spotsColor: 'terracotta',
      ctaText: 'Selecionar Esta Data',
      ctaHref: '#pacotes',
      displayOrder: 2,
    },
    {
      _id: 'event-pedra-bela-2027-01-23',
      _type: 'calendarEvent',
      slug: {
        _type: 'slug',
        current: 'pedra-bela-2027-01-23',
      },
      destination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
      eventDate: '2027-01-23',
      day: '23',
      monthYear: 'JAN / 2027',
      status: 'Pré-Reserva',
      statusColor: 'sun',
      durationType: 'Temporada 2027',
      title: 'Pedra Bela · Temporada Verão',
      location: 'Pedra Bela · Temporada Verão',
      distance: '📍 119 km de São Paulo',
      features: [
        'Horário matutino com rocha na sombra',
        'Banho nas cachoeiras no pós-escalada',
        'Almoço Caipira no Mirante',
      ],
      spots: '8 vagas abertas',
      spotsColor: 'sun',
      ctaText: 'Lista de Espera WhatsApp',
      ctaHref:
        'https://wa.me/5511995413539?text=Olá!%20Gostaria%20de%20entrar%20na%20lista%20de%20espera%20para%2023%20de%20Janeiro%20em%20Pedra%20Bela',
      isExternal: true,
      displayOrder: 3,
    },
    {
      _id: 'event-fazenda-ipanema-2026-12-05',
      _type: 'calendarEvent',
      slug: {
        _type: 'slug',
        current: 'fazenda-ipanema-2026-12-05',
      },
      destination: {
        _type: 'reference',
        _ref: 'destination-fazenda-ipanema',
      },
      eventDate: '2026-12-05',
      day: '05',
      monthYear: 'DEZ / 2026',
      status: 'Vagas Abertas',
      statusColor: 'forest',
      durationType: '1 Dia · Sábado',
      title: 'Fazenda Ipanema · Morro Araçoiaba',
      location: 'Fazenda Ipanema · Iperó - SP',
      distance: '📍 120 km de São Paulo',
      features: [
        'Setor Escola em rocha de quartzito',
        'Equipamentos UIAA/CE inclusos',
        'Trilha Ecológica na Mata Atlântica',
      ],
      spots: '6 vagas disponíveis',
      spotsColor: 'forest',
      ctaText: 'Selecionar Esta Data',
      ctaHref: '#pacotes',
      displayOrder: 1,
    },
    {
      _id: 'event-fazenda-ipanema-2027-01-16',
      _type: 'calendarEvent',
      slug: {
        _type: 'slug',
        current: 'fazenda-ipanema-2027-01-16',
      },
      destination: {
        _type: 'reference',
        _ref: 'destination-fazenda-ipanema',
      },
      eventDate: '2027-01-16',
      day: '16',
      monthYear: 'JAN / 2027',
      status: 'Confirmado',
      statusColor: 'terracotta',
      ribbon: 'Verão na Mata',
      durationType: '1 Dia · Sábado',
      title: 'Fazenda Ipanema · Especial FLONA',
      location: 'Fazenda Ipanema · Iperó - SP',
      distance: '📍 120 km de São Paulo',
      features: [
        'Setores sombreados na floresta',
        'Batismo e vias esportivas',
        'Visita opcional à Real Fábrica de Ferro',
      ],
      spots: '4 vagas restantes!',
      spotsColor: 'terracotta',
      ctaText: 'Selecionar Esta Data',
      ctaHref: '#pacotes',
      displayOrder: 2,
    },
    {
      _id: 'event-fazenda-ipanema-2027-02-13',
      _type: 'calendarEvent',
      slug: {
        _type: 'slug',
        current: 'fazenda-ipanema-2027-02-13',
      },
      destination: {
        _type: 'reference',
        _ref: 'destination-fazenda-ipanema',
      },
      eventDate: '2027-02-13',
      day: '13',
      monthYear: 'FEV / 2027',
      status: 'Pré-Reserva',
      statusColor: 'sun',
      durationType: 'Temporada 2027',
      title: 'Fazenda Ipanema · Imersão Rocha & História',
      location: 'Fazenda Ipanema · Iperó - SP',
      distance: '📍 120 km de São Paulo',
      features: [
        'Escalada técnica e batismo guiado',
        'Educação ambiental e geologia',
        'Seguro Aventura individual incluso',
      ],
      spots: '8 vagas abertas',
      spotsColor: 'sun',
      ctaText: 'Lista de Espera WhatsApp',
      ctaHref:
        'https://wa.me/5511995413539?text=Olá!%20Gostaria%20de%20entrar%20na%20lista%20de%20espera%20para%20a%20saída%20na%20Fazenda%20Ipanema',
      isExternal: true,
      displayOrder: 3,
    },
  ],
  instructors: [
    {
      _id: 'instructor-celso-ossamu',
      _type: 'instructor',
      slug: {
        _type: 'slug',
        current: 'celso-ossamu',
      },
      name: 'Celso Ossamu',
      photo: '/images/themes/pedra-bela/escalada-1.png',
      bio: 'Instrutor principal da XperienceClimb com mais de 15 anos de experiência em escalada. Especialista em escalada esportiva e tradicional, com foco em segurança e desenvolvimento técnico.',
      certifications: [
        {
          id: 'cbme-instructor',
          name: 'Instrutor de Escalada',
          organization: 'CBME - Confederação Brasileira de Montanhismo e Escalada',
          level: 'instructor',
          issueDate: '2020-06-15',
          expiryDate: '2025-06-15',
          certificateNumber: 'CBME-2020-001',
          isValid: true,
        },
        {
          id: 'wilderness-first-aid',
          name: 'Wilderness First Aid',
          organization: 'NOLS Wilderness Medicine',
          level: 'advanced',
          issueDate: '2023-03-10',
          expiryDate: '2025-03-10',
          certificateNumber: 'WFA-2023-456',
          isValid: true,
        },
      ],
      specialties: ['sport_climbing', 'traditional_climbing', 'rescue', 'kids_climbing'],
      experience: {
        yearsActive: 15,
        totalClients: 500,
        routesCompleted: 200,
      },
      location: {
        city: 'São Paulo',
        state: 'São Paulo',
        operatingRadius: 150,
      },
      contact: {
        email: 'ossamucelso@gmail.com',
        phone: '19 99725-9691',
        instagram: '@celsoossamu',
        whatsapp: '5519997259691',
      },
      priceRangeInCents: {
        min: 15000,
        max: 35000,
      },
      rating: {
        average: 4.9,
        totalReviews: 47,
      },
      languages: ['Português', 'English'],
      isActive: true,
    },
  ],
  partners: [
    {
      _id: 'partner-flona-ipanema',
      _type: 'partner',
      slug: {
        _type: 'slug',
        current: 'flona-ipanema',
      },
      name: 'Floresta Nacional de Ipanema',
      description:
        'Unidade de conservação federal que abriga o Morro Araçoiaba, nosso principal local de escalada.',
      logo: '/images/themes/fazenda-ipanema/flona.jpg',
      website: 'https://www.icmbio.gov.br/flonadeipanema',
      category: 'other',
      location: {
        city: 'Iperó',
        state: 'São Paulo',
      },
      contact: {
        email: 'flona.ipanema@icmbio.gov.br',
        phone: '(15) 3266-1229',
      },
      services: [
        'Autorização para escalada',
        'Conservação ambiental',
        'Educação ambiental',
        'Trilhas ecológicas',
      ],
      isActive: true,
    },
    {
      _id: 'partner-equipamentos-verticais',
      _type: 'partner',
      slug: {
        _type: 'slug',
        current: 'equipamentos-verticais',
      },
      name: 'Equipamentos Verticais',
      description: 'Fornecedor especializado em equipamentos de escalada e segurança vertical.',
      logo: '/images/partners/equipamentos-verticais.svg',
      website: 'https://equipamentosverticais.com.br',
      category: 'equipment',
      location: {
        city: 'São Paulo',
        state: 'São Paulo',
      },
      contact: {
        email: 'contato@equipamentosverticais.com.br',
        phone: '(11) 3456-7890',
        instagram: '@equipamentosverticais',
      },
      services: [
        'Cordas dinâmicas e estáticas',
        'Cadeirinhas e capacetes',
        'Freios e mosquetões',
        'Equipamentos de proteção',
      ],
      isActive: true,
    },
    {
      _id: 'partner-pousada-aventura',
      _type: 'partner',
      slug: {
        _type: 'slug',
        current: 'pousada-aventura',
      },
      name: 'Pousada Aventura Ipanema',
      description: 'Hospedagem especializada para escaladores e aventureiros na região de Ipanema.',
      logo: '/images/partners/pousada-aventura.svg',
      category: 'accommodation',
      location: {
        city: 'Iperó',
        state: 'São Paulo',
      },
      contact: {
        email: 'reservas@pousadaaventura.com.br',
        phone: '(15) 99876-5432',
        instagram: '@pousadaaventuraipanema',
      },
      services: [
        'Quartos para grupos',
        'Café da manhã reforçado',
        'Área para equipamentos',
        'Transfer para locais de escalada',
      ],
      isActive: true,
    },
  ],
  safetyProcedures: [
    {
      _id: 'safety-pre-climb-check',
      _type: 'safetyProcedure',
      slug: {
        _type: 'slug',
        current: 'pre-climb-check',
      },
      title: 'Verificação Pré-Escalada',
      category: 'pre_climb',
      priority: 'critical',
      description:
        'Procedimento obrigatório de verificação de equipamentos e condições antes de iniciar qualquer escalada.',
      steps: [
        {
          order: 1,
          title: 'Verificação de Equipamentos Pessoais',
          description: 'Inspecionar cadeirinha, capacete, sapatilhas e equipamentos pessoais',
          timeRequired: 5,
          isOptional: false,
          visualAid: '/assets/icons/icon-capacete.svg',
        },
        {
          order: 2,
          title: 'Inspeção da Corda',
          description: 'Verificar toda a extensão da corda em busca de cortes, desgastes ou danos',
          timeRequired: 3,
          isOptional: false,
          visualAid: '/assets/icons/icon-corda.svg',
        },
        {
          order: 3,
          title: 'Teste de Comunicação',
          description: 'Estabelecer e testar sinais de comunicação entre escalador e segurador',
          timeRequired: 2,
          isOptional: false,
        },
        {
          order: 4,
          title: 'Verificação das Condições Climáticas',
          description:
            'Avaliar condições meteorológicas e decidir sobre a continuidade da atividade',
          timeRequired: 2,
          isOptional: false,
        },
      ],
      equipment: [
        {
          name: 'Cadeirinha',
          isRequired: true,
          quantity: 1,
          specifications: 'Certificada pela UIAA/CE',
          checkpoints: ['Fivelas funcionando', 'Costuras íntegras', 'Sem desgaste excessivo'],
        },
        {
          name: 'Capacete',
          isRequired: true,
          quantity: 1,
          specifications: 'Certificado pela UIAA/CE',
          checkpoints: ['Casco sem trincas', 'Jugular ajustada', 'Sistema de ventilação livre'],
        },
        {
          name: 'Corda Dinâmica',
          isRequired: true,
          quantity: 1,
          specifications: 'Mínimo 9.5mm, máximo 5 anos de uso',
          checkpoints: ['Sem cortes ou desgastes', 'Alma visível', 'Pontas marcadas'],
        },
      ],
      warnings: [
        'Nunca escale sem capacete',
        'Sempre faça dupla verificação dos nós',
        'Em caso de dúvida sobre equipamento, não utilize',
      ],
      emergencyContacts: [
        {
          name: 'SAMU',
          role: 'Emergência Médica',
          phone: '192',
          isAvailable24h: true,
        },
        {
          name: 'Bombeiros',
          role: 'Resgate',
          phone: '193',
          isAvailable24h: true,
        },
        {
          name: 'Marcos Ishino',
          role: 'Instrutor Principal',
          phone: '(11) 99541-3539',
          isAvailable24h: true,
          location: 'São Paulo',
        },
      ],
      version: '2.1',
      lastUpdated: '2024-11-15',
      isActive: true,
    },
  ],
  visitedLocations: [
    {
      _id: 'visited-fazenda-ipanema',
      _type: 'visitedLocation',
      slug: {
        _type: 'slug',
        current: 'fazenda-ipanema',
      },
      destinationRef: {
        _type: 'reference',
        _ref: 'destination-fazenda-ipanema',
      },
      name: 'Fazenda Ipanema - Morro Araçoiaba',
      state: 'São Paulo',
      city: 'Iperó',
      region: 'southeast',
      coordinates: {
        lat: -23.4356,
        lng: -47.6919,
      },
      description:
        'Localizado na Floresta Nacional de Ipanema, uma Unidade de Conservação Federal. Oferece vias de escalada esportiva em rocha granítica com diferentes níveis de dificuldade.',
      images: [
        {
          url: '/images/themes/fazenda-ipanema/escalada-1.jpg',
          caption: 'Vista geral do Morro Araçoiaba',
          category: 'landscape',
          photographer: 'Marcos Ishino',
          takenAt: '2024-08-15',
        },
        {
          url: '/images/themes/fazenda-ipanema/escalada-2.jpg',
          caption: 'Escalador em ação na face principal',
          category: 'route',
          photographer: 'Ana Silva',
          takenAt: '2024-09-10',
        },
        {
          url: '/images/themes/fazenda-ipanema/mapa-1.jpg',
          caption: 'Mapa dos setores de escalada',
          category: 'route',
          takenAt: '2024-07-01',
        },
      ],
      routes: [
        {
          name: 'Via do Iniciante',
          grade: 'III',
          type: 'sport',
          length: 15,
          pitches: 1,
          description: 'Excelente via para iniciantes, com proteções bem distribuídas',
          isRecommended: true,
        },
        {
          name: 'Crux da Manhã',
          grade: 'V+',
          type: 'sport',
          length: 25,
          pitches: 1,
          description: 'Via técnica com movimentos interessantes no meio da parede',
          isRecommended: true,
          firstAscent: {
            climber: 'Marcos Ishino',
            date: '2019-05-20',
          },
        },
        {
          name: 'Alma Vertical',
          grade: 'VII',
          type: 'sport',
          length: 30,
          pitches: 1,
          description: 'Via desafiadora para escaladores experientes',
          isRecommended: false,
        },
      ],
      facilities: [
        {
          name: 'Estacionamento',
          type: 'parking',
          isAvailable: true,
          description: 'Estacionamento gratuito próximo à trilha de acesso',
        },
        {
          name: 'Banheiros',
          type: 'restroom',
          isAvailable: true,
          description: 'Banheiros no centro de visitantes',
        },
        {
          name: 'Água Potável',
          type: 'water',
          isAvailable: true,
          description: 'Bebedouros no centro de visitantes',
        },
      ],
      access: {
        difficulty: 'easy',
        duration: 20,
        distance: 800,
        description: 'Trilha bem marcada através da mata atlântica até a base do morro',
        requirements: ['Autorização do ICMBio', 'Calçado adequado para trilha', 'Protetor solar'],
        restrictions: [
          'Horário de funcionamento: 8h às 17h',
          'Máximo 20 pessoas por grupo',
          'Proibido acampar',
        ],
        parkingInfo: 'Estacionamento gratuito no centro de visitantes',
        publicTransport: 'Ônibus até Iperó + táxi/Uber até a Flona',
      },
      bestSeason: ['autumn', 'winter', 'spring'],
      difficulty: {
        min: 'III',
        max: 'VIII+',
      },
      popularity: 5,
      lastVisited: '2024-11-30',
      visitCount: 156,
      isActive: true,
    },
    {
      _id: 'visited-pedra-bela',
      _type: 'visitedLocation',
      slug: {
        _type: 'slug',
        current: 'pedra-bela',
      },
      destinationRef: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
      name: 'Pedra Bela',
      state: 'São Paulo',
      city: 'Pedra Bela',
      region: 'southeast',
      coordinates: {
        lat: -22.7894,
        lng: -46.4567,
      },
      description:
        'Destino de escalada em formação rochosa única, com um mirante de 360 graus da paisagem e vias de nível fácil a intermediário.',
      images: [
        {
          url: '/images/themes/pedra-bela/escalada-1.png',
          caption: 'Escalada na formação principal',
          category: 'route',
          photographer: 'Ana Silva',
          takenAt: '2024-10-15',
        },
        {
          url: '/images/themes/pedra-bela/paisagem-1.jpg',
          caption: 'Vista panorâmica da região',
          category: 'landscape',
          takenAt: '2024-10-15',
        },
        {
          url: '/images/themes/pedra-bela/hero.jpg',
          caption: 'Pedra do Santuário',
          category: 'landscape',
          takenAt: '2024-10-16',
        },
      ],
      routes: [
        {
          name: 'Via da Pedra do Santuário',
          grade: 'IV',
          type: 'traditional',
          length: 40,
          pitches: 2,
          description:
            'Via clássica com proteção natural, ideal para aprender escalada tradicional',
          isRecommended: true,
        },
        {
          name: 'Crux da Maria Antônia',
          grade: 'VI+',
          type: 'sport',
          length: 35,
          pitches: 1,
          description: 'Via técnica na Pedra Maria Antônia',
          isRecommended: true,
        },
      ],
      facilities: [
        {
          name: 'Camping',
          type: 'camping',
          isAvailable: true,
          description: 'Área de camping com infraestrutura básica',
          cost: 2000,
        },
        {
          name: 'Restaurante Local',
          type: 'restaurant',
          isAvailable: true,
          description: 'Restaurante com comida caseira',
        },
      ],
      access: {
        difficulty: 'moderate',
        duration: 45,
        distance: 2000,
        description: 'Trilha com trechos íngremes através de mata nativa',
        requirements: ['Bota de trilha', 'Bastante água', 'Lanterna/headlamp'],
        restrictions: ['Acesso apenas durante o dia', 'Respeitar propriedades privadas'],
        parkingInfo: 'Estacionamento na entrada da trilha',
      },
      bestSeason: ['autumn', 'winter'],
      difficulty: {
        min: 'IV',
        max: 'VIII',
      },
      popularity: 4,
      lastVisited: '2024-10-16',
      visitCount: 23,
      isActive: true,
    },
  ],
  faqItems: [
    {
      _id: 'faq-pedra-bela-01',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
      question: 'Preciso ter experiência prévia para participar?',
      answer:
        'Não! Mais de 85% das pessoas que sobem com a gente nunca calçaram uma sapatilha de escalada antes. As vias do Setor Escola da Pedra do Santuário foram escolhidas exatamente por oferecerem agarras generosas e inclinação amigável para o batismo.',
      isOpenByDefault: true,
      order: 1,
    },
    {
      _id: 'faq-pedra-bela-02',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
      question: 'Tenho muito medo de altura. Eu consigo subir?',
      answer:
        'Com certeza. O medo de altura é um reflexo natural do ser humano. Na escalada top-rope, a corda fica ancorada no topo e presa à sua cadeirinha, sendo mantida permanentemente esticada pelo instrutor. Se você soltar as mãos, não cai: fica sentado confortavelmente no arnês. Você sobe até onde se sentir confortável.',
      order: 2,
    },
    {
      _id: 'faq-pedra-bela-03',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
      question: 'O que está incluso no pacote de 1 dia?',
      answer:
        'Está incluso: instrução contínua com guias certificados, todos os equipamentos de segurança homologados UIAA/CE (capacete, baudrier, cordas, mosquetões), Seguro Aventura individual com cobertura médica e o almoço caipira completo no fogão a lenha no restaurante no mirante.',
      order: 3,
    },
    {
      _id: 'faq-pedra-bela-04',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
      question: 'O que devo vestir e levar na mochila?',
      answer:
        'Vista roupas confortáveis e flexíveis (calça de ginástica/legging ou bermuda tactel, camiseta leve) e tênis esportivo com bom solado. Leve na mochila: garrafa de água (1,5L), protetor solar, repelente, óculos escuros, um agasalho leve para o fim do dia e documento original com foto.',
      order: 4,
    },
    {
      _id: 'faq-pedra-bela-05',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-pedra-bela',
      },
      question: 'E se chover no dia da atividade?',
      answer:
        'Nossa prioridade número um é a sua segurança. Caso haja previsão de chuva forte ou vento que comprometa a aderência no granito, a atividade é remarcada com até 24h de antecedência para uma nova data de sua escolha, sem qualquer taxa adicional.',
      order: 5,
    },
    {
      _id: 'faq-fazenda-ipanema-01',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-fazenda-ipanema',
      },
      question: 'Preciso ter experiência prévia para escalar na Fazenda Ipanema?',
      answer:
        'Não! O setor escola do Morro Araçoiaba possui vias de III e IV grau com agarras generosas no quartzito, ideais para quem nunca escalou na vida. Nossos instrutores ensinam todos os movimentos e cuidam de 100% da segurança com corda de cima (top-rope).',
      isOpenByDefault: true,
      order: 1,
    },
    {
      _id: 'faq-fazenda-ipanema-02',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-fazenda-ipanema',
      },
      question: 'Como é a trilha de acesso até a rocha na FLONA?',
      answer:
        'A caminhada a partir do estacionamento do Centro de Visitantes dura cerca de 20 minutos (aprox. 800 metros) por trilha bem demarcada e sombreada dentro da Mata Atlântica, acessível para qualquer pessoa com condição física básica.',
      order: 2,
    },
    {
      _id: 'faq-fazenda-ipanema-03',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-fazenda-ipanema',
      },
      question: 'Tenho medo de altura. A Fazenda Ipanema é indicada para mim?',
      answer:
        'Sim! A base das vias é plana, ampla e protegida pelas árvores da floresta, trazendo uma sensação de acolhimento única. Na modalidade top-rope a corda permanece sempre esticada pelo instrutor: você escolhe até onde quer subir e pode descer quando desejar.',
      order: 3,
    },
    {
      _id: 'faq-fazenda-ipanema-04',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-fazenda-ipanema',
      },
      question: 'O que está incluso na saída da Fazenda Ipanema?',
      answer:
        'Inclui instrução completa com guias certificados CBME, todos os equipamentos individuais e coletivos homologados UIAA/CE (capacete, cadeirinha, cordas, mosquetões), Seguro Aventura individual, acompanhamento na trilha ecológica e lanche de trilha.',
      order: 4,
    },
    {
      _id: 'faq-fazenda-ipanema-05',
      _type: 'faqItem',
      destination: {
        _type: 'reference',
        _ref: 'destination-fazenda-ipanema',
      },
      question: 'Quais são as regras da Unidade de Conservação (ICMBio)?',
      answer:
        'Por ser uma Floresta Nacional protegida pelo ICMBio, o parque funciona das 8h às 17h, é obrigatório o uso de calçado fechado, não é permitido levar animais domésticos e todo resíduo produzido é trazido de volta com o grupo.',
      order: 5,
    },
  ],
};

export default SITE_CONTENT_SEED;
