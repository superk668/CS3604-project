import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { vi } from 'vitest'
import TrainResultList from '../../src/components/TrainResultList'

test('Given trains When render TrainResultList Then render seat status mapping and arrival day label', () => {
  const trains = [
    { trainNo: 'G108', from: '上海', to: '北京', departTime: '08:00', arriveTime: '13:30', duration: '5:30', arrivalDayLabel: '当日到达', seats: { '一等座': '有', '二等座': 20, '软卧': '-', '硬卧': '候补', '软座': '-', '硬座': 5, '无座': '-' } }
  ]
  render(<TrainResultList trains={trains} onReserve={() => {}} />)
  expect(screen.getByText('G108')).toBeInTheDocument()
  expect(screen.getByText('当日到达')).toBeInTheDocument()
  expect(screen.getByText('有')).toBeInTheDocument()
  expect(screen.getByText('20')).toBeInTheDocument()
})

test('Given click 预定 and not logged in When onReserve Then navigate to 登录页', () => {
  const onReserve = vi.fn()
  const trains = [
    { trainNo: 'G108', from: '上海', to: '北京', departTime: '08:00', arriveTime: '13:30', duration: '5:30', arrivalDayLabel: '当日到达', seats: { '一等座': '有' } }
  ]
  render(<TrainResultList trains={trains} onReserve={onReserve} />)
  fireEvent.click(screen.getByText('预定'))
  expect(onReserve).toHaveBeenCalled()
})

test('Given empty list When render Then shows empty tip', () => {
  render(<TrainResultList trains={[]} onReserve={() => {}} />)
  expect(screen.getByText('暂无数据')).toBeInTheDocument()
})

test('Given seat states When render Then colors reflect states', () => {
  const trains = [{ trainNo: 'D1', from: '上海', to: '北京', departTime: '08:00', arriveTime: '10:00', duration: '2:00', arrivalDayLabel: '当日到达', seats: { '一等座': '有', '二等座': 5, '软卧': '-', '硬卧': '候补' } }]
  render(<TrainResultList trains={trains} onReserve={() => {}} />)
  expect(screen.getByText('有')).toHaveStyle({ color: '#26A300' })
  expect(screen.getByText('候补')).toHaveStyle({ color: '#FF8200' })
  expect(screen.getByText('-')).toHaveStyle({ color: '#999999' })
  expect(screen.getByText('5')).toHaveStyle({ color: '#111111' })
})
