import client from '../../src/api/client'

test('client has baseURL and request interceptor sets Authorization', async () => {
  const base = client.defaults.baseURL
  expect(typeof base).toBe('string')
  const handler = (client.interceptors.request as any).handlers[0].fulfilled
  const cfg = { headers: {} } as any
  localStorage.setItem('token', 'abc')
  const out = handler(cfg)
  expect(out.headers.Authorization).toBe('Bearer abc')
  expect(out.headers['Content-Type']).toBe('application/json')
})

test('client response interceptor rejects error', async () => {
  const rejected = (client.interceptors.response as any).handlers[0].rejected
  await expect(rejected(new Error('bad'))).rejects.toBeInstanceOf(Error)
})

test('client rejects timeout error', async () => {
  const rejected = (client.interceptors.response as any).handlers[0].rejected
  const error: any = new Error('timeout')
  error.code = 'ECONNABORTED'
  await expect(rejected(error)).rejects.toBeInstanceOf(Error)
})

test('client rejects 403/500 error', async () => {
  const rejected = (client.interceptors.response as any).handlers[0].rejected
  const e403: any = { response: { status: 403 } }
  await expect(rejected(e403)).rejects.toBeDefined()
  const e500: any = { response: { status: 500 } }
  await expect(rejected(e500)).rejects.toBeDefined()
})

test('client request interceptor without token does not set Authorization', () => {
  const handler = (client.interceptors.request as any).handlers[0].fulfilled
  const cfg = { headers: {} } as any
  localStorage.removeItem('token')
  const out = handler(cfg)
  expect(out.headers.Authorization).toBeUndefined()
  expect(out.headers['Content-Type']).toBe('application/json')
})

test('client response interceptor fulfilled returns same response', () => {
  const fulfilled = (client.interceptors.response as any).handlers[0].fulfilled
  const res = { data: { ok: true } }
  expect(fulfilled(res)).toBe(res)
})
