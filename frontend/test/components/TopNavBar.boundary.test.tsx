import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { vi } from 'vitest'
import TopNavBar from '../../src/components/TopNavBar'

test('Given logged in When render TopNavBar Then shows username and avatar', () => {
  const onMy12306 = vi.fn()
  render(<TopNavBar isLoggedIn={true} username={'张三'} onNavigateHome={() => {}} onMy12306={onMy12306} onLogin={() => {}} onRegister={() => {}} onLogout={() => {}} />)
  expect(screen.getByText('张三')).toBeInTheDocument()
  expect(screen.queryByAltText('avatar')).toBeInTheDocument()
  fireEvent.click(screen.getByText('张三'))
  expect(onMy12306).toHaveBeenCalled()
})

test('Given very long username When render Then truncates display', () => {
  const longName = '这是一段非常非常非常非常非常长的用户名用于测试'
  render(<TopNavBar isLoggedIn={true} username={longName} onNavigateHome={() => {}} onMy12306={() => {}} onLogin={() => {}} onRegister={() => {}} onLogout={() => {}} />)
  const nameEl = screen.getByText(longName)
  expect(nameEl.textContent?.length).toBeLessThan(longName.length)
})

test('Given not logged in When render Then shows 登录 and 注册 and buttons clickable', () => {
  const onLogin = vi.fn()
  const onRegister = vi.fn()
  render(<TopNavBar isLoggedIn={false} username={null} onNavigateHome={() => {}} onMy12306={() => {}} onLogin={onLogin} onRegister={onRegister} onLogout={() => {}} />)
  fireEvent.click(screen.getByText('登录'))
  fireEvent.click(screen.getByText('注册'))
  expect(onLogin).toHaveBeenCalled()
  expect(onRegister).toHaveBeenCalled()
})

test('Given mobile viewport When render Then 登录/注册仍可见', () => {
  Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 375 })
  render(<TopNavBar isLoggedIn={false} username={null} onNavigateHome={() => {}} onMy12306={() => {}} onLogin={() => {}} onRegister={() => {}} onLogout={() => {}} />)
  expect(screen.getByText('登录')).toBeInTheDocument()
  expect(screen.getByText('注册')).toBeInTheDocument()
})

