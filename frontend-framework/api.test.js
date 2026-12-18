import test from 'node:test'
import assert from 'node:assert/strict'
import axios from 'axios'
import { createApi } from './server.js'

test('Product CRUD and validation', async t => {
  const server = createApi({ products: [] }).listen(0, '127.0.0.1')
  await new Promise(resolve => server.once('listening', resolve))
  t.after(() => server.close())
  const client = axios.create({ baseURL: 'http://127.0.0.1:' + server.address().port, proxy: false })
  const product = { name:'Test', description:'Test', price:0.5, image:'https://picsum.photos/300' }
  const { data } = await client.post('/products', product)
  const url = '/products/' + data.id
  assert.deepEqual((await client.get('/products')).data, [data])
  assert.deepEqual((await client.get(url)).data, data)
  assert.equal((await client.put(url, {...product, name:'New'})).data.name, 'New')
  assert.equal((await client.patch(url, { price:23 })).data.name, 'New')
  assert.equal((await client.get(url)).data.price, 23)
  for (const change of [{price:0},{price:-1},{price:'3'},{name:1},{description:[]},{image:'abc'}])
    await assert.rejects(client.patch(url, change), e => e.response?.status === 422)
  const before = (await client.get(url)).data
  assert.equal((await client.head('/trash')).status, 200)
  const trashUrl = '/trash/' + data.id
  const missing = e => e.response?.status === 404
  await assert.rejects(client.delete(trashUrl), missing)
  await client.delete('/product/' + data.id)
  assert.deepEqual((await client.get('/products')).data, [])
  await assert.rejects(client.get(url), missing)
  await assert.rejects(client.put(url, product), missing)
  await assert.rejects(client.patch(url, {price:99}), missing)
  await assert.rejects(client.delete(url), missing)
  const [trashed] = (await client.get('/trash')).data
  assert.ok(Date.parse(trashed.deletedAt))
  assert.equal(trashed.id, data.id)
  const second = (await client.post('/products', product)).data
  assert.notEqual(second.id, data.id)
  await client.patch(trashUrl + '/restore')
  assert.deepEqual((await client.get(url)).data, before)
  assert.deepEqual((await client.get('/trash')).data, [])
  await client.delete(url)
  await client.delete(trashUrl)
  await assert.rejects(client.patch(trashUrl + '/restore'), missing)
  assert.deepEqual((await client.get('/trash')).data, [])
  assert.deepEqual((await client.get('/products')).data, [second])
})
