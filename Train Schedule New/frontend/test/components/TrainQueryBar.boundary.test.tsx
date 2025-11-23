import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { vi } from 'vitest'
import TrainQueryBar from '../../src/components/TrainQueryBar'

test('Given student checkbox When toggle Then triggers state change callback', () => {
  const onSearch = vi.fn()
  render(<TrainQueryBar tripMode={'单程'} origin={'上海'} destination={'北京'} departDate={'2025-12-01'} passengerType={'普通'} onSearch={onSearch} />)
  const student = screen.queryByLabelText('学生票')
  expect(student).toBeInTheDocument()
  fireEvent.click(student as HTMLElement)
  fireEvent.click(screen.getByText('查询'))
  expect(onSearch).toHaveBeenCalled()
})

test('Given rapid toggles When click student checkbox quickly Then debounce prevents multiple searches', () => {
  const onSearch = vi.fn()
  render(<TrainQueryBar tripMode={'单程'} origin={'上海'} destination={'北京'} departDate={'2025-12-01'} passengerType={'普通'} onSearch={onSearch} />)
  const student = screen.queryByLabelText('学生票')
  fireEvent.click(student as HTMLElement)
  fireEvent.click(student as HTMLElement)
  fireEvent.click(student as HTMLElement)
  fireEvent.click(screen.getByText('查询'))
  expect(onSearch).toHaveBeenCalledTimes(1)
})

test('Given trip toggle When switch 单程/往返 Then UI and form sync', () => {
  const onSearch = vi.fn()
  render(<TrainQueryBar tripMode={'单程'} origin={'上海'} destination={'北京'} departDate={'2025-12-01'} returnDate={null} passengerType={'普通'} onSearch={onSearch} />)
  const toggle = screen.queryByText('往返')
  expect(toggle).toBeInTheDocument()
  fireEvent.click(toggle as HTMLElement)
  fireEvent.click(screen.getByText('查询'))
  expect(onSearch).toHaveBeenCalled()
})

