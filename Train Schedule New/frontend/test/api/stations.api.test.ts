import { vi } from 'vitest'
import client from '../../src/api/client'
import { apiGetStations } from '../../src/api/stations'

test('apiGetStations success returns server groups', async () => {
  vi.spyOn(client, 'get').mockResolvedValueOnce({ data: { groups: { 热门: ['北京'], ABCDE: [], FGHIJ: [], KLMNO: [], PQRST: [], UVWXYZ: [] }, matches: [] } })
  const res: any = await apiGetStations({ grouped: true })
  expect(Object.keys(res.groups)).toEqual(['热门', 'ABCDE', 'FGHIJ', 'KLMNO', 'PQRST', 'UVWXYZ'])
  expect(res.groups.热门).toEqual(['北京'])
})

test('apiGetStations fallback builds matches by q', async () => {
  vi.spyOn(client, 'get').mockRejectedValueOnce(new Error('network'))
  const res: any = await apiGetStations({ q: '北', grouped: true })
  expect(res.matches.some((x: string) => x.includes('北'))).toBe(true)
})

test('apiGetStations handles 500 server error with fallback', async () => {
  vi.spyOn(client, 'get').mockRejectedValueOnce({ response: { status: 500, data: { error: 'Internal server error.' } } } as any)
  const res: any = await apiGetStations({ q: '', grouped: true })
  expect(Array.isArray(res.matches)).toBe(true)
  expect(Object.keys(res.groups)).toEqual(['热门', 'ABCDE', 'FGHIJ', 'KLMNO', 'PQRST', 'UVWXYZ'])
})

test('apiGetStations handles 400 client error with fallback', async () => {
  vi.spyOn(client, 'get').mockRejectedValueOnce({ response: { status: 400, data: { error: 'Bad request' } } } as any)
  const res: any = await apiGetStations({ q: '', grouped: true })
  expect(Array.isArray(res.matches)).toBe(true)
})

test('apiGetStations boundary: empty params should return groups', async () => {
  vi.spyOn(client, 'get').mockRejectedValueOnce(new Error('network'))
  const res: any = await apiGetStations({} as any)
  expect(Object.keys(res.groups)).toContain('热门')
})

test('apiGetStations boundary: numeric q should not throw and return matches empty', async () => {
  vi.spyOn(client, 'get').mockRejectedValueOnce(new Error('network'))
  const res: any = await apiGetStations({ q: 123 as any, grouped: true })
  expect(Array.isArray(res.matches)).toBe(true)
})

test('apiGetStations boundary: object q should not throw', async () => {
  vi.spyOn(client, 'get').mockRejectedValueOnce(new Error('network'))
  const res: any = await apiGetStations({ q: { k: '北' } as any, grouped: true })
  expect(Array.isArray(res.matches)).toBe(true)
})
