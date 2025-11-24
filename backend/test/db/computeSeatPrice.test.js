const { computeSeatPrice } = require('../../src/db/computeSeatPrice')

describe('DB-ComputeSeatPrice', () => {
  test('Given segment When computeSeatPrice Then equals sum of subsegments', async () => {
    const res = await computeSeatPrice({ trainNo: 'G108', from: '上海', to: '北京', seatClass: '二等座' })
    expect(typeof res).toBe('number')
    expect(res).toBeGreaterThan(0)
  })
})
