import React from 'react'
type Props = {
  onLinkClick: (id: string) => void
}
export default function FooterNavBar(props: Props) {
  const { onLinkClick } = props
  return (
    <div className="footer" role="contentinfo" aria-label="底部导航">
      <img alt="中国铁路" src="" />
      <div>
        <span onClick={() => onLinkClick('weixin')}>中国铁路官方微信</span>
        <span onClick={() => onLinkClick('weibo')}>中国铁路官方微博</span>
        <span onClick={() => onLinkClick('12306')}>12306 公众号</span>
      </div>
    </div>
  )
}
