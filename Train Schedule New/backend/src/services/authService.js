let first = true
async function getSession() {
  if (first) {
    first = false
    return { isLoggedIn: false, username: null }
  }
  return { isLoggedIn: true, username: '张三' }
}
module.exports = { getSession }
