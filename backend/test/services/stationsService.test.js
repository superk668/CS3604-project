const { getStations } = require('../../src/services/stationsService')

describe('Service stationsService.getStations', () => {
  test('Given q empty When getStations Then return grouped catalog', async () => {
    const res = await getStations('', true)
    expect(Object.keys(res.groups)).toEqual(['热门', 'ABCDE', 'FGHIJ', 'KLMNO', 'PQRST', 'UVWXYZ'])
  })

  test('Given q value When getStations Then matches includes keyword', async () => {
    const res = await getStations('上海', false)
    expect(res.matches).toEqual(expect.arrayContaining(['上海']))
  })
})
