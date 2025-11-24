import React, { useState } from 'react'
type Props = {
  tripMode: '单程' | '往返'
  origin: string | null
  destination: string | null
  departDate: string
  returnDate?: string | null
  passengerType: '普通' | '学生'
  onSearch: () => void
  showAdvanced?: boolean
}
export default function TrainQueryBar(props: Props) {
  const { tripMode, origin, destination, departDate, onSearch, showAdvanced = true } = props
  const [mode, setMode] = useState(tripMode)
  const canSearch = Boolean(origin && destination && departDate)
  return (
    <div className="query-panel" role="region" aria-label="查询栏">
      {showAdvanced && (
        <>
          <div className="mode">
            <button className="mode-btn">单程</button>
            <button className="mode-btn" onClick={() => setMode('往返')}>往返</button>
          </div>
          <input type="checkbox" aria-label="学生票" />
        </>
      )}
      {!showAdvanced && <div className="mode">{tripMode}</div>}
      <button className="search-btn" disabled={!canSearch} onClick={() => { if (canSearch) onSearch() }}>查询</button>
    </div>
  )
}
