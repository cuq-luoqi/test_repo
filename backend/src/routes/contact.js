const express = require('express')
const router = express.Router()

router.post('/', (req, res) => {
  const { name, email, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({ error: '请填写完整信息' })
  }

  // Here you can: save to DB, send email, push notification, etc.
  console.log('--- New Contact ---')
  console.log(`Name:    ${name}`)
  console.log(`Email:   ${email}`)
  console.log(`Message: ${message}`)
  console.log('-------------------')

  res.json({ success: true, message: '消息已收到' })
})

module.exports = router