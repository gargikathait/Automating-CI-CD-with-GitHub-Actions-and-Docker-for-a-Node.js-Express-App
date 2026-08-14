const express = require('express')
const app = express()
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Hi There, This application is deployed using GitHub Actions and Docker!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
