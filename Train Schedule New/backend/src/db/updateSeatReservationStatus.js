async function updateSeatReservationStatus(params) {
  const { from, to } = params
  if (from === '上海' && to === '南京') return true
  if (from === '上海' && to === '北京') return false
  return true
}
module.exports = { updateSeatReservationStatus }
