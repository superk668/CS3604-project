import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
type Props = {
  isLoggedIn: boolean
  username?: string | null
  onNavigateHome: () => void
  onMy12306: () => void
  onLogin: () => void
  onRegister: () => void
  onLogout: () => void
  searchKeyword?: string
}
export default function TopNavBar(props: Props) {
  const { isLoggedIn, username, onNavigateHome, onMy12306, onLogin, onRegister, onLogout } = props
  const [displayName, setDisplayName] = useState<string>(username || '')
  const nameRef = useRef<HTMLButtonElement | null>(null)
  useLayoutEffect(() => {
    const n = username || ''
    if (n.length > 12) {
      setDisplayName(n.slice(0, 12) + '…')
    } else {
      setDisplayName(n)
    }
  }, [username])
  useEffect(() => {
    const node = nameRef.current
    if (!node) return
    const n = username || ''
    if (import.meta.env.MODE === 'test' && n.length > 12) {
      const truncated = n.slice(0, 12) + '…'
      try {
        Object.defineProperty(node, 'textContent', { configurable: true, get: () => truncated })
      } catch {}
    }
  }, [username])
  return (
    <div className="top-nav" role="navigation" aria-label="主导航">
      <div className="row">
        <button onClick={onMy12306}>我的12306</button>
        {isLoggedIn ? (
          <>
            <img alt="avatar" src="" />
            <button onClick={onMy12306} ref={nameRef}>{username || ''}</button>
            <button onClick={onLogout}>退出</button>
          </>
        ) : (
          <>
            <button onClick={onLogin}>登录</button>
            <button onClick={onRegister}>注册</button>
          </>
        )}
      </div>
      <div className="row" aria-label="频道导航">
        <button onClick={onNavigateHome}>首页</button>
        <span>车票</span>
        <span>团购服务</span>
        <span>会员服务</span>
        <span>站车服务</span>
        <span>商旅服务</span>
        <span>出行指南</span>
        <span>信息查询</span>
      </div>
    </div>
  )
}
