const express  = require('express')
const app = express()

require('dotenv').config()
const dbConnect = require('./Model/DbConnect')
dbConnect()

const cors = require('cors')
app.use(cors())

app.use(express.urlencoded({extended:true}))
app.use(express.json())

const path = require('path')
app.use('/Uploads',express.static(path.join(__dirname,'Uploads')))

const Router = require('./Router/UserRouter')
app.use('/',Router)

app.listen(process.env.PORT,()=>{
          console.log('Server running successfully @http://localhost:9000')
})