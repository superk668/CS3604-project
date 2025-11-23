import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import TopNavBar from '../../src/components/TopNavBar'
import { vi } from 'vitest'

test('Given not logged in When render TopNavBar Then shows 登录 注册 and 我的12306', () => {
  render(
    <TopNavBar isLoggedIn={false} username={null} onNavigateHome={() => {}} onMy12306={() => {}} onLogin={() => {}} onRegister={() => {}} onLogout={() => {}} />
  )
  expect(screen.getByText('我的12306')).toBeInTheDocument()
  expect(screen.getByText('登录')).toBeInTheDocument()
  expect(screen.getByText('注册')).toBeInTheDocument()
})

test('Given logged in When click 用户名 Then navigate to 个人中心首页', () => {
  const onMy12306 = vi.fn()
  render(
    <TopNavBar isLoggedIn={true} username={'张三'} onNavigateHome={() => {}} onMy12306={onMy12306} onLogin={() => {}} onRegister={() => {}} onLogout={() => {}} />
  )
  fireEvent.click(screen.getByText('张三'))
  expect(onMy12306).toHaveBeenCalled()
})

test('Given click 首页 When render TopNavBar Then navigate to 查询页', () => {
  const onNavigateHome = vi.fn()
  render(
    <TopNavBar isLoggedIn={false} username={null} onNavigateHome={onNavigateHome} onMy12306={() => {}} onLogin={() => {}} onRegister={() => {}} onLogout={() => {}} />
  )
  fireEvent.click(screen.getByText('首页'))
  expect(onNavigateHome).toHaveBeenCalled()
})

test('Given not logged in When click 我的12306 Then navigate to 登录页', () => {
  const onMy12306 = vi.fn()
  render(
    <TopNavBar isLoggedIn={false} username={null} onNavigateHome={() => {}} onMy12306={onMy12306} onLogin={() => {}} onRegister={() => {}} onLogout={() => {}} />
  )
  fireEvent.click(screen.getByText('我的12306'))
  expect(onMy12306).toHaveBeenCalled()
})

test('Given logged in When click 退出 Then navigate to 登录页', () => {
  const onLogout = vi.fn()
  render(
    <TopNavBar isLoggedIn={true} username={'张三'} onNavigateHome={() => {}} onMy12306={() => {}} onLogin={() => {}} onRegister={() => {}} onLogout={onLogout} />
  )
  fireEvent.click(screen.getByText('退出'))
  expect(onLogout).toHaveBeenCalled()
})
