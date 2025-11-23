import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { vi } from 'vitest'
import TrainListPage from '../../src/pages/TrainListPage'
import * as api from '../../src/utils/api'

test('Given enter page When render TrainListPage Then shows top, query, detail, result, footer sections', () => {
  render(<TrainListPage />)
  expect(screen.getByText('我的12306')).toBeInTheDocument()
  expect(screen.getByText('查询')).toBeInTheDocument()
  expect(screen.getByText('车次类型')).toBeInTheDocument()
  expect(screen.getByText('预定')).toBeInTheDocument()
})

test('Given initial load When component mount Then calls fetchDefaultStations and shows loading then updates', async () => {
  const spy = vi.spyOn(api, 'getStations').mockResolvedValueOnce({ groups: { 热门: [], ABCDE: [], FGHIJ: [], KLMNO: [], PQRST: [], UVWXYZ: [] }, matches: [] })
  render(<TrainListPage />)
  expect(spy).toHaveBeenCalled()
  expect(spy.mock.calls[0][0]).toEqual({ q: '', grouped: true })
  expect(screen.getByText('加载中...')).toBeInTheDocument()
})

test('Given origin 北京 and destination 上海 When click 查询 Then call searchTrains and update list', async () => {
  const s = vi.spyOn(api, 'searchTrains').mockResolvedValueOnce({ trains: [{ trainNo: 'D1', from: '北京', to: '上海', departTime: '08:00', arriveTime: '12:00', duration: '4:00', arrivalDayLabel: '当日到达', seats: { 一等座: '有' } }], metadata: { availableTrainTypes: ['GC', 'D', 'Z'] } })
  render(<TrainListPage />)
  fireEvent.click(screen.getByText('查询'))
  expect(s).toHaveBeenCalled()
  const args = s.mock.calls[0][0]
  expect(args.origin).toBe('北京')
  expect(args.destination).toBe('上海')
  expect(args.departDate).toMatch(/\d{4}-\d{2}-\d{2}/)
  expect(await screen.findByText('D1')).toBeInTheDocument()
})

test('Given list loaded When select GC filter Then only G/C trains remain and count updates', async () => {
  const s = vi.spyOn(api, 'searchTrains').mockResolvedValueOnce({ trains: [{ trainNo: 'G1', from: '北京', to: '上海', departTime: '08:00', arriveTime: '12:00', duration: '4:00', arrivalDayLabel: '当日到达', seats: { 一等座: '有' } }, { trainNo: 'Z2', from: '北京', to: '上海', departTime: '09:00', arriveTime: '15:00', duration: '6:00', arrivalDayLabel: '当日到达', seats: { 一等座: '有' } }], metadata: { availableTrainTypes: ['GC', 'D', 'Z'] } })
  render(<TrainListPage />)
  fireEvent.click(screen.getByText('查询'))
  expect(s).toHaveBeenCalled()
  fireEvent.click(screen.getByText('GC'))
  const s2 = vi.spyOn(api, 'searchTrains').mockResolvedValueOnce({ trains: [{ trainNo: 'G1', from: '北京', to: '上海', departTime: '08:00', arriveTime: '12:00', duration: '4:00', arrivalDayLabel: '当日到达', seats: { 一等座: '有' } }], metadata: { availableTrainTypes: ['GC', 'D', 'Z'] } })
  expect(s2).toHaveBeenCalledTimes(1)
  const rows = screen.getAllByText('预定')
  expect(rows.length).toBe(1)
})

test('Given API error When load or search Then show error and allow retry while UI stays operable', async () => {
  vi.spyOn(api, 'searchTrains').mockRejectedValueOnce(new Error('server error'))
  render(<TrainListPage />)
  fireEvent.click(screen.getByText('查询'))
  expect(await screen.findByText('请求失败')).toBeInTheDocument()
  expect(screen.getByText('重试')).toBeInTheDocument()
  fireEvent.click(screen.getByText('重试'))
  expect(screen.getByText('查询')).toBeEnabled()
})

test('Given structure When render Then snapshot is stable', () => {
  const { container } = render(<TrainListPage />)
  expect(container).toMatchSnapshot()
})

test('Given props When render Then selectedDate button is active', () => {
  render(<TrainListPage />)
  const btn = screen.getByText('2025-12-01')
  expect(btn).toHaveClass('active')
})
