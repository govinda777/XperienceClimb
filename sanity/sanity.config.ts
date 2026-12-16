import { defineConfig } from 'sanity';
import { structureTool, type StructureBuilder } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { apiVersion, dataset, projectId, studioUrl } from './env';
import { schema } from './schemaTypes';

const SINGLETON_AND_HIDDEN_TYPES = new Set(['siteSettings', 'partner', 'safetyProcedure']);

const structure = (S: StructureBuilder) =>
  S.list()
    .title('Xperience Climb · Painel Editorial')
    .items([
      S.listItem()
        .title('Configurações Globais do Site')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Configurações Globais do Site')
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        item => !SINGLETON_AND_HIDDEN_TYPES.has(item.getId() || '')
      ),
    ]);

export default defineConfig({
  basePath: studioUrl,
  projectId,
  dataset,
  title: `Xperience Climb (${dataset})`,
  schema,
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});
