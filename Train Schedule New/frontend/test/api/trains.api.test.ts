import { vi } from 'vitest'
import client from '../../src/api/client'
import { apiSearchTrains } from '../../src/api/trains'

test('apiSearchTrains returns empty when missing params', async () => {
  const res = await apiSearchTrains({ origin: '', destination: '北京', departDate: '' })
  expect(res.trains).toEqual([])
})

test('apiSearchTrains success returns server data', async () => {
  vi.spyOn(client, 'get').mockResolvedValueOnce({ data: { trains: [{ trainNo: 'D1', from: '上海', to: '北京', departTime: '08:00', arriveTime: '10:00', duration: '2:00', arrivalDayLabel: '当日到达', seats: { 一等座: '有' } }], metadata: { availableTrainTypes: ['GC', 'D', 'Z'] } } })
  const res = await apiSearchTrains({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
  expect(res.trains[0].trainNo).toBe('D1')
})

test('apiSearchTrains fallback returns default trains when error', async () => {
  vi.spyOn(client, 'get').mockRejectedValueOnce(new Error('network'))
  const res = await apiSearchTrains({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
  expect(res.trains.length).toBeGreaterThan(0)
})

test('apiSearchTrains handles 500 server error with fallback', async () => {
  vi.spyOn(client, 'get').mockRejectedValueOnce({ response: { status: 500 } } as any)
  const res = await apiSearchTrains({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
  expect(res.trains.length).toBeGreaterThan(0)
})

test('apiSearchTrains handles 400 client error with fallback', async () => {
  vi.spyOn(client, 'get').mockRejectedValueOnce({ response: { status: 400 } } as any)
  const res = await apiSearchTrains({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
  expect(res.trains.length).toBeGreaterThan(0)
})

test('apiSearchTrains boundary: origin missing returns empty', async () => {
  const res = await apiSearchTrains({ destination: '北京', departDate: '2025-12-01' })
  expect(res.trains).toEqual([])
})

test('apiSearchTrains boundary: invalid types are tolerated', async () => {
  const res1 = await apiSearchTrains({ origin: 1 as any, destination: '北京', departDate: '2025-12-01' })
  expect(Array.isArray(res1.trains)).toBe(true)
  const res2 = await apiSearchTrains({ origin: '上海', destination: {} as any, departDate: '2025-12-01' })
  expect(Array.isArray(res2.trains)).toBe(true)
  const res3 = await apiSearchTrains({ origin: '上海', destination: '北京', departDate: null as any })
  expect(Array.isArray(res3.trains)).toBe(true)
})
