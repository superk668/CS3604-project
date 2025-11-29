import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PassengerList from '../../src/components/PassengerList'

test('Given 列表包含本人与其他乘车人 When 渲染 Then 第一行本人无删除修改按钮且列表不为空', async () => {
  const passengers = [
    { id: 'self', name: '本人', isSelf: true },
    { id: 'p1', name: '张三' },
  ]
  render(
    <PassengerList
      passengers={passengers}
      onAdd={() => {}}
      onEdit={() => {}}
      onDelete={() => {}}
      onBatchDelete={() => {}}
    />
  )
  const firstRow = screen.getByText('本人')
  expect(firstRow).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: '删除' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: '修改' })).not.toBeInTheDocument()
})

test('Given 未勾选乘车人 When 点击批量删除 Then 弹窗显示请先选择联系人', async () => {
  const user = userEvent.setup()
  render(
    <PassengerList
      passengers={[]}
      onAdd={() => {}}
      onEdit={() => {}}
      onDelete={() => {}}
      onBatchDelete={() => {}}
    />
  )
  const btn = screen.getByRole('button', { name: '批量删除' })
  await user.click(btn)
  expect(screen.getByText('请先选择联系人')).toBeInTheDocument()
})

test('Given 列表行 When 渲染 Then 勾选框位于序号列且表头无勾选框', () => {
  const passengers = [{ id: 'p1', name: '张三' }]
  render(
    <PassengerList
      passengers={passengers}
      onAdd={() => {}}
      onEdit={() => {}}
      onDelete={() => {}}
      onBatchDelete={() => {}}
    />
  )
  expect(screen.queryByTestId('header-checkbox')).toBeNull()
  expect(screen.getByTestId('row-1-checkbox')).toBeInTheDocument()
})
