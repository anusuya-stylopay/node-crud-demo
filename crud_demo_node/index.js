const express = require('express')
var bodyParser = require('body-parser');
const {mountRoutes} = require("./Routes/items-route")
const port = 3000
const items = [];

const app = express()
// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }))

// parse application/json
app.use(bodyParser.json())

mountRoutes(app);

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

