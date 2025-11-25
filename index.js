const express = require('express');
const app = express()

const dotenv = require('dotenv')
dotenv.config()

const cors = require('cors')

app.use(cors({
    origin: process.env.origin,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
}))


const mongoURI = process.env.MongoDB_URI

const mongoose = require('mongoose')

mongoose.connect(mongoURI)
    .then(() =>{
        console.log('✅ Database Connected Successfully')
    })
    .catch((err) =>{
        console.log(`❌ Database Not Connected: ${err}`)
    })

const userRoutes = require('./routes/users.route')
const adminRoutes = require('./routes/admin.route')

app.use(express.json({ limit: '10mb' }))
app.use('/api/users', userRoutes)
app.use('/api/admin', adminRoutes)

const port = process.env.PORT

app.listen(port, (err)=>{
    if(err){
        console.log(`❌ App is not live yet: ${err}`)
    }else{
        console.log(`🚀 App is live at port ${port}`)
    }
})