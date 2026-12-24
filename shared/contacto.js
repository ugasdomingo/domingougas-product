// Reglas del formulario de contacto. Las usan el navegador y el servidor.
export const LIMITES = { nombre: 80, telefono: 24, mensaje: 1500 }

const texto = (valor) => (typeof valor === 'string' ? valor.trim() : '')

export function validarContacto(datos) {
  const limpio = {
    nombre: texto(datos?.nombre),
    telefono: texto(datos?.telefono),
    mensaje: texto(datos?.mensaje),
  }
  const errores = {}

  if (!limpio.nombre) errores.nombre = 'Escribe tu nombre.'
  else if (limpio.nombre.length > LIMITES.nombre) errores.nombre = `Usa ${LIMITES.nombre} caracteres como máximo.`

  const cifras = limpio.telefono.replace(/\D/g, '')
  if (!limpio.telefono) errores.telefono = 'Escribe tu teléfono.'
  else if (!/^[+\d][\d\s().-]*$/.test(limpio.telefono) || cifras.length < 8 || cifras.length > 15) {
    errores.telefono = 'Revisa el número. Si no es de España, añade el prefijo, por ejemplo +52.'
  }

  if (limpio.mensaje.length > LIMITES.mensaje) errores.mensaje = `Usa ${LIMITES.mensaje} caracteres como máximo.`
  if (datos?.consentimiento !== true) errores.consentimiento = 'Marca la casilla para que pueda llamarte.'

  return { limpio, errores, valido: Object.keys(errores).length === 0 }
}
