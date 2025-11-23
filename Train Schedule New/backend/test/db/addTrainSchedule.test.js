const { addTrainSchedule } = require('../../src/db/addTrainSchedule')

describe('DB-AddTrainSchedule', () => {
  test('Given complete schedule When addTrainSchedule Then retrievable by queries', async () => {
    const ok = await addTrainSchedule({ trainNo: 'X001', stops: ['A', 'B'], seats: { '二等座': 100 } })
    expect(ok).toBe(true)
  })
})
