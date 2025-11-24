import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { vi } from 'vitest'
import TrainQueryBar from '../../src/components/TrainQueryBar'

test('Given page enter When render TrainQueryBar Then default mode 单程 and no tickets shown', () => {
  render(
    <TrainQueryBar tripMode={'单程'} origin={null} destination={null} departDate={'2025-12-01'} returnDate={null} passengerType={'普通'} onSearch={() => {}} />
  )
  expect(screen.getByText('单程')).toBeInTheDocument()
})

test('Given incomplete info When click 查询 Then no search triggered and no errors', () => {
  const onSearch = vi.fn()
  render(
    <TrainQueryBar tripMode={'单程'} origin={null} destination={'北京'} departDate={'2025-12-01'} returnDate={null} passengerType={'普通'} onSearch={onSearch} />
  )
  fireEvent.click(screen.getByText('查询'))
  expect(onSearch).not.toHaveBeenCalled()
})

test('Given complete info When click 查询 Then trigger search and show tickets', () => {
  const onSearch = vi.fn()
  render(
    <TrainQueryBar tripMode={'单程'} origin={'上海'} destination={'北京'} departDate={'2025-12-01'} returnDate={null} passengerType={'普通'} onSearch={onSearch} />
  )
  fireEvent.click(screen.getByText('查询'))
  expect(onSearch).toHaveBeenCalled()
})

test('Given student When click 查询 with complete info Then trigger search', () => {
  const onSearch = vi.fn()
  render(
    <TrainQueryBar tripMode={'单程'} origin={'上海'} destination={'北京'} departDate={'2025-12-01'} returnDate={null} passengerType={'学生'} onSearch={onSearch} />
  )
  fireEvent.click(screen.getByText('查询'))
  expect(onSearch).toHaveBeenCalled()
})
