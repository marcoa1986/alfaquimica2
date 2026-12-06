import { createClient } from '@sanity/client'

if (!process.env.SANITY_API_TOKEN) {
  throw new Error('Falta la variable SANITY_API_TOKEN')
}

const client = createClient({
  projectId: 'x1lsbs07',
  dataset: 'production1',
  apiVersion: '2025-08-15',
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
    shortDescription:
      'Alcohol isopropílico para suministro y aplicaciones industriales. Especificaciones sujetas a ficha técnica.',
    presentation: 'Tambor de 200 litros',
    publishedForSales: false,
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
    shortDescription:
      'Alcohol etílico para suministro y aplicaciones industriales. Especificaciones sujetas a ficha técnica.',
    presentation: 'Tambor de 200 litros',
    publishedForSales: false,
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
    shortDescription:
      'Solvente dieléctrico para aplicaciones industriales. Compatibilidad y especificaciones sujetas a ficha técnica.',
    presentation: 'Tambor de 200 litros',
    publishedForSales: false,
    sortOrder: 3,
  },
]

for (const producto of productos) {
  const resultado = await client.createIfNotExists(producto)

  console.log(`Verificado: ${resultado.name} (${resultado.code})`)
}

const verificacion = await client.fetch(
  `*[_type == "chemicalProduct" && _id in $ids] | order(sortOrder asc) {
    _id,
    name,
    code,
    category,
    presentation,
    publishedForSales
  }`,
  { ids: productos.map((p) => p._id) },
)

console.log('\n===== RESULTADO DE VERIFICACIÓN =====')
console.log(JSON.stringify(verificacion, null, 2))

if (verificacion.length !== 3) {
  throw new Error('La verificación no encontró los tres productos esperados')
}

console.log('\nCarga y verificación finalizadas correctamente.')