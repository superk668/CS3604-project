import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import FooterNavBar from '../../src/components/FooterNavBar'
import { vi } from 'vitest'

test('Given page When render FooterNavBar Then shows logos and social links', () => {
  render(<FooterNavBar onLinkClick={() => {}} />)
  expect(screen.getByAltText('中国铁路')).toBeInTheDocument()
  expect(screen.getByText('中国铁路官方微信')).toBeInTheDocument()
  expect(screen.getByText('中国铁路官方微博')).toBeInTheDocument()
  expect(screen.getByText('12306 公众号')).toBeInTheDocument()
})

test('Given clicks When click social links Then onLinkClick called with id', () => {
  const onLinkClick = vi.fn()
  render(<FooterNavBar onLinkClick={onLinkClick} />)
  fireEvent.click(screen.getByText('中国铁路官方微信'))
  fireEvent.click(screen.getByText('中国铁路官方微博'))
  fireEvent.click(screen.getByText('12306 公众号'))
  expect(onLinkClick).toHaveBeenCalledWith('weixin')
  expect(onLinkClick).toHaveBeenCalledWith('weibo')
  expect(onLinkClick).toHaveBeenCalledWith('12306')
})
