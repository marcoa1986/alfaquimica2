
import {
  defineType,
  defineField,
  defineArrayMember,
} from 'sanity'

/* =====================================================
   1. PRODUCTOS QUÍMICOS
===================================================== */

const chemicalProduct = defineType({
  name: 'chemicalProduct',
  title: 'Productos químicos',
  type: 'document',

  fields: [
    defineField({
      name: 'name',
      title: 'Nombre del producto',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'code',
      title: 'Código comercial',
      type: 'string',
      options: {
        list: [
          { title: 'Alcohol isopropílico (IPA)', value: 'IPA' },
          { title: 'Alcohol etílico', value: 'ETILICO' },
          { title: 'Solvente dieléctrico', value: 'DIELECTRICO' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'category',
      title: 'Categoría comercial',
      type: 'string',
      options: {
        list: [
          { title: 'Alcoholes', value: 'alcoholes' },
          {
            title: 'Solventes industriales',
            value: 'solventes-industriales',
          },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Identificador URL',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
    }),

    defineField({
      name: 'shortDescription',
      title: 'Descripción corta',
      type: 'text',
      rows: 3,
    }),

    defineField({
      name: 'description',
      title: 'Descripción completa',
      type: 'array',
      of: [
        defineArrayMember({ type: 'block' }),
      ],
    }),

    defineField({
      name: 'purity',
      title: 'Pureza o concentración declarada',
      type: 'string',
      description:
        'Capturar únicamente el valor respaldado por la ficha técnica.',
    }),

    defineField({
      name: 'presentation',
      title: 'Presentación',
      type: 'string',
      initialValue: 'Tambor de 200 litros',
    }),

    defineField({
      name: 'applications',
      title: 'Aplicaciones industriales',
      type: 'array',
      of: [
        defineArrayMember({ type: 'string' }),
      ],
    }),

    defineField({
      name: 'image',
      title: 'Imagen del producto',
      type: 'image',
      options: { hotspot: true },
    }),

    defineField({
      name: 'publishedForSales',
      title: 'Mostrar en catálogo',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'sortOrder',
      title: 'Orden en catálogo',
      type: 'number',
      initialValue: 10,
    }),
  ],

  preview: {
    select: {
      title: 'name',
      subtitle: 'code',
      media: 'image',
    },
  },
})

/* =====================================================
   2. FICHAS TÉCNICAS, SDS Y CERTIFICADOS
===================================================== */

const chemicalDocument = defineType({
  name: 'chemicalDocument',
  title: 'Documentación técnica',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Nombre del documento',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'product',
      title: 'Producto relacionado',
      type: 'reference',
      to: [{ type: 'chemicalProduct' }],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'documentType',
      title: 'Tipo de documento',
      type: 'string',
      options: {
        list: [
          { title: 'Ficha técnica (TDS)', value: 'TDS' },
          { title: 'Hoja de seguridad (SDS)', value: 'SDS' },
          { title: 'Certificado de análisis (COA)', value: 'COA' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'version',
      title: 'Versión del documento',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'language',
      title: 'Idioma',
      type: 'string',
      options: {
        list: [
          { title: 'Español', value: 'es' },
          { title: 'Inglés', value: 'en' },
        ],
      },
      initialValue: 'es',
    }),

    defineField({
      name: 'validFrom',
      title: 'Vigente desde',
      type: 'date',
    }),

    defineField({
      name: 'validUntil',
      title: 'Vigente hasta',
      type: 'date',
    }),

    defineField({
      name: 'editorialStatus',
      title: 'Estado de revisión',
      type: 'string',
      options: {
        list: [
          { title: 'Borrador', value: 'draft' },
          { title: 'En revisión', value: 'review' },
          { title: 'Aprobado', value: 'approved' },
          { title: 'Retirado', value: 'retired' },
        ],
      },
      initialValue: 'draft',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'file',
      title: 'Archivo PDF',
      type: 'file',
      options: {
        accept: '.pdf,application/pdf',
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'publicForCustomers',
      title: 'Disponible para clientes',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'notes',
      title: 'Observaciones internas',
      type: 'text',
      rows: 3,
    }),
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'documentType',
    },
  },
})

/* =====================================================
   3. BANNERS
===================================================== */

const siteBanner = defineType({
  name: 'siteBanner',
  title: 'Banners',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'subtitle',
      title: 'Subtítulo',
      type: 'text',
      rows: 2,
    }),

    defineField({
      name: 'image',
      title: 'Imagen del banner',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'buttonText',
      title: 'Texto del botón',
      type: 'string',
    }),

    defineField({
      name: 'buttonUrl',
      title: 'Destino del botón',
      type: 'string',
    }),

    defineField({
      name: 'active',
      title: 'Banner activo',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'startDate',
      title: 'Fecha de inicio',
      type: 'datetime',
    }),

    defineField({
      name: 'endDate',
      title: 'Fecha de finalización',
      type: 'datetime',
    }),

    defineField({
      name: 'sortOrder',
      title: 'Orden',
      type: 'number',
      initialValue: 10,
    }),
  ],

  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})

/* =====================================================
   4. PROMOCIONES
===================================================== */

const promotion = defineType({
  name: 'promotion',
  title: 'Promociones',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Nombre de la promoción',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
    }),

    defineField({
      name: 'image',
      title: 'Imagen',
      type: 'image',
      options: { hotspot: true },
    }),

    defineField({
      name: 'product',
      title: 'Producto relacionado',
      type: 'reference',
      to: [{ type: 'chemicalProduct' }],
    }),

    defineField({
      name: 'startDate',
      title: 'Inicio',
      type: 'datetime',
    }),

    defineField({
      name: 'endDate',
      title: 'Finalización',
      type: 'datetime',
    }),

    defineField({
      name: 'active',
      title: 'Promoción activa',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'terms',
      title: 'Condiciones comerciales',
      type: 'text',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})

/* =====================================================
   5. PÁGINAS Y CONTENIDO
===================================================== */

const sitePage = defineType({
  name: 'sitePage',
  title: 'Páginas del sitio',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Nombre de la página',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'content',
      title: 'Contenido',
      type: 'array',
      of: [
        defineArrayMember({ type: 'block' }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
        }),
      ],
    }),

    defineField({
      name: 'seoTitle',
      title: 'Título SEO',
      type: 'string',
    }),

    defineField({
      name: 'seoDescription',
      title: 'Descripción SEO',
      type: 'text',
    }),

    defineField({
      name: 'published',
      title: 'Contenido visible',
      type: 'boolean',
      initialValue: false,
    }),
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'slug.current',
    },
  },
})

/* =====================================================
   6. PREGUNTAS FRECUENTES
===================================================== */

const faq = defineType({
  name: 'faq',
  title: 'Preguntas frecuentes',
  type: 'document',

  fields: [
    defineField({
      name: 'question',
      title: 'Pregunta',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'answer',
      title: 'Respuesta',
      type: 'array',
      of: [
        defineArrayMember({ type: 'block' }),
      ],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: 'Productos', value: 'productos' },
          { title: 'Documentación', value: 'documentacion' },
          { title: 'Cotizaciones', value: 'cotizaciones' },
          { title: 'Entregas', value: 'entregas' },
          { title: 'General', value: 'general' },
        ],
      },
    }),

    defineField({
      name: 'active',
      title: 'Visible en el sitio',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'sortOrder',
      title: 'Orden',
      type: 'number',
      initialValue: 10,
    }),
  ],

  preview: {
    select: {
      title: 'question',
      subtitle: 'category',
    },
  },
})

/* =====================================================
   7. APLICACIONES INDUSTRIALES
===================================================== */

const industrialApplication = defineType({
  name: 'industrialApplication',
  title: 'Aplicaciones industriales',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Industria o aplicación',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
    }),

    defineField({
      name: 'products',
      title: 'Productos relacionados',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'chemicalProduct' }],
        }),
      ],
    }),

    defineField({
      name: 'image',
      title: 'Imagen',
      type: 'image',
      options: { hotspot: true },
    }),

    defineField({
      name: 'active',
      title: 'Visible en el sitio',
      type: 'boolean',
      initialValue: false,
    }),
  ],

  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})

/* =====================================================
   8. CONFIGURACIÓN DEL SITIO
===================================================== */

const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configuración del sitio',

  type: 'document',

  fields: [
    defineField({
      name: 'siteName',
      title: 'Nombre comercial',
      type: 'string',
      initialValue: 'ALFA QUÍMICA',
    }),

    defineField({
      name: 'tagline',
      title: 'Eslogan',
      type: 'string',
    }),

    defineField({
      name: 'logo',
      title: 'Logotipo',
      type: 'image',
    }),

    defineField({
      name: 'whatsapp',
      title: 'WhatsApp comercial',
      type: 'string',
      description: 'Número internacional, sin espacios ni signos.',
    }),

    defineField({
      name: 'email',
      title: 'Correo comercial',
      type: 'string',
    }),

    defineField({
      name: 'phone',
      title: 'Teléfono comercial',
      type: 'string',
    }),

    defineField({
      name: 'address',
      title: 'Dirección comercial pública',
      type: 'text',
    }),

    defineField({
      name: 'footerText',
      title: 'Texto del pie de página',
      type: 'text',
    }),

    defineField({
      name: 'privacyNoticeVersion',
      title: 'Versión del aviso de privacidad',
      type: 'string',
    }),
  ],
})

/* =====================================================
   EXPORTACIÓN DE ESQUEMAS
===================================================== */

export const schemaTypes = [
  chemicalProduct,
  chemicalDocument,
  siteBanner,
  promotion,
  sitePage,
  faq,
  industrialApplication,
  siteSettings,
]
