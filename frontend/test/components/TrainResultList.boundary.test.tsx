import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import TrainResultList from '../../src/components/TrainResultList'

test('Given empty results When render Then shows 暂无车次', () => {
  render(<TrainResultList trains={[]} onReserve={() => {}} />)
  expect(screen.getByText('暂无车次')).toBeInTheDocument()
})

test('Given null data When render Then component handles gracefully', () => {
  expect(() => render(<TrainResultList trains={null as any} onReserve={() => {}} />)).not.toThrow()
})

