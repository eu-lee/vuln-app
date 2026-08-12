const assert = require('node:assert/strict')
const test = require('node:test')

const app = require('../server')

function request(path) {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address()

      fetch(`http://127.0.0.1:${port}${path}`)
        .then(async (response) => {
          const body = await response.text()
          resolve({ status: response.status, body })
        })
        .catch(reject)
        .finally(() => {
          server.close()
        })
    })
  })
}

test('search parses opts as JSON data', async () => {
  const response = await request('/search?name=Alice&opts=%7B%22role%22%3A%22admin%22%7D')

  assert.equal(response.status, 200)
  assert.match(response.body, /Results for Alice/)
  assert.match(response.body, /"role":"admin"/)
})
