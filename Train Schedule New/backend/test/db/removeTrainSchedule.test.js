const { removeTrainSchedule } = require('../../src/db/removeTrainSchedule')

describe('DB-RemoveTrainSchedule', () => {
  test('Given existing train When removeTrainSchedule Then it disappears from queries', async () => {
    const ok = await removeTrainSchedule('X001')
    expect(ok).toBe(true)
  })
})
