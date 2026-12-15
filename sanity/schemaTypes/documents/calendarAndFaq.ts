import { defineType, defineField } from 'sanity';

export const calendarEventType = defineType({
  name: 'calendarEvent',
  title: 'Eventos do Calendário',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título da Saída',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'destination',
      title: 'Destino',
      type: 'reference',
      to: [{ type: 'destination' }],
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'eventDate',
      title: 'Data (YYYY-MM-DD)',
      type: 'date',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'day',
      title: 'Dia (ex: 28)',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'monthYear',
      title: 'Mês / Ano (ex: NOV / 2026)',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status (ex: Vagas Abertas, Esgotado)',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'statusColor',
      title: 'Cor do Status',
      type: 'string',
      options: { list: ['forest', 'terracotta', 'sun'] },
      initialValue: 'forest',
    }),
    defineField({
      name: 'ribbon',
      title: 'Faixa / Ribbon (ex: ESGOTADO, Fim de Ano)',
      type: 'string',
    }),
    defineField({
      name: 'durationType',
      title: 'Duração / Tipo (ex: 1 Dia · Sábado)',
      type: 'string',
    }),
    defineField({ name: 'location', title: 'Local Exibido', type: 'string' }),
    defineField({ name: 'distance', title: 'Distância', type: 'string' }),
    defineField({ name: 'features', title: 'Destaques', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'spots', title: 'Texto de Vagas', type: 'string' }),
    defineField({
      name: 'spotsColor',
      title: 'Cor do Texto de Vagas',
      type: 'string',
      options: { list: ['forest', 'terracotta', 'sun'] },
    }),
    defineField({ name: 'ctaText', title: 'Texto do Botão', type: 'string' }),
    defineField({ name: 'ctaHref', title: 'Link do Botão', type: 'string' }),
    defineField({
      name: 'isExternal',
      title: 'Link Externo',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({ name: 'displayOrder', title: 'Ordem', type: 'number', initialValue: 1 }),
  ],
  preview: {
    select: {
      title: 'title',
      day: 'day',
      monthYear: 'monthYear',
      ribbon: 'ribbon',
    },
    prepare({ title, day, monthYear, ribbon }) {
      return {
        title: ribbon ? `[${ribbon}] ${title}` : title,
        subtitle: `${day} ${monthYear}`,
      };
    },
  },
});

export const faqItemType = defineType({
  name: 'faqItem',
  title: 'Perguntas Frequentes (FAQ)',
  type: 'document',
  fields: [
    defineField({
      name: 'destination',
      title: 'Destino',
      type: 'reference',
      to: [{ type: 'destination' }],
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'question',
      title: 'Pergunta',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'answer',
      title: 'Resposta',
      type: 'text',
      rows: 4,
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'isOpenByDefault',
      title: 'Aberta por padrão',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({ name: 'order', title: 'Ordem', type: 'number', initialValue: 1 }),
  ],
});
