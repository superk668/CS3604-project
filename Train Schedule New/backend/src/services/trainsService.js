async function searchTrains(query) {
  const origin = query.origin
  const destination = query.destination
  const departDate = query.departDate
  if (!origin || !destination || !departDate) {
    return { trains: [], metadata: { availableDepartStations: [], availableArriveStations: [], availableTrainTypes: ['GC', 'D', 'Z'] } }
  }
  const seats = { '一等座': '有', '二等座': 20, '软卧': '-', '硬卧': '候补', '软座': '-', '硬座': 5, '无座': '-' }
  const trains = [
    { trainNo: 'G108', from: origin, to: destination, departTime: '08:00', arriveTime: '13:30', duration: '5:30', arrivalDayLabel: '当日到达', seats },
    { trainNo: 'D228', from: origin, to: destination, departTime: '09:10', arriveTime: '16:00', duration: '6:50', arrivalDayLabel: '当日到达', seats: { ...seats, '二等座': 5 } }
  ]
  if (Array.isArray(query.trainTypes) && query.trainTypes.length === 1 && query.trainTypes[0] === 'GC') {
    return { trains: trains.filter(t => t.trainNo.startsWith('G')), metadata: { availableDepartStations: [origin], availableArriveStations: [destination], availableTrainTypes: ['GC', 'D', 'Z'] } }
  }
  return { trains, metadata: { availableDepartStations: [origin], availableArriveStations: [destination], availableTrainTypes: ['GC', 'D', 'Z'] } }
}
module.exports = { searchTrains }
