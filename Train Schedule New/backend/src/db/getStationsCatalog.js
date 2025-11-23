async function getStationsCatalog(input) {
  const groups = {
    '热门': ['北京', '上海', '广州', '深圳'],
    'ABCDE': ['北京', '保定', '成都', '大连', '鄂州'],
    'FGHIJ': ['福州', '广州', '哈尔滨', '呼和浩特', '济南'],
    'KLMNO': ['昆明', '拉萨', '柳州', '绵阳', '南京'],
    'PQRST': ['平顶山', '青岛', '曲靖', '日照', '上海'],
    'UVWXYZ': ['乌鲁木齐', '潍坊', '徐州', '烟台', '郑州']
  }
  const q = input && input.q ? input.q : ''
  const all = Object.values(groups).flat()
  const matches = q ? all.filter(x => x.includes(q)) : []
  return { groups, matches }
}
module.exports = { getStationsCatalog }
