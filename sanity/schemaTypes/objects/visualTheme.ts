import { defineType, defineField } from 'sanity';

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/;

const hexField = (name: string, title: string, initialValue: string) =>
  defineField({
    name,
    title,
    type: 'string',
    initialValue,
    validation: Rule =>
      Rule.required().regex(HEX_COLOR_REGEX, {
        name: 'hex',
        invert: false,
      }),
  });

export const visualThemeType = defineType({
  name: 'visualTheme',
  title: 'Identidade Visual (Cores)',
  type: 'object',
  fields: [
    hexField('primaryColor', 'Cor Primária (HEX)', '#1B4332'),
    hexField('primaryColorHover', 'Primária Hover (HEX)', '#153628'),
    hexField('primaryColorActive', 'Primária Ativa (HEX)', '#0E241B'),
    hexField('accentColor', 'Cor de Destaque (HEX)', '#C85A32'),
    hexField('backgroundColor', 'Fundo da Página (HEX)', '#FAF8F5'),
    hexField('surfaceColor', 'Superfície / Cards (HEX)', '#FFFFFF'),
    hexField('textColor', 'Texto Principal (HEX)', '#1A202C'),
    hexField('textSecondaryColor', 'Texto Secundário (HEX)', '#4A5568'),
    hexField('borderColor', 'Cor de Borda (HEX)', '#E8E3D7'),
    hexField('gradientFrom', 'Gradiente Início (HEX)', '#1B4332'),
    hexField('gradientTo', 'Gradiente Fim (HEX)', '#2D6A4F'),
    defineField({
      name: 'heroOverlay',
      title: 'Overlay do Hero (RGBA ou HEX)',
      type: 'string',
      initialValue: 'rgba(27, 67, 50, 0.7)',
      validation: Rule => Rule.required(),
    }),
    hexField('cardBackground', 'Fundo do Card (HEX)', '#FFFFFF'),
  ],
});
