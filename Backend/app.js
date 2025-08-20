const express=require('express')
const app=express();
require('dotenv').config()
const port=process.env.port
const cors=require('cors')
app.use(cors())
const jwt=require('jsonwebtoken')
app.use(express.json())
app.use(express.urlencoded({extended:true}))




const addroute= require('./routes/addRoute')
const userroute=require('./routes/userRoute')
const addmodels=require('./models/addModels')
const usermodels=require('./models/userModels')
const connectDB=require('./connection')
connectDB();
app.use('/route',addroute)
app.use('/user',userroute)















app.listen(port,()=>{
    console.log(`app listening at ${port}`)
})