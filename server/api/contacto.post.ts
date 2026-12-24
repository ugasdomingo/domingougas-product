import { validarContacto } from '../../shared/contacto.js'

export default defineEventHandler(async (event) => {
  const cuerpo = await readBody(event).catch(() => null)

  // Campo trampa: las personas no lo ven, los robots lo rellenan.
  if (cuerpo?.web) return { ok: true }

  const { limpio, errores, valido } = validarContacto(cuerpo)
  if (!valido) {
    throw createError({ statusCode: 400, message: 'Datos no válidos', data: { errores } })
  }

  const { mongodbUri } = useRuntimeConfig(event)
  if (!mongodbUri) {
    throw createError({ statusCode: 503, message: 'El formulario no está configurado' })
  }

  try {
    const db = await baseDeDatos(mongodbUri)
    const ahora = new Date()
    await db.collection('contactos').insertOne({
      ...limpio,
      consentimiento: { aceptado: true, fecha: ahora },
      creado: ahora,
    })
  } catch (error) {
    console.error('No se pudo guardar el contacto:', (error as Error).name)
    throw createError({ statusCode: 502, message: 'No se pudo guardar el contacto' })
  }
  return { ok: true }
})
