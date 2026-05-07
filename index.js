const express = require('express')
const crypto = require('crypto')
const app = express()
app.use(express.json())

// eBay marketplace account deletion notification endpoint
// Handles the challenge/response verification flow
app.get('/', (req, res) => {
  const challengeCode = req.query.challenge_code

  if (challengeCode) {
    console.log('eBay challenge received:', challengeCode)

    const verificationToken = process.env.EBAY_VERIFICATION_TOKEN
    const endpointUrl = process.env.EBAY_ENDPOINT_URL

    if (!verificationToken || !endpointUrl) {
      console.error('Missing EBAY_VERIFICATION_TOKEN or EBAY_ENDPOINT_URL')
      return res.status(500).json({ error: 'Server misconfigured' })
    }

    // eBay requires: SHA-256 hash of challengeCode + verificationToken + endpointUrl
    const hash = crypto
      .createHash('sha256')
      .update(challengeCode + verificationToken + endpointUrl)
      .digest('hex')

    console.log('Responding with hash:', hash)
    return res.json({ challengeResponse: hash })
  }

  res.send('WreckMate eBay webhook active')
})

// Receive account deletion notifications
app.post('/', (req, res) => {
  console.log('eBay account deletion notification:', JSON.stringify(req.body))
  // Acknowledge receipt — no user data stored in WreckMate
  res.sendStatus(200)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Webhook listening on port ${PORT}`))
