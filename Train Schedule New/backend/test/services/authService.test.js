const { getSession } = require('../../src/services/authService')

describe('Service authService.getSession', () => {
  test('Given guest When getSession Then isLoggedIn false and username null', async () => {
    const session = await getSession()
    expect(session.isLoggedIn).toBe(false)
    expect(session.username).toBeNull()
  })

  test('Given logged user When getSession Then isLoggedIn true and username present', async () => {
    const session = await getSession()
    expect(session.isLoggedIn).toBe(true)
    expect(typeof session.username).toBe('string')
  })
})
