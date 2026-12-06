import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'x1lsbs07',
  dataset: 'production1',
  apiVersion: '2025-08-15',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

if (!process.env.SANITY_API_TOKEN) {
  throw new Error('No se encontró SANITY_API_TOKEN')
}

console.log('Proyecto:', client.config().projectId)
console.log('Dataset:', client.config().dataset)

const ids = [
  'alfa-producto-ipa',
  'alfa-producto-etilico',
  'alfa-producto-dielectrico',
]

for (const id of ids) {
  const documento = await client.getDocument(id)

  if (documento) {
    console.log('\nENCONTRADO:', id)
    console.log('Nombre:', documento.name)
    console.log('Tipo:', documento._type)
    console.log('Código:', documento.code)
  } else {
    console.log('\nNO ENCONTRADO:', id)
  }
}

const resultados = await client.fetch(
  '*[_type == "chemicalProduct"]{_id,name,code,category}'
)

console.log('\nTOTAL DE PRODUCTOS:', resultados.length)
console.log(JSON.stringify(resultados, null, 2))