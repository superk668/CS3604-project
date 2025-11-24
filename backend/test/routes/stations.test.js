const request = require('supertest')
const app = require('../../src/app')

describe('API-GET-Stations', () => {
  test('Given q is empty When GET /api/stations Then return grouped station catalog', async () => {
    const res = await request(app).get('/api/stations')
    expect(res.status).toBe(200)
    expect(res.body.groups).toBeDefined()
    expect(Object.keys(res.body.groups)).toEqual(['热门', 'ABCDE', 'FGHIJ', 'KLMNO', 'PQRST', 'UVWXYZ'])
  })

  test('Given q has value When GET /api/stations?q=上海 Then return matches including 上海', async () => {
    const res = await request(app).get('/api/stations').query({ q: '上海' })
    expect(res.status).toBe(200)
    expect(res.body.matches).toBeDefined()
    expect(res.body.matches).toEqual(expect.arrayContaining(['上海']))
  })

  test('Given grouped=true When GET /api/stations Then include groups key', async () => {
    const res = await request(app).get('/api/stations').query({ grouped: true })
    expect(res.status).toBe(200)
    expect(res.body.groups).toBeDefined()
  })

  test('Given internal error When GET /api/stations Then 500', async () => {
    const res = await request(app).get('/api/stations').query({ q: 'ERR_TRIGGER' })
    expect(res.status).toBe(500)
  })
})
