import { MongoClient } from 'mongodb'

let conexion: Promise<MongoClient> | undefined

// Reutiliza la conexión entre invocaciones de la misma función.
export function baseDeDatos(uri: string) {
  conexion ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000, maxPoolSize: 5 })
    .connect()
    .catch((error) => {
      conexion = undefined
      throw error
    })
  return conexion.then((cliente) => cliente.db('marca_personal'))
}
