
import {createClient} from '@sanity/client'

const client = createClient({
  projectId: 'x1lsbs07',
  dataset: 'production1',
  apiVersion: '2026-11-29',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

const productos = [
  {
    _id: 'alfa-producto-ipa',
    _type: 'chemicalProduct',
    name: 'Alcohol isopropílico',
    code: 'IPA',
    slug: {
      _type: 'slug',
      current: 'alcohol-isopropilico',
    },
    category: 'alcoholes',
    description: 'Alcohol isopropílico para suministro y aplicaciones industriales. Especificaciones sujetas a ficha técnica.',
    presentation: 'Tambor de 200 litros',
    publishedForSales: true,
    sortOrder: 1,
  },
  {
    _id: 'alfa-producto-etilico',
    _type: 'chemicalProduct',
    name: 'Alcohol etílico',
    code: 'ETILICO',
    slug: {
      _type: 'slug',
      current: 'alcohol-etilico',
    },
    category: 'alcoholes',
    description: 'Alcohol etílico para suministro y aplicaciones industriales. Especificaciones sujetas a ficha técnica.',
    presentation: 'Tambor de 200 litros',
    publishedForSales: true,
    sortOrder: 2,
  },
  {
    _id: 'alfa-producto-dielectrico',
    _type: 'chemicalProduct',
    name: 'Solvente dieléctrico',
    code: 'DIELECTRICO',
    slug: {
      _type: 'slug',
      current: 'solvente-dielectrico',
    },
    category: 'solventes-industriales',
    description: 'Solvente dieléctrico para aplicaciones industriales. Compatibilidad y especificaciones sujetas a ficha técnica.',
    presentation: 'Tambor de 200 litros',
    publishedForSales: true,
    sortOrder: 3,
  },
]

for (const producto of productos) {
  const { _id, ...document } = producto

  await client.createOrReplace({
    ...document,
    _id,
  })

  console.log(`Registrado: ${producto.name}`)
}

console.log('Carga de productos finalizada.')
