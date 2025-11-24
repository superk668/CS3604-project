const { getStationsCatalog } = require('../../src/db/getStationsCatalog')

describe('DB-GetStationsCatalog', () => {
  test('Given empty input When getStationsCatalog Then return 6 groups', async () => {
    const res = await getStationsCatalog({ q: '' })
    expect(Object.keys(res.groups)).toEqual(['热门', 'ABCDE', 'FGHIJ', 'KLMNO', 'PQRST', 'UVWXYZ'])
  })

  test('Given keyword 上海 When getStationsCatalog Then matches contain 上海', async () => {
    const res = await getStationsCatalog({ q: '上海' })
    expect(res.matches).toEqual(expect.arrayContaining(['上海']))
  })
})
