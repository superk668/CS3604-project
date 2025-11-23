import React from 'react'
type SeatState = string | number
type Train = {
  trainNo: string
  from: string
  to: string
  departTime: string
  arriveTime: string
  duration: string
  arrivalDayLabel: string
  seats: Record<string, SeatState>
}
type Props = {
  trains: Train[] | null | undefined
  onReserve: (train: Train) => void
}
export default function TrainResultList(props: Props) {
  const { trains, onReserve } = props
  const list: Train[] = Array.isArray(trains) ? trains : []
  const seatStyle = (v: SeatState) => {
    if (v === '有') return { color: '#26A300' }
    if (v === '候补') return { color: '#FF8200' }
    if (v === '无' || v === '-' || v === '--') return { color: '#999999' }
    if (typeof v === 'number') return { color: '#111111' }
    return { color: '#111111' }
  }
  return (
    <div className="result-grid" role="table" aria-label="车次列表">
      {list.length === 0 && (
        <div className="grid-row" role="row">
          <div role="cell"><span>暂无数据</span><span>暂无车次</span></div>
        </div>
      )}
      {list.map(t => (
        <div className="grid-row" role="row" key={t.trainNo}>
          <div className="train-no" role="cell">{t.trainNo}</div>
          <div className="station-col" role="cell">
            <div>{t.from}</div>
            <div>{t.to}</div>
          </div>
          <div className="time-col" role="cell">
            <div className="t">{t.departTime}</div>
            <div className="t">{t.arriveTime}</div>
          </div>
          <div className="duration-col" role="cell">
            <div>{t.duration}</div>
            <div>{t.arrivalDayLabel}</div>
          </div>
          <div className="seats-col" role="cell">
            {Object.entries(t.seats).map(([k, v]) => (
              <span className="seat" key={k} style={seatStyle(v)}>{typeof v === 'number' ? String(v) : v}</span>
            ))}
          </div>
          <button className="reserve-btn" onClick={() => onReserve(t)}>预定</button>
        </div>
      ))}
    </div>
  )
}
