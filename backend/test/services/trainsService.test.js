const { searchTrains } = require('../../src/services/trainsService')

describe('Service trainsService.searchTrains', () => {
  test('Given incomplete info When searchTrains Then return empty list', async () => {
    const res = await searchTrains({ origin: null, destination: '北京', departDate: '2025-12-01' })
    expect(res.trains).toEqual([])
  })

  test('Given complete info When searchTrains Then include seats with correct status mapping', async () => {
    const res = await searchTrains({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
    expect(Array.isArray(res.trains)).toBe(true)
    expect(res.trains[0]).toHaveProperty('seats')
    const v = res.trains[0].seats['一等座']
    expect(['-', '候补', '有'].includes(v) || typeof v === 'number').toBe(true)
  })

  test('Given boundary availability 20 When searchTrains Then seat shows numeric 20', async () => {
    const res = await searchTrains({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
    expect(res.trains.some(t => t.seats['二等座'] === 20)).toBe(true)
  })
})
