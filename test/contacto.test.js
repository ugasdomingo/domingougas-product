import test from 'node:test'
import assert from 'node:assert/strict'
import { validarContacto } from '../shared/contacto.js'

const bueno = { nombre: ' Ana ', telefono: '+52 55 1234 5678', mensaje: '', consentimiento: true }

test('acepta un contacto correcto y recorta espacios', () => {
  const r = validarContacto(bueno)
  assert.equal(r.valido, true)
  assert.equal(r.limpio.nombre, 'Ana')
})

test('exige nombre, teléfono y consentimiento', () => {
  assert.deepEqual(Object.keys(validarContacto({}).errores), ['nombre', 'telefono', 'consentimiento'])
  assert.deepEqual(Object.keys(validarContacto(null).errores), ['nombre', 'telefono', 'consentimiento'])
})

test('rechaza teléfonos imposibles', () => {
  for (const telefono of ['123', 'hola12345678', '1'.repeat(16)]) {
    assert.ok(validarContacto({ ...bueno, telefono }).errores.telefono, telefono)
  }
})

test('no deja pasar objetos en lugar de texto', () => {
  assert.ok(validarContacto({ ...bueno, nombre: { $ne: 1 } }).errores.nombre)
  assert.ok(validarContacto({ ...bueno, consentimiento: 'true' }).errores.consentimiento)
})

test('limita la longitud del mensaje', () => {
  assert.ok(validarContacto({ ...bueno, mensaje: 'a'.repeat(1501) }).errores.mensaje)
})
