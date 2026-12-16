import { defineType, defineField } from 'sanity';

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Configurações Globais do Site',
  type: 'document',
  fields: [
    defineField({
      name: 'activeDestination',
      title: 'Destino Ativo na Home (/)',
      description: 'Define qual destino será renderizado por padrão na página inicial.',
      type: 'reference',
      to: [{ type: 'destination' }],
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'baseTripDate',
      title: 'Data Base da Próxima Saída (YYYY-MM-DD)',
      type: 'date',
      hidden: true,
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'isBaseTripSoldOut',
      title: 'Marcar Próxima Saída como ESGOTADA',
      type: 'boolean',
      hidden: true,
      initialValue: false,
    }),
    defineField({
      name: 'contactInfo',
      title: 'Contatos Globais',
      type: 'object',
      hidden: true,
      fields: [
        { name: 'address', title: 'Endereço Base', type: 'string' },
        { name: 'distance', title: 'Distância de SP', type: 'string' },
        { name: 'phone', title: 'WhatsApp / Telefone', type: 'string' },
        { name: 'email', title: 'E-mail', type: 'string' },
        { name: 'instagram', title: 'Instagram', type: 'string' },
      ],
    }),
    defineField({
      name: 'navigationItems',
      title: 'Itens de Navegação',
      type: 'array',
      hidden: true,
      of: [
        {
          type: 'object',
          fields: [
            { name: 'id', title: 'ID', type: 'string' },
            { name: 'label', title: 'Rótulo', type: 'string' },
            { name: 'icon', title: 'Ícone', type: 'string' },
            { name: 'group', title: 'Grupo', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'navigationGroups',
      title: 'Grupos de Navegação',
      type: 'object',
      hidden: true,
      fields: [
        {
          name: 'main',
          title: 'Principal',
          type: 'object',
          fields: [
            { name: 'label', title: 'Rótulo', type: 'string' },
            { name: 'items', title: 'Itens', type: 'array', of: [{ type: 'string' }] },
          ],
        },
        {
          name: 'services',
          title: 'Serviços',
          type: 'object',
          fields: [
            { name: 'label', title: 'Rótulo', type: 'string' },
            { name: 'items', title: 'Itens', type: 'array', of: [{ type: 'string' }] },
          ],
        },
        {
          name: 'content',
          title: 'Conteúdo',
          type: 'object',
          fields: [
            { name: 'label', title: 'Rótulo', type: 'string' },
            { name: 'items', title: 'Itens', type: 'array', of: [{ type: 'string' }] },
          ],
        },
        {
          name: 'location',
          title: 'Localização',
          type: 'object',
          fields: [
            { name: 'label', title: 'Rótulo', type: 'string' },
            { name: 'items', title: 'Itens', type: 'array', of: [{ type: 'string' }] },
          ],
        },
      ],
    }),
    defineField({
      name: 'nextEvents',
      title: 'Próximos Meses (Calendário Futuro)',
      type: 'array',
      hidden: true,
      of: [
        {
          type: 'object',
          fields: [
            { name: 'date', title: 'Mês/Ano', type: 'string' },
            { name: 'location', title: 'Local', type: 'string' },
            { name: 'isSecret', title: 'Destino Secreto?', type: 'boolean' },
          ],
        },
      ],
    }),
    defineField({
      name: 'featuredPackages',
      title: 'Pacotes em Destaque',
      type: 'array',
      hidden: true,
      of: [{ type: 'reference', to: [{ type: 'package' }] }],
    }),
    defineField({
      name: 'communityInstructors',
      title: 'Instrutores da Comunidade',
      type: 'array',
      hidden: true,
      of: [{ type: 'reference', to: [{ type: 'instructor' }] }],
    }),
    defineField({
      name: 'communityPartners',
      title: 'Parceiros da Comunidade',
      type: 'array',
      hidden: true,
      of: [{ type: 'reference', to: [{ type: 'partner' }] }],
    }),
    defineField({
      name: 'globalSafetyProcedures',
      title: 'Procedimentos de Segurança',
      type: 'array',
      hidden: true,
      of: [{ type: 'reference', to: [{ type: 'safetyProcedure' }] }],
    }),
    defineField({
      name: 'visitedLocations',
      title: 'Locais Visitados',
      type: 'array',
      hidden: true,
      of: [{ type: 'reference', to: [{ type: 'visitedLocation' }] }],
    }),
    defineField({
      name: 'defaultSeo',
      title: 'SEO Padrão da Home',
      type: 'object',
      hidden: true,
      fields: [
        { name: 'title', title: 'Título Padrão', type: 'string' },
        { name: 'description', title: 'Descrição Padrão', type: 'text', rows: 2 },
        { name: 'canonicalUrl', title: 'URL Canônica', type: 'url' },
        { name: 'ogImage', title: 'Imagem OG', type: 'string' },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Configurações Globais do Site',
        subtitle: 'Destino ativo, próxima data, contatos e navegação',
      };
    },
  },
});
