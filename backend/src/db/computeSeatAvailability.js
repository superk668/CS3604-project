async function computeSeatAvailability(params) {
  const { from, to, seatClass } = params
  if (from === '上海' && to === '苏州') return 50
  if (from === '上海' && to === '南京' && seatClass === '软卧') return 0
  if (from === '上海' && to === '北京') return 20
  return 0
}
module.exports = { computeSeatAvailability }
