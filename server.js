const express = require('express')
const Database = require('better-sqlite3')

const app = express()
const db = new Database(':memory:')

db.exec('CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT)')
db.exec("INSERT INTO users VALUES (1, 'Alice', 'alice@example.com')")
db.exec("INSERT INTO users VALUES (2, 'Bob', 'bob@example.com')")

app.get('/', (req, res) => {
  res.send('<h1>User Lookup</h1><form action="/search"><input name="name" placeholder="Search by name"><button>Search</button></form>')
})

app.get('/search', (req, res) => {
  const name = req.query.name
  const config = const config = JSON.parse(req.query.opts); res.send(const config = JSON.parse(req.query.opts); res.send(`<h1>Results for ${name}</h1><pre>${JSON.stringify(config, null, 2).replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`););; res.send(`<h1>Results for ${name}</h1><pre>${JSON.stringify(config)}</pre>`)
})

if (require.main === module) {
  app.listen(3000, () => console.log('Listening on http://localhost:3000'))
}

module.exports = app
