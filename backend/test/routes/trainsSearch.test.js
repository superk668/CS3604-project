const request = require('supertest')
const app = require('../../src/app')

describe('API-GET-TrainsSearch', () => {
  test('Given missing origin When GET /api/trains/search Then 200 with empty trains', async () => {
    const res = await request(app).get('/api/trains/search').query({ destination: '北京', departDate: '2025-12-01' })
    expect(res.status).toBe(200)
    expect(res.body.trains).toEqual([])
  })

  test('Given complete info When GET /api/trains/search Then return trains with seat statuses', async () => {
    const res = await request(app).get('/api/trains/search').query({ origin: '上海', destination: '北京', departDate: '2025-12-01', tripMode: '单程', passengerType: '普通' })
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body.trains)).toBe(true)
    expect(res.body.trains[0]).toHaveProperty('trainNo')
    expect(res.body.trains[0]).toHaveProperty('seats')
    const seats = res.body.trains[0].seats
    expect(['-', '候补', '有'].includes(seats['一等座']) || typeof seats['一等座'] === 'number').toBe(true)
  })

  test('Given filter change When GET /api/trains/search with trainTypes Then results reflect filter instantly', async () => {
    const res1 = await request(app).get('/api/trains/search').query({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
    const res2 = await request(app).get('/api/trains/search').query({ origin: '上海', destination: '北京', departDate: '2025-12-01', trainTypes: ['GC'] })
    expect(res1.status).toBe(200)
    expect(res2.status).toBe(200)
    expect(res2.body.trains.length).toBeLessThanOrEqual(res1.body.trains.length)
  })

  test('Given server error When GET /api/trains/search Then 500 with error message', async () => {
    const res = await request(app).get('/api/trains/search').query({ origin: 'ERR', destination: 'ERR', departDate: 'ERR' })
    expect(res.status).toBe(500)
    expect(res.body.error).toBeDefined()
  })
})
