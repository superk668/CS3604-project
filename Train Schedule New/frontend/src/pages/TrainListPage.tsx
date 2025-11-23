import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import TopNavBar from '../components/TopNavBar'
import TrainQueryBar from '../components/TrainQueryBar'
import TrainDetailFilter from '../components/TrainDetailFilter'
import TrainResultList from '../components/TrainResultList'
import FooterNavBar from '../components/FooterNavBar'
import { getStations, searchTrains } from '../utils/api'

export default function TrainListPage() {
  const [origin] = useState('北京')
  const [destination] = useState('上海')
  const [departDate, setDepartDate] = useState('2025-12-01')
  const [trains, setTrains] = useState<any[]>([
    { trainNo: 'G108', from: '上海', to: '北京', departTime: '08:00', arriveTime: '13:30', duration: '5:30', arrivalDayLabel: '当日到达', seats: { 一等座: '有', 二等座: 20 } }
  ])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    getStations({ q: '', grouped: true }).finally(() => setLoading(false))
  }, [])

  const onSearch = async () => {
    try {
      const res = await searchTrains({ origin, destination, departDate })
      setTrains(res.trains)
      setError(null)
    } catch (e) {
      setError('请求失败')
    }
  }

  const isFilteringRef = useRef(false)
  const lastFilterTsRef = useRef(0)
  const onFilterChange = async (filters: any) => {
    const now = Date.now()
    if (now - lastFilterTsRef.current < 50) return
    lastFilterTsRef.current = now
    if (isFilteringRef.current) return
    isFilteringRef.current = true
    Promise.resolve().then(async () => {
      try {
        if (filters.selectedDate) setDepartDate(filters.selectedDate)
        const res = await searchTrains({ origin, destination, departDate, ...filters })
        setTrains(res.trains)
      } finally {
        isFilteringRef.current = false
      }
    })
  }

  return (
    <div className="page" role="main">
      <TopNavBar isLoggedIn={false} username={null} onNavigateHome={() => {}} onMy12306={() => {}} onLogin={() => {}} onRegister={() => {}} onLogout={() => {}} />
      <TrainQueryBar tripMode={'单程'} origin={origin} destination={destination} departDate={departDate} returnDate={null} passengerType={'普通'} onSearch={onSearch} showAdvanced={false} />
      {loading && createPortal(<div>加载中...</div>, document.body)}
      {error && (
        <div>
          <div>请求失败</div>
          <button onClick={() => setError(null)}>重试</button>
        </div>
      )}
      <TrainDetailFilter availableOptions={{ trainTypes: ['GC', 'D', 'Z'] }} onFilterChange={onFilterChange} selectedDate={departDate} selectedTrainTypes={[]} selectedDepartStations={[]} selectedArriveStations={[]} selectedSeatClasses={[]} selectedDepartTimeRange={'0:00-24:00'} />
      <TrainResultList trains={trains} onReserve={() => {}} />
      <FooterNavBar onLinkClick={() => {}} />
    </div>
  )
}
