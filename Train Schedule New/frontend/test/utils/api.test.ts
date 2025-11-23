import { getStations, getAuthSession, searchTrains } from '../../src/utils/api'
import client from '../../src/api/client'
import { vi } from 'vitest'

afterEach(() => {
  vi.restoreAllMocks()
})

test('Given GET stations When getStations Then return groups and matches shape', async () => {
  const res: any = await getStations({ q: '', grouped: true })
  expect(Object.keys(res.groups)).toEqual(['热门', 'ABCDE', 'FGHIJ', 'KLMNO', 'PQRST', 'UVWXYZ'])
})

test('Given session When getAuthSession Then return isLoggedIn and username', async () => {
  const s: any = await getAuthSession()
  expect(typeof s.isLoggedIn).toBe('boolean')
  expect('username' in s).toBe(true)
})

test('Given session success When getAuthSession Then return true and username', async () => {
  vi.spyOn(client, 'get').mockResolvedValueOnce({ data: { isLoggedIn: true, username: '张三' } })
  const s: any = await getAuthSession()
  expect(s.isLoggedIn).toBe(true)
  expect(s.username).toBe('张三')
})

test('Given search When searchTrains Then return trains list and metadata', async () => {
  const res: any = await searchTrains({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
  expect(Array.isArray(res.trains)).toBe(true)
  expect(Array.isArray(res.metadata.availableDepartStations)).toBe(true)
})

test('Given backend success When searchTrains Then return server data', async () => {
  vi.spyOn(client, 'get').mockResolvedValueOnce({ data: { trains: [{ trainNo: 'D1', from: '上海', to: '北京', departTime: '07:00', arriveTime: '15:00', duration: '8:00', arrivalDayLabel: '当日到达', seats: { 一等座: '有' } }], metadata: { availableDepartStations: ['上海'], availableArriveStations: ['北京'], availableTrainTypes: ['GC', 'D', 'Z'] } } })
  const res: any = await searchTrains({ origin: '上海', destination: '北京', departDate: '2025-12-01' })
  expect(res.trains[0].trainNo).toBe('D1')
  expect(res.metadata.availableTrainTypes).toContain('D')
})

test('Given backend success When getStations Then return server groups', async () => {
  vi.spyOn(client, 'get').mockResolvedValueOnce({ data: { groups: { 热门: ['北京'], ABCDE: [], FGHIJ: [], KLMNO: [], PQRST: [], UVWXYZ: [] }, matches: [] } })
  const res: any = await getStations({ grouped: true })
  expect(Object.keys(res.groups)).toEqual(['热门', 'ABCDE', 'FGHIJ', 'KLMNO', 'PQRST', 'UVWXYZ'])
  expect(res.groups.热门).toEqual(['北京'])
})
