import { render, screen } from '@testing-library/react'
import PassengerDetail from '../../src/pages/PassengerDetail'

test('Given 打开乘车人详情页 When 渲染 Then 显示基本信息联系方式附加信息三段标题', () => {
  render(<PassengerDetail />)
  expect(screen.getByText('基本信息')).toBeInTheDocument()
  expect(
    screen.getByText('联系方式（请提供乘车人真实有效的联系方式）')
  ).toBeInTheDocument()
  expect(screen.getByText('附加信息')).toBeInTheDocument()
})

test('Given 国家码下拉框 When 展示 Then 选项仅含+86 +852 +853 +886', () => {
  render(<PassengerDetail />)
  const select = screen.getByLabelText('国家/地区') as HTMLSelectElement
  const options = Array.from(select.querySelectorAll('option')).map(
    (o) => o.textContent
  )
  expect(options).toEqual(['+86', '+852', '+853', '+886'])
})

test('Given 证件号与手机号 When 展示 Then 使用掩码规则', () => {
  render(<PassengerDetail />)
  expect(screen.getByTestId('masked-id').textContent).toMatch(
    /^[^*]{4}\*+[^*]{3}$/
  )
  expect(screen.getByTestId('masked-phone').textContent).toMatch(
    /^\d{3}\*{4}\d{4}$/
  )
})