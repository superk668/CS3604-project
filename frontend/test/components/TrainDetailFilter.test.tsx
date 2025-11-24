import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { vi } from 'vitest'
import TrainDetailFilter from '../../src/components/TrainDetailFilter'

test('Given today When render TrainDetailFilter Then shows 14-day date options', () => {
  render(
    <TrainDetailFilter availableOptions={{}} onFilterChange={() => {}} selectedDate={'2025-12-01'} selectedTrainTypes={[]} selectedDepartStations={[]} selectedArriveStations={[]} selectedSeatClasses={[]} selectedDepartTimeRange={'0:00-24:00'} />
  )
  expect(screen.getAllByText(/\d{4}-\d{2}-\d{2}/).length).toBeGreaterThanOrEqual(14)
})

test('Given change trainTypes When click filter Then results update instantly', () => {
  const onFilterChange = vi.fn()
  render(
    <TrainDetailFilter availableOptions={{ trainTypes: ['GC', 'D', 'Z'] }} onFilterChange={onFilterChange} selectedDate={'2025-12-01'} selectedTrainTypes={[]} selectedDepartStations={[]} selectedArriveStations={[]} selectedSeatClasses={[]} selectedDepartTimeRange={'0:00-24:00'} />
  )
  fireEvent.click(screen.getByText('GC'))
  expect(onFilterChange).toHaveBeenCalled()
})

test('Given click new date When select date Then departDate updates and results refresh', () => {
  const onFilterChange = vi.fn()
  render(
    <TrainDetailFilter availableOptions={{ dates: ['2025-12-01', '2025-12-02'] }} onFilterChange={onFilterChange} selectedDate={'2025-12-01'} selectedTrainTypes={[]} selectedDepartStations={[]} selectedArriveStations={[]} selectedSeatClasses={[]} selectedDepartTimeRange={'0:00-24:00'} />
  )
  fireEvent.click(screen.getByText('2025-12-02'))
  expect(onFilterChange).toHaveBeenCalled()
})

test('Given change depart time When select range Then results update instantly', () => {
  const onFilterChange = vi.fn()
  render(
    <TrainDetailFilter availableOptions={{ departTimeRange: ['0:00-6:00', '6:00-12:00'] }} onFilterChange={onFilterChange} selectedDate={'2025-12-01'} selectedTrainTypes={[]} selectedDepartStations={[]} selectedArriveStations={[]} selectedSeatClasses={[]} selectedDepartTimeRange={'0:00-24:00'} />
  )
  fireEvent.click(screen.getByText('6:00-12:00'))
  expect(onFilterChange).toHaveBeenCalled()
})
