const express = require('express')
const app = express()
app.use(express.json())

// eBay marketplace account deletion endpoint
app.get('/', (req, res) => {
  const challenge = req.query.challenge_code
  if (challenge) {
    console.log('eBay challenge received:', challenge)
    res.json({ challengeResponse: challenge })
    return
  }
  res.send('WreckMate eBay webhook active')
})

app.post('/', (req, res) => {
  console.log('eBay notification received:', JSON.stringify(req.body))
  res.sendStatus(200)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Webhook listening on port ${PORT}`))
