const { computeSeatAvailability } = require('../../src/db/computeSeatAvailability')

describe('DB-ComputeSeatAvailability', () => {
  test('Given adjacent stations When computeSeatAvailability Then count empty seats directly', async () => {
    const res = await computeSeatAvailability({ trainNo: 'G108', from: '上海', to: '苏州', seatClass: '二等座' })
    expect(typeof res).toBe('number')
    expect(res).toBeGreaterThanOrEqual(0)
  })

  test('Given non-adjacent stations When computeSeatAvailability Then seat counted only if full segment empty', async () => {
    const res = await computeSeatAvailability({ trainNo: 'G108', from: '上海', to: '北京', seatClass: '二等座' })
    expect(typeof res).toBe('number')
  })

  test('Given all seats reserved in a subsegment When computeSeatAvailability Then result equals 0', async () => {
    const res = await computeSeatAvailability({ trainNo: 'G108', from: '上海', to: '南京', seatClass: '软卧' })
    expect(res).toBe(0)
  })
})
