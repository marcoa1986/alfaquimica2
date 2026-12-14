
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Alfaquimica',

 // Configuración mediante variables de entorno de Sanity
projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
dataset: process.env.SANITY_STUDIO_DATASET!,

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Administración ALFA QUÍMICA')
          .items([
            S.listItem()
              .title('Catálogo comercial')
              .child(
                S.list()
                  .title('Categorías de productos')
                  .items([
                    S.listItem()
                      .title('Alcoholes')
                      .child(
                        S.documentTypeList('chemicalProduct')
                          .title('Alcoholes')
                          .filter(
                            '_type == "chemicalProduct" && category == $category'
                          )
                          .params({category: 'alcoholes'})
                      ),

                    S.listItem()
                      .title('Solventes industriales')
                      .child(
                        S.documentTypeList('chemicalProduct')
                          .title('Solventes industriales')
                          .filter(
                            '_type == "chemicalProduct" && category == $category'
                          )
                          .params({category: 'solventes-industriales'})
                      ),

                    S.listItem()
                      .title('Todos los productos')
                      .child(
                        S.documentTypeList('chemicalProduct')
                          .title('Todos los productos')
                      ),
                  ])
              ),

            S.divider(),

            S.listItem()
              .title('Documentación técnica')
              .child(
                S.documentTypeList('chemicalDocument')
                  .title('Documentación técnica')
                  .filter('_type == "chemicalDocument"')
              ),

            S.listItem()
              .title('Banners')
              .child(
                S.documentTypeList('siteBanner')
                  .title('Banners')
                  .filter('_type == "siteBanner"')
              ),

            S.listItem()
              .title('Promociones')
              .child(
                S.documentTypeList('promotion')
                  .title('Promociones')
              ),

            S.listItem()
              .title('Páginas del sitio')
              .child(
                S.documentTypeList('sitePage')
                  .title('Páginas del sitio')
              ),

            S.listItem()
              .title('Preguntas frecuentes')
              .child(
                S.documentTypeList('faq')
                  .title('Preguntas frecuentes')
              ),

            S.listItem()
              .title('Aplicaciones industriales')
              .child(
                S.documentTypeList('industrialApplication')
                  .title('Aplicaciones industriales')
              ),

            S.listItem()
              .title('Configuración del sitio')
              .child(
                S.documentTypeList('siteSettings')
                  .title('Configuración del sitio')
                  .filter('_type == "siteSettings"')
              ),
          ]),
    }),

    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
