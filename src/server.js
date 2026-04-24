const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const colors = require('colors')
const dotenv = require("dotenv")


//env config
dotenv.config( )

//router import
const userRoutes = require('./routes/userRoutes')

//rest object
const app = express()

//middlewares
 app.use(cors())
 app.use(express.json()) 
 app.use(morgan('dev'))

 //routes
  app.use('./api/1/user',userRoutes);
  
  //Port
const PORT = process.env.PORT || 8080

  //listen
  app.listen(8080, ()=>{
    console.log(`server running on ${process.env.DEV_MODE} port no ${PORT}`.bgCyan.white );
  })
