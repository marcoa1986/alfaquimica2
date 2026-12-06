
import {createClient} from '@sanity/client'

const client = createClient({
  projectId: 'x1lsbs07',
  dataset: 'production1',
  apiVersion: '2026-11-29',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

const productosEsperados = [
  'alfa-producto-ipa',
  'alfa-producto-etilico',
  'alfa-producto-dielectrico',
]

async function diagnosticar() {
  console.log('\n======================================')
  console.log(' DIAGNOSTICO ALFA QUIMICA - SANITY')
  console.log('======================================\n')

  if (!process.env.SANITY_API_TOKEN) {
    console.error('ERROR: No se ha configurado SANITY_API_TOKEN')
    process.exitCode = 1
    return
  }

  console.log('Proyecto:', 'x1lsbs07')
  console.log('Dataset:', 'production1')

  try {
    const productos = await client.fetch(`
      *[_type == "chemicalProduct"] | order(name asc) {
        _id,
        _type,
        name,
        code,
        category,
        "slug": slug.current,
        publishedForSales,
        sortOrder
      }
    `)

    console.log('\nTOTAL DE PRODUCTOS:', productos.length)

    for (const id of productosEsperados) {
      const producto = productos.find(p => p._id === id)

      console.log('\n--------------------------------------')

      if (!producto) {
        console.log('NO ENCONTRADO:', id)
        continue
      }

      console.log('ID:', producto._id)
      console.log('Tipo:', producto._type)
      console.log('Nombre:', producto.name)
      console.log('Código:', producto.code)
      console.log('Categoría:', producto.category ?? 'SIN CATEGORIA')
      console.log('Slug:', producto.slug ?? 'SIN SLUG')
      console.log('Publicado para ventas:', producto.publishedForSales)
      console.log('Orden:', producto.sortOrder)

      if (producto.category === 'alcoholes') {
        console.log('CLASIFICACION: ALCOHOLES')
      } else if (producto.category === 'solventes-industriales') {
        console.log('CLASIFICACION: SOLVENTES INDUSTRIALES')
      } else {
        console.log('ADVERTENCIA: CATEGORIA AUSENTE O NO RECONOCIDA')
      }
    }

    console.log('\n======================================')
    console.log(' RESUMEN POR CATEGORIA')
    console.log('======================================')

    const alcoholes = productos.filter(
      p => p.category === 'alcoholes'
    )

    const solventes = productos.filter(
      p => p.category === 'solventes-industriales'
    )

    console.log('\nALCOHOLES:', alcoholes.length)
    alcoholes.forEach(p => console.log('-', p.name, '|', p.code))

    console.log('\nSOLVENTES INDUSTRIALES:', solventes.length)
    solventes.forEach(p => console.log('-', p.name, '|', p.code))

    const faltantes = productosEsperados.filter(
      id => !productos.some(p => p._id === id)
    )

    console.log('\nDOCUMENTOS ESPERADOS NO ENCONTRADOS:', faltantes.length)

    if (faltantes.length > 0) {
      faltantes.forEach(id => console.log('-', id))
    }

    console.log('\nDIAGNOSTICO FINALIZADO')
  } catch (error) {
    console.error('\nERROR AL CONSULTAR SANITY:')
    console.error(error.message)
    process.exitCode = 1
  }
}

diagnosticar()
