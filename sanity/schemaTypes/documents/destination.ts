import { defineType, defineField } from 'sanity';

export const destinationType = defineType({
  name: 'destination',
  title: 'Destinos de Escalada',
  type: 'document',
  groups: [
    { name: 'identity', title: 'Identidade & Visual' },
    { name: 'editorial', title: 'Hero & Seções' },
    { name: 'commercial', title: 'Agenda & Pacotes' },
    { name: 'logistics', title: 'Logística, Galeria & Segurança' },
    { name: 'seo', title: 'SEO & Links' },
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Nome do Destino',
      type: 'string',
      group: 'identity',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL /destinos/[slug])',
      type: 'slug',
      group: 'identity',
      options: { source: 'name' },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'isPublished',
      title: 'Publicado no Portal',
      type: 'boolean',
      group: 'identity',
      initialValue: true,
    }),
    defineField({
      name: 'visual',
      title: 'Paleta de Cores',
      type: 'visualTheme',
      group: 'identity',
    }),

    defineField({
      name: 'brand',
      title: 'Cabeçalho & Marca',
      type: 'object',
      group: 'editorial',
      fields: [
        { name: 'name', title: 'Nome', type: 'string' },
        { name: 'accent', title: 'Acento', type: 'string' },
        { name: 'tagline', title: 'Subtítulo', type: 'string' },
        { name: 'icon', title: 'Logo', type: 'string' },
        {
          name: 'navLinks',
          title: 'Links do Menu',
          type: 'array',
          of: [{ type: 'ctaLink' }],
        },
        { name: 'cta', title: 'CTA Principal', type: 'ctaLink' },
      ],
    }),

    defineField({
      name: 'heroSection',
      title: 'Seção Hero',
      type: 'object',
      group: 'editorial',
      fields: [
        { name: 'badge', title: 'Tag Técnica', type: 'string' },
        {
          name: 'title',
          title: 'Título Editorial',
          type: 'object',
          fields: [
            { name: 'line1', title: 'Linha 1', type: 'string' },
            { name: 'line2', title: 'Linha 2', type: 'string' },
            { name: 'line3Highlight', title: 'Linha 3 (Destaque)', type: 'string' },
            { name: 'line4Prefix', title: 'Linha 4 Prefixo', type: 'string' },
            { name: 'line4Italic', title: 'Linha 4 Itálico', type: 'string' },
          ],
        },
        { name: 'description', title: 'Descrição', type: 'text', rows: 3 },
        { name: 'primaryCta', title: 'CTA Primário', type: 'ctaLink' },
        { name: 'secondaryCta', title: 'CTA Secundário', type: 'ctaLink' },
        {
          name: 'photo',
          title: 'Foto Hero',
          type: 'object',
          fields: [
            { name: 'src', title: 'Caminho / URL', type: 'string' },
            {
              name: 'imageAsset',
              title: 'Upload de Imagem (Sanity CDN)',
              type: 'image',
              options: { hotspot: true },
            },
            { name: 'alt', title: 'Texto Alternativo (alt)', type: 'string' },
            { name: 'topMetaBadge', title: 'Meta Badge Superior', type: 'string' },
            { name: 'bottomMetaBadge', title: 'Meta Badge Inferior', type: 'string' },
            {
              name: 'sideBadges',
              title: 'Badges Laterais',
              type: 'array',
              of: [{ type: 'string' }],
            },
            {
              name: 'authorQuote',
              title: 'Depoimento Destaque',
              type: 'object',
              fields: [
                { name: 'author', title: 'Autor', type: 'string' },
                { name: 'quote', title: 'Citação', type: 'string' },
                { name: 'icon', title: 'Ícone', type: 'string' },
              ],
            },
            { name: 'botanicalLeavesSvg', title: 'SVG Decorativo', type: 'string' },
          ],
        },
      ],
    }),

    defineField({
      name: 'destinationSection',
      title: 'Seção O Lugar',
      type: 'object',
      group: 'editorial',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento Itálico', type: 'string' },
        { name: 'subtitle', title: 'Subtítulo', type: 'text', rows: 2 },
        {
          name: 'cards',
          title: 'Cards do Destino',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'id', title: 'ID', type: 'string' },
                { name: 'badgeNumber', title: 'Número', type: 'string' },
                { name: 'badgeColor', title: 'Cor do Badge', type: 'string' },
                { name: 'title', title: 'Título', type: 'string' },
                { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
                { name: 'tag', title: 'Tag', type: 'string' },
                { name: 'image', title: 'Imagem (URL/Caminho)', type: 'string' },
                {
                  name: 'imageAsset',
                  title: 'Upload de Imagem',
                  type: 'image',
                  options: { hotspot: true },
                },
                { name: 'alt', title: 'Alt', type: 'string' },
              ],
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'beginnerSection',
      title: 'Seção Batismo / Iniciantes',
      type: 'object',
      group: 'editorial',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        { name: 'description', title: 'Descrição', type: 'text', rows: 3 },
        {
          name: 'polaroid',
          title: 'Polaroid',
          type: 'object',
          fields: [
            { name: 'badge', title: 'Tag', type: 'string' },
            { name: 'illustrationSvg', title: 'Ilustração SVG', type: 'string' },
            { name: 'alt', title: 'Alt', type: 'string' },
            { name: 'title', title: 'Título', type: 'string' },
            { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
            { name: 'footerNote', title: 'Nota Rodapé', type: 'string' },
          ],
        },
        {
          name: 'benefitCards',
          title: 'Cards de Benefício',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'tag', title: 'Tag', type: 'string' },
                { name: 'tagColor', title: 'Cor', type: 'string' },
                { name: 'title', title: 'Título', type: 'string' },
                { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
              ],
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'calendarSection',
      title: 'Seção Calendário (UI)',
      type: 'object',
      group: 'commercial',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        { name: 'subtitle', title: 'Subtítulo', type: 'text', rows: 2 },
        {
          name: 'items',
          title: 'Saídas no Calendário',
          type: 'array',
          hidden: true,
          of: [
            {
              type: 'object',
              fields: [
                { name: 'day', title: 'Dia', type: 'string' },
                { name: 'monthYear', title: 'Mês/Ano', type: 'string' },
                { name: 'status', title: 'Status', type: 'string' },
                { name: 'statusColor', title: 'Cor Status', type: 'string' },
                { name: 'ribbon', title: 'Faixa / Ribbon (ex: ESGOTADO)', type: 'string' },
                { name: 'durationType', title: 'Tipo/Duração', type: 'string' },
                { name: 'title', title: 'Título', type: 'string' },
                { name: 'location', title: 'Local', type: 'string' },
                { name: 'distance', title: 'Distância', type: 'string' },
                { name: 'features', title: 'Itens', type: 'array', of: [{ type: 'string' }] },
                { name: 'spots', title: 'Vagas', type: 'string' },
                { name: 'spotsColor', title: 'Cor Vagas', type: 'string' },
                { name: 'ctaText', title: 'CTA', type: 'string' },
                { name: 'ctaHref', title: 'Link CTA', type: 'string' },
                { name: 'isExternal', title: 'Externo', type: 'boolean' },
              ],
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'calendarEventRefs',
      title: 'Referências de Eventos do Calendário',
      type: 'array',
      group: 'commercial',
      of: [{ type: 'reference', to: [{ type: 'calendarEvent' }] }],
    }),

    defineField({
      name: 'packagesSection',
      title: 'Seção de Pacotes (UI)',
      type: 'object',
      group: 'commercial',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        {
          name: 'nextConfirmedDate',
          title: 'Próxima Data Confirmada',
          type: 'object',
          fields: [
            { name: 'prefix', title: 'Prefixo', type: 'string' },
            { name: 'date', title: 'Data', type: 'string' },
            { name: 'otherDateCta', title: 'Solicitar Outra Data', type: 'ctaLink' },
          ],
        },
        {
          name: 'items',
          title: 'Cards de Pacote',
          type: 'array',
          hidden: true,
          of: [
            {
              type: 'object',
              fields: [
                { name: 'id', title: 'ID', type: 'string' },
                { name: 'badge', title: 'Badge', type: 'string' },
                { name: 'badgeColor', title: 'Cor Badge', type: 'string' },
                { name: 'statusBadge', title: 'Status Badge', type: 'string' },
                { name: 'headerColor', title: 'Cor Cabeçalho', type: 'string' },
                { name: 'prefix', title: 'Prefixo', type: 'string' },
                { name: 'name', title: 'Nome', type: 'string' },
                { name: 'duration', title: 'Duração', type: 'string' },
                { name: 'level', title: 'Nível', type: 'string' },
                { name: 'levelColor', title: 'Cor Nível', type: 'string' },
                { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
                { name: 'originalPrice', title: 'Preço Original (R$)', type: 'number' },
                {
                  name: 'originalPriceFormatted',
                  title: 'Preço Original Formatado',
                  type: 'string',
                },
                { name: 'price', title: 'Preço (R$)', type: 'number' },
                { name: 'priceFormatted', title: 'Preço Formatado', type: 'string' },
                { name: 'priceUnit', title: 'Unidade', type: 'string' },
                { name: 'installment', title: 'Parcelamento', type: 'string' },
                { name: 'features', title: 'Inclusos', type: 'array', of: [{ type: 'string' }] },
                { name: 'bonusTitle', title: 'Título Bônus', type: 'string' },
                { name: 'bonus', title: 'Bônus', type: 'array', of: [{ type: 'string' }] },
                { name: 'statusText', title: 'Texto Status', type: 'string' },
                { name: 'statusSubtext', title: 'Subtexto Status', type: 'string' },
                { name: 'disabled', title: 'Indisponível', type: 'boolean' },
                { name: 'ctaText', title: 'CTA', type: 'string' },
                { name: 'ctaHref', title: 'Link CTA', type: 'string' },
                { name: 'buttonStyle', title: 'Estilo do Botão', type: 'string' },
              ],
            },
          ],
        },
        {
          name: 'corporateCard',
          title: 'Card Corporativo',
          type: 'object',
          hidden: true,
          fields: [
            { name: 'badge', title: 'Badge', type: 'string' },
            { name: 'title', title: 'Título', type: 'string' },
            { name: 'description', title: 'Descrição', type: 'text', rows: 3 },
            { name: 'duration', title: 'Duração', type: 'string' },
            { name: 'features', title: 'Inclusos', type: 'array', of: [{ type: 'string' }] },
            { name: 'bonusTitle', title: 'Título Bônus', type: 'string' },
            { name: 'bonus', title: 'Bônus', type: 'array', of: [{ type: 'string' }] },
            { name: 'rightTag', title: 'Tag Direita', type: 'string' },
            { name: 'rightHighlight', title: 'Destaque Direita', type: 'string' },
            { name: 'ctaText', title: 'CTA', type: 'string' },
            { name: 'ctaHref', title: 'Link CTA', type: 'string' },
          ],
        },
        {
          name: 'annualCard',
          title: 'Card Anual',
          type: 'object',
          hidden: true,
          fields: [
            { name: 'badge', title: 'Badge', type: 'string' },
            { name: 'title', title: 'Título', type: 'string' },
            { name: 'description', title: 'Descrição', type: 'text', rows: 3 },
            { name: 'duration', title: 'Duração', type: 'string' },
            { name: 'features', title: 'Inclusos', type: 'array', of: [{ type: 'string' }] },
            { name: 'bonusTitle', title: 'Título Bônus', type: 'string' },
            { name: 'bonus', title: 'Bônus', type: 'array', of: [{ type: 'string' }] },
            { name: 'rightTag', title: 'Tag Direita', type: 'string' },
            { name: 'rightHighlight', title: 'Destaque Direita', type: 'string' },
            { name: 'ctaText', title: 'CTA', type: 'string' },
            { name: 'ctaHref', title: 'Link CTA', type: 'string' },
          ],
        },
      ],
    }),

    defineField({
      name: 'scheduleSection',
      title: 'Programação & O Que Levar',
      type: 'object',
      group: 'logistics',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        {
          name: 'hoursCard',
          title: 'Horários',
          type: 'object',
          fields: [
            { name: 'icon', title: 'Ícone', type: 'string' },
            { name: 'tag', title: 'Tag', type: 'string' },
            { name: 'time', title: 'Horário', type: 'string' },
            { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
          ],
        },
        {
          name: 'checklistCard',
          title: 'Checklist',
          type: 'object',
          fields: [
            { name: 'icon', title: 'Ícone', type: 'string' },
            { name: 'title', title: 'Título', type: 'string' },
            { name: 'items', title: 'Itens', type: 'array', of: [{ type: 'string' }] },
          ],
        },
        {
          name: 'corporateCard',
          title: 'Card Corporativo',
          type: 'object',
          fields: [
            { name: 'badge', title: 'Badge', type: 'string' },
            { name: 'title', title: 'Título', type: 'string' },
            { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
            { name: 'ctaText', title: 'CTA', type: 'string' },
            { name: 'ctaHref', title: 'Link CTA', type: 'string' },
          ],
        },
        {
          name: 'guideSupportCard',
          title: 'Card Dúvidas com Guia',
          type: 'object',
          fields: [
            { name: 'badge', title: 'Badge', type: 'string' },
            { name: 'title', title: 'Título', type: 'string' },
            { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
            { name: 'ctaText', title: 'CTA', type: 'string' },
            { name: 'ctaHref', title: 'Link CTA', type: 'string' },
          ],
        },
      ],
    }),

    defineField({
      name: 'timelineSection',
      title: 'Itinerário do Dia',
      type: 'object',
      group: 'logistics',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        { name: 'subtitle', title: 'Subtítulo', type: 'text', rows: 2 },
        {
          name: 'events',
          title: 'Eventos',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'time', title: 'Horário', type: 'string' },
                { name: 'activity', title: 'Atividade', type: 'string' },
                { name: 'icon', title: 'Ícone', type: 'string' },
                { name: 'color', title: 'Cor', type: 'string' },
              ],
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'gallerySection',
      title: 'Galeria de Fotos & Vídeos',
      type: 'object',
      group: 'logistics',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        { name: 'subtitle', title: 'Subtítulo', type: 'text', rows: 2 },
        {
          name: 'categories',
          title: 'Categorias',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'id', title: 'ID', type: 'string' },
                { name: 'label', title: 'Rótulo', type: 'string' },
              ],
            },
          ],
        },
        {
          name: 'images',
          title: 'Imagens',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'src', title: 'Caminho / URL', type: 'string' },
                {
                  name: 'imageAsset',
                  title: 'Upload de Imagem',
                  type: 'image',
                  options: { hotspot: true },
                },
                { name: 'alt', title: 'Alt', type: 'string', validation: Rule => Rule.required() },
                { name: 'tag', title: 'Tag', type: 'string' },
                { name: 'tagColor', title: 'Cor da Tag', type: 'string' },
                { name: 'title', title: 'Título', type: 'string' },
                { name: 'category', title: 'Categoria', type: 'string' },
                { name: 'isExternal', title: 'Externa?', type: 'boolean' },
              ],
            },
          ],
        },
        {
          name: 'videos',
          title: 'Vídeos',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'src', title: 'Caminho / URL', type: 'string' },
                { name: 'tag', title: 'Tag', type: 'string' },
                { name: 'tagColor', title: 'Cor Tag', type: 'string' },
                { name: 'title', title: 'Título', type: 'string' },
                { name: 'icon', title: 'Ícone', type: 'string' },
                { name: 'category', title: 'Categoria', type: 'string' },
              ],
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'safetySection',
      title: 'Segurança & Equipamentos',
      type: 'object',
      group: 'logistics',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        {
          name: 'equipmentIcons',
          title: 'Ícones de Equipamentos',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'src', title: 'SVG', type: 'string' },
                { name: 'alt', title: 'Alt', type: 'string' },
              ],
            },
          ],
        },
        {
          name: 'protocols',
          title: 'Protocolos',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'icon', title: 'Ícone', type: 'string' },
                { name: 'title', title: 'Título', type: 'string' },
                { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
              ],
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'communitySection',
      title: 'Seção Comunidade (UI)',
      type: 'object',
      group: 'editorial',
      fields: [
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
        {
          name: 'stats',
          title: 'Estatísticas',
          type: 'object',
          hidden: true,
          fields: [
            { name: 'instructorsCount', title: 'Instrutores', type: 'number' },
            { name: 'locationsCount', title: 'Locais', type: 'number' },
          ],
        },
        {
          name: 'instructors',
          title: 'Instrutores Exibidos',
          type: 'array',
          hidden: true,
          of: [
            {
              type: 'object',
              fields: [
                { name: 'name', title: 'Nome', type: 'string' },
                { name: 'photo', title: 'Foto', type: 'string' },
                { name: 'rating', title: 'Nota', type: 'string' },
                { name: 'location', title: 'Local', type: 'string' },
                { name: 'experience', title: 'Experiência', type: 'string' },
                { name: 'clients', title: 'Clientes', type: 'string' },
                { name: 'bio', title: 'Bio', type: 'text', rows: 2 },
                {
                  name: 'specialties',
                  title: 'Especialidades',
                  type: 'array',
                  of: [{ type: 'string' }],
                },
                {
                  name: 'certifications',
                  title: 'Certificações',
                  type: 'array',
                  of: [{ type: 'string' }],
                },
                { name: 'priceRange', title: 'Faixa de Preço', type: 'string' },
                { name: 'whatsapp', title: 'WhatsApp', type: 'string' },
                { name: 'instagram', title: 'Instagram', type: 'string' },
              ],
            },
          ],
        },
        {
          name: 'locations',
          title: 'Locais Visitados Exibidos',
          type: 'array',
          hidden: true,
          of: [
            {
              type: 'object',
              fields: [
                { name: 'name', title: 'Nome', type: 'string' },
                { name: 'location', title: 'Localização', type: 'string' },
                { name: 'difficulty', title: 'Acesso / Dificuldade', type: 'string' },
                { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
                { name: 'highlights', title: 'Destaques', type: 'string' },
                { name: 'image', title: 'Imagem', type: 'string' },
              ],
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'locationSection',
      title: 'Como Chegar',
      type: 'object',
      group: 'logistics',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        { name: 'subtitle', title: 'Subtítulo', type: 'text', rows: 2 },
        {
          name: 'points',
          title: 'Pontos de Encontro',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'badge', title: 'Badge', type: 'string' },
                { name: 'badgeColor', title: 'Cor Badge', type: 'string' },
                { name: 'subtitle', title: 'Subtítulo', type: 'string' },
                { name: 'title', title: 'Título', type: 'string' },
                { name: 'address', title: 'Endereço', type: 'string' },
                {
                  name: 'notes',
                  title: 'Notas',
                  type: 'array',
                  of: [
                    {
                      type: 'object',
                      fields: [
                        { name: 'icon', title: 'Ícone', type: 'string' },
                        { name: 'text', title: 'Texto', type: 'string' },
                      ],
                    },
                  ],
                },
                { name: 'mapsUrl', title: 'URL Google Maps', type: 'url' },
                { name: 'buttonText', title: 'Texto do Botão', type: 'string' },
                { name: 'buttonColor', title: 'Cor do Botão', type: 'string' },
              ],
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'faqSection',
      title: 'FAQ (Seção UI)',
      type: 'object',
      group: 'seo',
      fields: [
        { name: 'badge', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'titleAccent', title: 'Acento', type: 'string' },
        { name: 'subtitle', title: 'Subtítulo', type: 'string' },
        {
          name: 'items',
          title: 'Perguntas',
          type: 'array',
          hidden: true,
          of: [
            {
              type: 'object',
              fields: [
                { name: 'question', title: 'Pergunta', type: 'string' },
                { name: 'answer', title: 'Resposta', type: 'text', rows: 3 },
                { name: 'isOpenByDefault', title: 'Aberta por padrão', type: 'boolean' },
              ],
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'faqRefs',
      title: 'Referências FAQ (JSON-LD)',
      type: 'array',
      group: 'seo',
      of: [{ type: 'reference', to: [{ type: 'faqItem' }] }],
    }),

    defineField({
      name: 'footerSection',
      title: 'Rodapé',
      type: 'object',
      group: 'seo',
      fields: [
        {
          name: 'brand',
          title: 'Marca Rodapé',
          type: 'object',
          fields: [
            { name: 'name', title: 'Nome', type: 'string' },
            { name: 'accent', title: 'Acento', type: 'string' },
            { name: 'tagline', title: 'Tagline', type: 'string' },
            { name: 'description', title: 'Descrição', type: 'text', rows: 2 },
            { name: 'seal', title: 'Selo', type: 'string' },
            { name: 'logo', title: 'Logo', type: 'string' },
          ],
        },
        { name: 'navLinks', title: 'Links de Navegação', type: 'array', of: [{ type: 'ctaLink' }] },
        {
          name: 'experienceLinks',
          title: 'Links de Experiência',
          type: 'array',
          of: [{ type: 'ctaLink' }],
        },
        {
          name: 'contact',
          title: 'Contatos Rodapé',
          type: 'object',
          fields: [
            { name: 'whatsapp', title: 'WhatsApp URL', type: 'string' },
            { name: 'whatsappFormatted', title: 'WhatsApp Formatado', type: 'string' },
            { name: 'instagram', title: 'Instagram URL', type: 'string' },
            { name: 'instagramHandle', title: 'Instagram Handle', type: 'string' },
            { name: 'email', title: 'E-mail', type: 'string' },
            { name: 'ctaText', title: 'CTA', type: 'string' },
            { name: 'ctaHref', title: 'Link CTA', type: 'string' },
          ],
        },
        {
          name: 'legal',
          title: 'Legal',
          type: 'object',
          fields: [
            { name: 'copyright', title: 'Copyright', type: 'string' },
            { name: 'privacyHref', title: 'Privacidade', type: 'string' },
            { name: 'termsHref', title: 'Termos', type: 'string' },
            { name: 'backToTopHref', title: 'Voltar ao Topo', type: 'string' },
          ],
        },
      ],
    }),

    defineField({
      name: 'floatingCta',
      title: 'Botão Flutuante',
      type: 'object',
      group: 'editorial',
      fields: [
        { name: 'icon', title: 'Ícone', type: 'string' },
        { name: 'tag', title: 'Tag', type: 'string' },
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'href', title: 'Href', type: 'string' },
      ],
    }),

    defineField({ name: 'seo', title: 'Metadados SEO', type: 'seoMetadata', group: 'seo' }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'slug.current',
      isPublished: 'isPublished',
    },
    prepare({ title, subtitle, isPublished }) {
      return {
        title: isPublished ? title : `${title} (Oculto)`,
        subtitle: `/destinos/${subtitle}`,
      };
    },
  },
});
