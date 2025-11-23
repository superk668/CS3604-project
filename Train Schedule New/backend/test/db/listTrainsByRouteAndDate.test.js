const { listTrainsByRouteAndDate } = require('../../src/db/listTrainsByRouteAndDate')

describe('DB-ListTrainsByRouteAndDate', () => {
  test('Given valid SH-BJ and date When listTrainsByRouteAndDate Then include basic fields', async () => {
    const res = await listTrainsByRouteAndDate({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
    expect(Array.isArray(res)).toBe(true)
    expect(res[0]).toMatchObject({ trainNo: expect.any(String), from: '上海', to: '北京' })
  })

  test('Given no data When listTrainsByRouteAndDate Then return empty array', async () => {
    const res = await listTrainsByRouteAndDate({ origin: '不存在', destination: '不存在', departDate: '2025-12-01' })
    expect(res).toEqual([])
  })
})
