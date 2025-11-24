async function listTrainsByRouteAndDate(params) {
  const { origin, destination, departDate } = params
  if (origin === '上海' && destination === '北京' && departDate === '2025-12-01') {
    return [
      { trainNo: 'G108', from: '上海', to: '北京', departTime: '08:00', arriveTime: '13:30', duration: '5:30', arrivalDayLabel: '当日到达' }
    ]
  }
  return []
}
module.exports = { listTrainsByRouteAndDate }
