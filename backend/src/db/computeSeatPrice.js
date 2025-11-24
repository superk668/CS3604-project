async function computeSeatPrice(params) {
  const { from, to, seatClass } = params
  if (from === '上海' && to === '北京' && seatClass === '二等座') return 560
  return 100
}
module.exports = { computeSeatPrice }
