import { defineType, defineField } from 'sanity';

export const ctaLinkType = defineType({
  name: 'ctaLink',
  title: 'Link / CTA',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Texto do Botão',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Destino (âncora #..., rota /... ou https://...)',
      type: 'string',
      validation: Rule =>
        Rule.required().custom(val => {
          if (!val) return 'Obrigatório';
          if (val.startsWith('#') || val.startsWith('/') || val.startsWith('https://')) {
            return true;
          }
          return 'Use âncora (#), rota interna (/) ou URL https://';
        }),
    }),
  ],
});

export const seoMetadataType = defineType({
  name: 'seoMetadata',
  title: 'SEO & Compartilhamento',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Meta Title',
      type: 'string',
      validation: Rule => Rule.required().max(80),
    }),
    defineField({
      name: 'description',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.required().max(180),
    }),
    defineField({
      name: 'keywords',
      title: 'Palavras-chave',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'ogImage',
      title: 'Imagem OpenGraph (1200x630)',
      type: 'string',
      description: 'Caminho local (/images/...) ou URL da imagem OG.',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'ogImageAsset',
      title: 'Upload de Imagem OG (Sanity CDN)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'noIndex',
      title: 'Ocultar dos buscadores (noindex)',
      type: 'boolean',
      initialValue: false,
    }),
  ],
});
