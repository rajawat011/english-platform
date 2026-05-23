const express = require('express')
const app = express()
const mongoose = require("mongoose")

const engine = require ('ejs-mate')
const path = require('path')
const methodOverride = require("method-override")
const port = 3000

app.engine("ejs", engine)
app.set('view engine', 'ejs')
app.set("views", path.join(__dirname, "views"))
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname, "/public")))
app.use(methodOverride("_method"))


app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
})