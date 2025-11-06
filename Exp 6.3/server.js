const express = require("express")
const bodyParser = require("body-parser")
const logger = require("./middleware/logger")
const auth = require("./middleware/auth")

const app = express()
app.use(bodyParser.json())
app.use(logger)

app.get("/", (req, res) => {
  res.json({ message: "Public Route" })
})

app.get("/secure", auth, (req, res) => {
  res.json({ message: "Protected Route Access Granted" })
})

app.listen(3000)
