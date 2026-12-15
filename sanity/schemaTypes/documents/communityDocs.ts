import { defineType, defineField } from 'sanity';

export const instructorType = defineType({
  name: 'instructor',
  title: 'Instrutores',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome',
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
    defineField({ name: 'photo', title: 'Foto (caminho ou URL)', type: 'string' }),
    defineField({
      name: 'photoAsset',
      title: 'Upload de Foto',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'bio', title: 'Biografia', type: 'text', rows: 4 }),
    defineField({
      name: 'certifications',
      title: 'Certificações',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'id', title: 'ID', type: 'string' },
            { name: 'name', title: 'Certificação', type: 'string' },
            { name: 'organization', title: 'Organização', type: 'string' },
            { name: 'level', title: 'Nível', type: 'string' },
            { name: 'issueDate', title: 'Emissão', type: 'string' },
            { name: 'expiryDate', title: 'Validade', type: 'string' },
            { name: 'certificateNumber', title: 'Número', type: 'string' },
            { name: 'isValid', title: 'Válida?', type: 'boolean' },
          ],
        },
      ],
    }),
    defineField({
      name: 'specialties',
      title: 'Especialidades',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'experience',
      title: 'Experiência',
      type: 'object',
      fields: [
        { name: 'yearsActive', title: 'Anos de Atuação', type: 'number' },
        { name: 'totalClients', title: 'Total de Clientes', type: 'number' },
        { name: 'routesCompleted', title: 'Vias Concluídas', type: 'number' },
      ],
    }),
    defineField({
      name: 'location',
      title: 'Localização',
      type: 'object',
      fields: [
        { name: 'city', title: 'Cidade', type: 'string' },
        { name: 'state', title: 'Estado', type: 'string' },
        { name: 'operatingRadius', title: 'Raio de Atuação (km)', type: 'number' },
      ],
    }),
    defineField({
      name: 'contact',
      title: 'Contato',
      type: 'object',
      fields: [
        { name: 'email', title: 'E-mail', type: 'string' },
        { name: 'phone', title: 'Telefone', type: 'string' },
        { name: 'instagram', title: 'Instagram', type: 'string' },
        { name: 'whatsapp', title: 'WhatsApp', type: 'string' },
      ],
    }),
    defineField({
      name: 'priceRangeInCents',
      title: 'Faixa de Preço (centavos)',
      type: 'object',
      fields: [
        { name: 'min', title: 'Mínimo', type: 'number' },
        { name: 'max', title: 'Máximo', type: 'number' },
      ],
    }),
    defineField({
      name: 'rating',
      title: 'Avaliação',
      type: 'object',
      fields: [
        { name: 'average', title: 'Média', type: 'number' },
        { name: 'totalReviews', title: 'Total de Avaliações', type: 'number' },
      ],
    }),
    defineField({ name: 'languages', title: 'Idiomas', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'isActive', title: 'Ativo', type: 'boolean', initialValue: true }),
  ],
});

export const partnerType = defineType({
  name: 'partner',
  title: 'Parceiros',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome',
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
    defineField({ name: 'description', title: 'Descrição', type: 'text', rows: 3 }),
    defineField({ name: 'logo', title: 'Logo (caminho)', type: 'string' }),
    defineField({ name: 'logoAsset', title: 'Upload de Logo', type: 'image' }),
    defineField({ name: 'website', title: 'Website', type: 'url' }),
    defineField({ name: 'category', title: 'Categoria', type: 'string' }),
    defineField({
      name: 'location',
      title: 'Localização',
      type: 'object',
      fields: [
        { name: 'city', title: 'Cidade', type: 'string' },
        { name: 'state', title: 'Estado', type: 'string' },
      ],
    }),
    defineField({
      name: 'contact',
      title: 'Contato',
      type: 'object',
      fields: [
        { name: 'email', title: 'E-mail', type: 'string' },
        { name: 'phone', title: 'Telefone', type: 'string' },
        { name: 'instagram', title: 'Instagram', type: 'string' },
      ],
    }),
    defineField({ name: 'services', title: 'Serviços', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'isActive', title: 'Ativo', type: 'boolean', initialValue: true }),
  ],
});

export const safetyProcedureType = defineType({
  name: 'safetyProcedure',
  title: 'Procedimentos de Segurança',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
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
    defineField({ name: 'category', title: 'Categoria', type: 'string' }),
    defineField({ name: 'priority', title: 'Prioridade', type: 'string' }),
    defineField({ name: 'description', title: 'Descrição', type: 'text', rows: 3 }),
    defineField({
      name: 'steps',
      title: 'Passos',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'order', title: 'Ordem', type: 'number' },
            { name: 'title', title: 'Título', type: 'string' },
            { name: 'description', title: 'Descrição', type: 'string' },
            { name: 'timeRequired', title: 'Tempo (min)', type: 'number' },
            { name: 'isOptional', title: 'Opcional', type: 'boolean' },
            { name: 'visualAid', title: 'Ícone', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'equipment',
      title: 'Equipamentos',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Nome', type: 'string' },
            { name: 'isRequired', title: 'Obrigatório', type: 'boolean' },
            { name: 'quantity', title: 'Quantidade', type: 'number' },
            { name: 'specifications', title: 'Especificações', type: 'string' },
            { name: 'checkpoints', title: 'Checkpoints', type: 'array', of: [{ type: 'string' }] },
          ],
        },
      ],
    }),
    defineField({ name: 'warnings', title: 'Alertas', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'emergencyContacts',
      title: 'Contatos de Emergência',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Nome', type: 'string' },
            { name: 'role', title: 'Papel', type: 'string' },
            { name: 'phone', title: 'Telefone', type: 'string' },
            { name: 'isAvailable24h', title: '24h', type: 'boolean' },
            { name: 'location', title: 'Local', type: 'string' },
          ],
        },
      ],
    }),
    defineField({ name: 'version', title: 'Versão', type: 'string' }),
    defineField({ name: 'lastUpdated', title: 'Última Atualização', type: 'string' }),
    defineField({ name: 'isActive', title: 'Ativo', type: 'boolean', initialValue: true }),
  ],
});

export const visitedLocationType = defineType({
  name: 'visitedLocation',
  title: 'Locais Visitados',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome',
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
      name: 'destinationRef',
      title: 'Destino Relacionado',
      type: 'reference',
      to: [{ type: 'destination' }],
    }),
    defineField({ name: 'state', title: 'Estado', type: 'string' }),
    defineField({ name: 'city', title: 'Cidade', type: 'string' }),
    defineField({ name: 'region', title: 'Região', type: 'string' }),
    defineField({
      name: 'coordinates',
      title: 'Coordenadas',
      type: 'object',
      fields: [
        { name: 'lat', title: 'Latitude', type: 'number' },
        { name: 'lng', title: 'Longitude', type: 'number' },
      ],
    }),
    defineField({ name: 'description', title: 'Descrição', type: 'text', rows: 3 }),
    defineField({
      name: 'images',
      title: 'Imagens',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'url', title: 'URL / Caminho', type: 'string' },
            { name: 'caption', title: 'Legenda', type: 'string' },
            { name: 'category', title: 'Categoria', type: 'string' },
            { name: 'photographer', title: 'Fotógrafo', type: 'string' },
            { name: 'takenAt', title: 'Data', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'routes',
      title: 'Vias de Escalada',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Nome da Via', type: 'string' },
            { name: 'grade', title: 'Grau', type: 'string' },
            { name: 'type', title: 'Tipo', type: 'string' },
            { name: 'length', title: 'Extensão (m)', type: 'number' },
            { name: 'pitches', title: 'Enfiadas', type: 'number' },
            { name: 'description', title: 'Descrição', type: 'string' },
            { name: 'isRecommended', title: 'Recomendada', type: 'boolean' },
            {
              name: 'firstAscent',
              title: 'Primeira Ascensão',
              type: 'object',
              fields: [
                { name: 'climber', title: 'Escalador', type: 'string' },
                { name: 'date', title: 'Data', type: 'string' },
              ],
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'facilities',
      title: 'Infraestrutura',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Nome', type: 'string' },
            { name: 'type', title: 'Tipo', type: 'string' },
            { name: 'isAvailable', title: 'Disponível', type: 'boolean' },
            { name: 'description', title: 'Descrição', type: 'string' },
            { name: 'cost', title: 'Custo (centavos)', type: 'number' },
          ],
        },
      ],
    }),
    defineField({
      name: 'access',
      title: 'Acesso',
      type: 'object',
      fields: [
        { name: 'difficulty', title: 'Dificuldade', type: 'string' },
        { name: 'duration', title: 'Duração (min)', type: 'number' },
        { name: 'distance', title: 'Distância (m)', type: 'number' },
        { name: 'description', title: 'Descrição', type: 'string' },
        { name: 'requirements', title: 'Requisitos', type: 'array', of: [{ type: 'string' }] },
        { name: 'restrictions', title: 'Restrições', type: 'array', of: [{ type: 'string' }] },
        { name: 'parkingInfo', title: 'Estacionamento', type: 'string' },
        { name: 'publicTransport', title: 'Transporte Público', type: 'string' },
      ],
    }),
    defineField({
      name: 'bestSeason',
      title: 'Melhor Época',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'difficulty',
      title: 'Grau de Dificuldade',
      type: 'object',
      fields: [
        { name: 'min', title: 'Mínimo', type: 'string' },
        { name: 'max', title: 'Máximo', type: 'string' },
      ],
    }),
    defineField({ name: 'popularity', title: 'Popularidade', type: 'number' }),
    defineField({ name: 'lastVisited', title: 'Última Visita', type: 'string' }),
    defineField({ name: 'visitCount', title: 'Visitas', type: 'number' }),
    defineField({ name: 'isActive', title: 'Ativo', type: 'boolean', initialValue: true }),
  ],
});
