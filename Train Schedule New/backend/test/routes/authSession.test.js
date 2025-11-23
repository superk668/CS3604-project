const request = require('supertest')
const app = require('../../src/app')

describe('API-GET-AuthSession', () => {
  test('Given user not logged in When GET /api/auth/session Then isLoggedIn false and username null', async () => {
    const res = await request(app).get('/api/auth/session')
    expect(res.status).toBe(200)
    expect(res.body.isLoggedIn).toBe(false)
    expect(res.body.username).toBeNull()
  })

  test('Given user logged in When GET /api/auth/session Then isLoggedIn true and username present', async () => {
    const res = await request(app).get('/api/auth/session').set('Cookie', ['sid=mock'])
    expect(res.status).toBe(200)
    expect(res.body.isLoggedIn).toBe(true)
    expect(typeof res.body.username).toBe('string')
  })

  test('Given server error When GET /api/auth/session Then 500', async () => {
    const res = await request(app).get('/api/auth/session').set('Cookie', ['sid=error'])
    expect(res.status).toBe(500)
  })
})
