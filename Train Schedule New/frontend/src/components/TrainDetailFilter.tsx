import React from 'react'
type Props = {
  availableOptions: any
  onFilterChange: (filters: any) => void
  selectedDate: string
  selectedTrainTypes: string[]
  selectedDepartStations: string[]
  selectedArriveStations: string[]
  selectedSeatClasses: string[]
  selectedDepartTimeRange: string
}
export default function TrainDetailFilter(props: Props) {
  const { availableOptions, onFilterChange, selectedDate } = props
  const dates: string[] = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(selectedDate)
    d.setDate(d.getDate() + i)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${dd}`
  })
  const trainTypes: string[] = availableOptions?.trainTypes || ['GC', 'D', 'Z']
  const timeRanges: string[] = availableOptions?.departTimeRange || ['0:00-24:00', '0:00-6:00', '6:00-12:00', '12:00-18:00', '18:00-24:00']
  return (
    <div className="filter-panel" role="region" aria-label="详细过滤">
      <div className="label">车次类型</div>
      <div className="group">
        {trainTypes.map(t => (
          <button className="btn" key={t} onClick={() => onFilterChange({ trainTypes: [t] })}>{t}</button>
        ))}
      </div>
      <div className="label">日期</div>
      <div className="group">
        {dates.map(d => (
          <button className={d === selectedDate ? 'btn active' : 'btn'} key={d} onClick={() => onFilterChange({ selectedDate: d })}>{d}</button>
        ))}
      </div>
      <div className="label">时间范围</div>
      <div className="group">
        {timeRanges.map(r => (
          <button className="btn" key={r} onClick={() => onFilterChange({ departTimeRange: r })}>{r}</button>
        ))}
      </div>
    </div>
  )
}
