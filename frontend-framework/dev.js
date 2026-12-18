import { createServer } from 'vite'
import { createApi } from './server.js'

const vite = await createServer()
createApi().listen(3000, '127.0.0.1', () => console.log('API http://127.0.0.1:3000/products'))
await vite.listen()
vite.printUrls()
