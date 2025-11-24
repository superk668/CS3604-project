const { updateSeatReservationStatus } = require('../../src/db/updateSeatReservationStatus')

describe('DB-UpdateSeatReservationStatus', () => {
  test('Given reservation success When updateSeatReservationStatus Then all subsegments updated atomically', async () => {
    const ok = await updateSeatReservationStatus({ trainNo: 'G108', carNo: 5, seatNo: '5A', from: '上海', to: '南京' })
    expect(ok).toBe(true)
  })
  test('Given a subsegment fails When updateSeatReservationStatus Then rollback and return false', async () => {
    const ok = await updateSeatReservationStatus({ trainNo: 'G108', carNo: 5, seatNo: '5A', from: '上海', to: '北京' })
    expect(ok).toBe(false)
  })
})
