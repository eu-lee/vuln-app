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

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]))
}

function parseOptions(opts) {
  if (opts === undefined || (typeof opts === 'string' && opts.trim() === '')) {
    return undefined
  }
  if (typeof opts !== 'string') {
    return opts
  }
  return JSON.parse(opts)
}

app.get('/search', (req, res) => {
  const name = req.query.name
  let config
  try {
    config = parseOptions(req.query.opts)
  } catch (err) {
    return res.status(400).send('Invalid options')
  }
  res.send(`<h1>Results for ${escapeHtml(name)}</h1><pre>${escapeHtml(JSON.stringify(config))}</pre>`)
})

app.listen(3000, () => console.log('Listening on http://localhost:3000'))
