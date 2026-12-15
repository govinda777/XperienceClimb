import { defineType, defineField } from 'sanity';

export const packageType = defineType({
  name: 'package',
  title: 'Pacotes',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome do Pacote',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'commerceProductId',
      title: 'ID Transacional (Checkout)',
      type: 'string',
      description: 'Identificador estável usado pelo domínio de pedidos/checkout.',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Categoria',
      type: 'string',
      options: {
        list: [
          { title: 'Saída Única (Single Trip)', value: 'singleTrip' },
          { title: 'Curso / Imersão', value: 'course' },
          { title: 'Corporativo', value: 'corporate' },
          { title: 'Programa Anual', value: 'annual' },
        ],
      },
      initialValue: 'singleTrip',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'isQuotation',
      title: 'Sob Consulta (WhatsApp)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'priceInCents',
      title: 'Preço (em centavos)',
      type: 'number',
      description: 'Ex: 27700 = R$ 277,00. Use 0 se for sob consulta.',
      validation: Rule =>
        Rule.integer().custom((val, ctx) => {
          const parent = ctx.parent as { isQuotation?: boolean } | undefined;
          if (parent?.isQuotation) return true;
          return typeof val === 'number' && val > 0
            ? true
            : 'Informe um preço positivo em centavos.';
        }),
    }),
    defineField({
      name: 'originalPriceInCents',
      title: 'Preço Original riscado (em centavos)',
      type: 'number',
    }),
    defineField({
      name: 'currency',
      title: 'Moeda',
      type: 'string',
      initialValue: 'BRL',
      readOnly: true,
    }),
    defineField({
      name: 'description',
      title: 'Descrição',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'features',
      title: 'Itens Inclusos',
      type: 'array',
      of: [{ type: 'string' }],
      validation: Rule => Rule.required().min(1),
    }),
    defineField({
      name: 'bonus',
      title: 'Bônus Exclusivos',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'duration',
      title: 'Duração',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'maxParticipants',
      title: 'Máximo de Participantes',
      type: 'number',
    }),
    defineField({
      name: 'popular',
      title: 'Destaque (Mais Procurado)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'disabled',
      title: 'Indisponível / Esgotado',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'requiresExperience',
      title: 'Exige Experiência Prévia',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({ name: 'minAge', title: 'Idade Mínima', type: 'number' }),
    defineField({
      name: 'cancellationPolicy',
      title: 'Política de Cancelamento',
      type: 'text',
      rows: 2,
    }),
    defineField({ name: 'shape', title: 'Forma (legado)', type: 'string' }),
    defineField({ name: 'color', title: 'Cor (legado)', type: 'string' }),
    defineField({
      name: 'displayOrder',
      title: 'Ordem de Exibição',
      type: 'number',
      initialValue: 1,
    }),
    defineField({
      name: 'singleTripDestination',
      title: 'Destino Vinculado',
      type: 'reference',
      to: [{ type: 'destination' }],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'duration',
      disabled: 'disabled',
    },
    prepare({ title, subtitle, disabled }) {
      return {
        title: disabled ? `${title} (Indisponível)` : title,
        subtitle,
      };
    },
  },
});
