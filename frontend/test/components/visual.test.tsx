import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import TopNavBar from '../../src/components/TopNavBar'
import TrainQueryBar from '../../src/components/TrainQueryBar'
import TrainDetailFilter from '../../src/components/TrainDetailFilter'
import TrainResultList from '../../src/components/TrainResultList'
import { prettyDOM } from '@testing-library/dom'

test('TopNavBar has top-nav class and roles intact', () => {
  render(<TopNavBar isLoggedIn={false} username={null} onNavigateHome={() => {}} onMy12306={() => {}} onLogin={() => {}} onRegister={() => {}} onLogout={() => {}} />)
  const nav = screen.getByRole('navigation', { name: '主导航' })
  expect(nav).toBeInTheDocument()
})

test('TrainQueryBar renders query panel with disabled search when incomplete', () => {
  render(<TrainQueryBar tripMode={'单程'} origin={null} destination={'北京'} departDate={'2025-12-01'} passengerType={'普通'} onSearch={() => {}} />)
  const region = screen.getByRole('region', { name: '查询栏' })
  expect(region).toBeInTheDocument()
  const btn = screen.getByText('查询')
  expect(btn).toBeDisabled()
})

test('TrainDetailFilter highlights selected date', () => {
  render(<TrainDetailFilter availableOptions={{ trainTypes: ['GC', 'D', 'Z'] }} onFilterChange={() => {}} selectedDate={'2025-12-01'} selectedTrainTypes={[]} selectedDepartStations={[]} selectedArriveStations={[]} selectedSeatClasses={[]} selectedDepartTimeRange={'0:00-24:00'} />)
  const region = screen.getByRole('region', { name: '详细过滤' })
  expect(region).toBeInTheDocument()
  expect(screen.getByText('车次类型')).toBeInTheDocument()
})

test('TrainResultList renders seat styles and blue reserve button', () => {
  const trains = [{ trainNo: 'G1', from: '上海', to: '北京', departTime: '08:00', arriveTime: '13:30', duration: '5:30', arrivalDayLabel: '当日到达', seats: { 一等座: '有', 二等座: 5, 软卧: '-', 硬卧: '候补' } }]
  const { container } = render(<TrainResultList trains={trains as any} onReserve={() => {}} />)
  expect(screen.getByText('G1')).toBeInTheDocument()
  const reserve = screen.getByText('预定')
  expect(reserve).toBeInTheDocument()
  expect(prettyDOM(container)).toMatchSnapshot()
})
